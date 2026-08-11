"""
TRYSK ERP Tools — artık sabit Python listeleri yerine SQLite'a sorgu atıyor.
D365FO bağlantısı hazır olduğunda, bu dosyadaki fonksiyonların GÖVDESİ OData
çağrısıyla değişecek; fonksiyon imzaları ve TOOL_SCHEMAS/TOOL_REGISTRY aynı
kalacağı için agent.py ve main.py'de hiçbir değişiklik gerekmeyecek.
"""

from datetime import date, timedelta

from db import get_connection


def get_expiring_leases(days_ahead: int = 90) -> list[dict]:
    """N gün içinde süresi dolacak kira sözleşmelerini döner."""
    cutoff = (date.today() + timedelta(days=days_ahead)).isoformat()
    conn = get_connection()
    rows = conn.execute(
        """
        SELECT tenant_id, company_name, shop_id, mall_id, lease_end, monthly_revenue
        FROM tenants WHERE lease_end <= ?
        ORDER BY lease_end
        """,
        (cutoff,),
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def get_tenant_occupancy(mall_id: str) -> dict:
    """Belirli bir AVM'nin mağaza doluluk oranını döner."""
    conn = get_connection()
    row = conn.execute("SELECT * FROM malls WHERE mall_id = ?", (mall_id,)).fetchone()
    conn.close()

    if not row:
        return {"error": f"{mall_id} bulunamadı"}

    mall = dict(row)
    return {
        "mall_id": mall["mall_id"],
        "name": mall["name"],
        "occupancy_rate": round(mall["occupied_shops"] / mall["total_shops"], 3),
        "occupied_shops": mall["occupied_shops"],
        "total_shops": mall["total_shops"],
    }


def get_revenue_summary() -> dict:
    """Tüm kiracıların toplam aylık gelirini ve kiracı sayısını döner."""
    conn = get_connection()
    row = conn.execute(
        "SELECT SUM(monthly_revenue) AS total, COUNT(*) AS cnt FROM tenants"
    ).fetchone()
    conn.close()
    return {"total_monthly_revenue": row["total"], "tenant_count": row["cnt"]}


\
# NOT: TOOL_SCHEMAS / TOOL_REGISTRY artık burada değil — MCP katmanına taşındı.
# mcp_server.py bu üç fonksiyonu @mcp.tool() ile sarmalıyor ve şemayı
# (isim/parametre/docstring) otomatik üretiyor; agent.py de tool çağrılarını
# doğrudan bu fonksiyonlara değil, MCP session'ı üzerinden yapıyor
# (bkz. mcp_client.py). Bu dosya artık sadece SAF İŞ MANTIĞI: D365FO
# bağlantısı geldiğinde değişecek olan tek yer, aşağıdaki üç fonksiyonun
# GÖVDESİ (db.py çağrısı yerine OData çağrısı) — imzaları aynı kalacak.
