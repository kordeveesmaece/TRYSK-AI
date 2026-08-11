"""
MCP Client — mcp_server.py'yi subprocess olarak başlatıp stdio üzerinden
bağlanır, oturumu (ClientSession) uygulama ömrü boyunca canlı tutar.

main.py (FastAPI lifespan) bu modüldeki TryskMcpClient'ı bir kez açar,
agent.py her istek geldiğinde aynı session'ı kullanır. Böylece her chat
mesajında yeniden subprocess başlatmıyoruz.
"""

import json
import sys
from contextlib import AsyncExitStack

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


class TryskMcpClient:
    """mcp_server.py'ye bağlı, canlı tutulan tek bir MCP oturumu."""

    def __init__(self) -> None:
        self._stack = AsyncExitStack()
        self.session: ClientSession | None = None

    async def connect(self) -> None:
        server_params = StdioServerParameters(
            command=sys.executable,  # aynı venv'deki python
            args=["mcp_server.py"],
        )
        read, write = await self._stack.enter_async_context(stdio_client(server_params))
        self.session = await self._stack.enter_async_context(ClientSession(read, write))
        await self.session.initialize()

    async def close(self) -> None:
        await self._stack.aclose()
        self.session = None

    async def list_tool_schemas(self) -> list[dict]:
        """MCP tool listesini Ollama'nın beklediği function-calling şemasına çevirir."""
        assert self.session is not None, "MCP client bağlı değil"
        result = await self.session.list_tools()
        return [
            {
                "type": "function",
                "function": {
                    "name": tool.name,
                    "description": tool.description or "",
                    "parameters": tool.input_schema,
                },
            }
            for tool in result.tools
        ]

    async def call_tool(self, name: str, arguments: dict) -> dict:
        """Bir MCP tool'unu çağırır, sonucu Python dict/list olarak döner."""
        assert self.session is not None, "MCP client bağlı değil"
        result = await self.session.call_tool(name, arguments)

        if result.is_error:
            text = result.content[0].text if result.content else "Bilinmeyen MCP hatası"
            return {"error": text}

        # FastMCP tool'ları dict/list döndüğünde bunu JSON metin olarak paketler.
        block = result.content[0]
        if hasattr(block, "text"):
            try:
                return json.loads(block.text)
            except json.JSONDecodeError:
                return {"result": block.text}
        return {"result": str(block)}
