"""
Ollama tool-calling döngüsü — artık tool şemasını ve tool çağrılarını
doğrudan tools.py'den değil, MCP oturumu (mcp_client.TryskMcpClient)
üzerinden alıyor/yapıyor. main.py (FastAPI) run_agent()'ı, uygulama
başlarken açılmış tek bir MCP session'ı vererek çağırıyor.

CLI modu (python agent.py) tek seferlik kendi MCP client'ını açıp kapatır.
"""

import asyncio
import json

from ollama import chat

from mcp_client import TryskMcpClient

MODEL = "qwen3:8b"

SYSTEM_PROMPT = (
    "Sen TRYSK AI Analytics Platform'un asistanısın. AVM, mağaza ve kiracı "
    "verilerini yalnızca sana verilen tool'ları çağırarak sorgula, veri "
    "uydurma. Tool sonucunu aldıktan sonra kullanıcıya Türkçe, kısa ve net "
    "bir özet ver."
)


async def run_agent(mcp_client: TryskMcpClient, user_message: str, verbose: bool = True) -> tuple[str, str | None]:
    """Kullanıcı mesajını işler, gerekirse MCP tool'u çağırır.

    Dönüş: (asistan_cevabı, çağrılan_tool_adı_ya_da_None)
    """
    tool_schemas = await mcp_client.list_tool_schemas()

    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": user_message},
    ]

    response = chat(model=MODEL, messages=messages, tools=tool_schemas, think=False)
    msg = response["message"]
    tool_calls = msg.get("tool_calls")

    if not tool_calls:
        return msg["content"], None

    messages.append(msg)
    called_tool_name = tool_calls[0]["function"]["name"]

    for call in tool_calls:
        fn_name = call["function"]["name"]
        fn_args = call["function"]["arguments"] or {}

        if verbose:
            print(f"  [mcp tool call] {fn_name}({fn_args})")

        result = await mcp_client.call_tool(fn_name, fn_args)
        messages.append({"role": "tool", "content": json.dumps(result, ensure_ascii=False)})

    final_response = chat(model=MODEL, messages=messages, tools=tool_schemas, think=False)
    return final_response["message"]["content"], called_tool_name


async def _cli_main() -> None:
    print(f"TRYSK AI Asistan ({MODEL}) — çıkmak için 'q'\n")

    client = TryskMcpClient()
    await client.connect()
    try:
        while True:
            try:
                user_input = input("Sen: ").strip()
            except (EOFError, KeyboardInterrupt):
                print()
                break
            if user_input.lower() in {"q", "quit", "exit"}:
                break
            if not user_input:
                continue
            try:
                answer, tool = await run_agent(client, user_input)
            except Exception as exc:
                print(f"[Hata] {exc}\n")
                continue
            print(f"AI: {answer}\n")
    finally:
        await client.close()


def main() -> None:
    asyncio.run(_cli_main())


if __name__ == "__main__":
    main()
