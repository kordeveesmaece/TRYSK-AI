"""
TRYSK ERP MCP Server

Bu, gerçek bir MCP (Model Context Protocol) sunucusu — stdio üzerinden
konuşuyor, tool'ları MCP protokolüyle expose ediyor. Şu an D365FO'ya değil,
db.py'deki SQLite "sahte ERP"ye bağlanıyor; ama protokol katmanı gerçek.

D365FO bağlantısı hazır olduğunda değişecek olan TEK yer tools.py'nin
GÖVDESİ (OData çağrısı olacak). Bu dosya, agent.py ve main.py hiç
değişmeyecek — MCP tool tanımları (isim/şema) aynı kalacağı için.

Çalıştırma (tek başına test):
    python mcp_server.py
Ama normalde bu süreç agent.py/main.py tarafından subprocess olarak
başlatılıyor (bkz. mcp_client.py).
"""

from mcp.server.mcpserver import MCPServer

from tools import get_expiring_leases, get_revenue_summary, get_tenant_occupancy

mcp = MCPServer("trysk-erp")

# NOT: Şu an bu tool'ların gövdesi tools.py -> db.py (SQLite) zincirine gidiyor.
# D365FO entegrasyonunda değişecek olan sadece tools.py içindeki fonksiyon
# gövdeleri; imzalar (parametreler, dönüş tipleri) ve buradaki @mcp.tool()
# tanımları aynı kalacak.


@mcp.tool()
def get_expiring_leases_tool(days_ahead: int = 90) -> list[dict]:
    """N gün içinde süresi dolacak kira sözleşmelerini listeler."""
    return get_expiring_leases(days_ahead)


@mcp.tool()
def get_tenant_occupancy_tool(mall_id: str) -> dict:
    """Belirli bir AVM'nin mağaza doluluk oranını döner (örn: MALL-01)."""
    return get_tenant_occupancy(mall_id)


@mcp.tool()
def get_revenue_summary_tool() -> dict:
    """Tüm kiracıların toplam aylık gelirini ve kiracı sayısını döner."""
    return get_revenue_summary()


if __name__ == "__main__":
    # Varsayılan transport: stdio. Client (mcp_client.py) bu scripti
    # subprocess olarak başlatıp stdin/stdout üzerinden JSON-RPC konuşuyor.
    mcp.run()
