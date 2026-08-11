"""
TRYSK AI Analytics Platform - FastAPI Backend

Frontend'in vite.config.ts'teki proxy ayarı (/api -> localhost:8000) ile
birebir uyumlu: burada tanımlı /api/chat endpoint'i, AiChatPanel.tsx'in
axios ile POST attığı adresle eşleşiyor.

Uygulama ayağa kalkarken bir MCP client açılıyor (mcp_server.py'yi
subprocess olarak başlatıp stdio ile bağlanıyor) ve app.state üzerinde
uygulama ömrü boyunca tutuluyor; her /api/chat isteğinde bu aynı oturum
kullanılıyor (istek başına yeniden subprocess başlatmıyoruz).

Çalıştırma:
    uvicorn main:app --reload --port 8000
"""

import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent import run_agent
from db import init_db
from mcp_client import TryskMcpClient


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()  # yoksa oluşturur, varsa dokunmaz

    mcp_client = TryskMcpClient()
    await mcp_client.connect()
    app.state.mcp_client = mcp_client

    yield

    await mcp_client.close()


app = FastAPI(title="TRYSK AI Analytics Platform API", lifespan=lifespan)

# Frontend'i doğrudan http://localhost:8000'e karşı test etmek istersen
# (proxy'siz) CORS gerekiyor; vite proxy kullanırken zararı yok.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


class ChatMessage(BaseModel):
    id: str
    role: str
    content: str
    toolCalled: str | None = None
    timestamp: str


class ChatResponse(BaseModel):
    message: ChatMessage


@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest, request: Request) -> ChatResponse:
    mcp_client: TryskMcpClient = request.app.state.mcp_client
    content, tool_called = await run_agent(mcp_client, req.message, verbose=False)

    return ChatResponse(
        message=ChatMessage(
            id=str(uuid.uuid4()),
            role="assistant",
            content=content,
            toolCalled=tool_called,
            timestamp=datetime.now(timezone.utc).isoformat(),
        )
    )


@app.get("/api/health")
def health():
    return {"status": "ok"}
