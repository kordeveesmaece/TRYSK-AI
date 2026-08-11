# TRYSK AI Analytics Platform — Backend

Ollama tool-calling mantığını FastAPI üzerinden frontend'e bağlayan katman.
Veri kaynağı şu an SQLite (`trysk.db`, ilk çalıştırmada otomatik oluşur) —
D365FO bağlantı bilgilerin hazır olduğunda `tools.py`'deki fonksiyonların
gövdesi OData çağrısıyla değişecek, `main.py` ve `agent.py`'ye dokunman
gerekmeyecek.

## Kurulum

```powershell
cd trysk-ai-backend
pip install -r requirements.txt
```

Ollama kurulu ve `qwen3:8b` çekilmiş olmalı (önceki `trysk-ai-agent-test`
adımında yaptıysan tekrar gerekmez):

```powershell
ollama pull qwen3:8b
```

## Çalıştırma

```powershell
uvicorn main:app --reload --port 8000
```

`http://localhost:8000/api/health` adresine gidip `{"status":"ok"}` görürsen
backend ayakta demektir.

## Frontend ile birlikte çalıştırma

İki ayrı terminal gerekiyor:

**Terminal 1 (backend):**
```powershell
cd trysk-ai-backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 (frontend):**
```powershell
cd trysk-ai-frontend
npm run dev
```

`http://localhost:5173` üzerinden dashboard'u aç, sağdaki AI Chat paneline
gerçek bir soru yaz (örn. "90 gün içinde sözleşmesi bitecek kiracılar kim?").
Artık cevap Ollama'dan, SQLite'taki gerçek veriden geliyor — sahte/mock değil.

## Klasör içeriği

```
db.py       # SQLite şema + seed veri (D365FO Data Entity'lerine paralel)
tools.py    # Tool fonksiyonları (SQLite sorguları) + Ollama tool şemaları
agent.py    # Ollama tool-calling döngüsü (run_agent) + CLI test modu
main.py     # FastAPI app, /api/chat endpoint'i
```

## Sıradaki adım — D365FO'ya geçiş

`tools.py`'deki üç fonksiyonun (`get_expiring_leases`,
`get_tenant_occupancy`, `get_revenue_summary`) içindeki SQLite sorgularını
D365FO OData çağrılarıyla değiştireceğiz. `TOOL_SCHEMAS` ve `TOOL_REGISTRY`
aynı kalacağı için Ollama'nın davranışı, agent.py ve frontend hiç
etkilenmeyecek — sadece veri kaynağı gerçekleşecek.
