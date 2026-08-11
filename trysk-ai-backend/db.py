"""
SQLite tabanlı "sahte ERP" — D365FO bağlantısı kurulana kadar kalıcı ve
gerçekçi bir veri kaynağı. Tablo/alan adları, D365FO'daki TRYSKMall/
TRYSKShop/TRYSKTenant Data Entity'lerine paralel tutuldu; ileride bu dosyanın
yerini gerçek OData çağrıları alacak, tools.py'nin geri kalanı değişmeyecek.
"""

import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "trysk.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS malls (
    mall_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    total_shops INTEGER NOT NULL,
    occupied_shops INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS tenants (
    tenant_id TEXT PRIMARY KEY,
    company_name TEXT NOT NULL,
    sector TEXT NOT NULL,
    shop_id TEXT NOT NULL,
    mall_id TEXT NOT NULL,
    lease_end TEXT NOT NULL,
    monthly_revenue INTEGER NOT NULL,
    FOREIGN KEY (mall_id) REFERENCES malls(mall_id)
);
"""

MALLS = [
    ("MALL-01", "Akasya AVM", "İstanbul", 142, 131),
    ("MALL-02", "Vadi İstanbul", "İstanbul", 98, 90),
    ("MALL-03", "Optimum Ankara", "Ankara", 76, 65),
    ("MALL-04", "Forum Bornova", "İzmir", 110, 104),
]

TENANTS = [
    ("T-1001", "Mavi Giyim", "Tekstil", "S-201", "MALL-01", "2026-09-15", 185000),
    ("T-1002", "Kahve Dünyası", "F&B", "S-118", "MALL-02", "2026-08-20", 92000),
    ("T-1003", "Teknosa", "Elektronik", "S-045", "MALL-01", "2027-06-01", 410000),
    ("T-1004", "LC Waikiki", "Tekstil", "S-089", "MALL-03", "2026-10-05", 260000),
    ("T-1005", "Starbucks", "F&B", "S-012", "MALL-02", "2026-09-01", 155000),
]


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(reset: bool = False) -> None:
    """Veritabanını oluşturur ve boşsa (ya da reset=True ise) seed veriyle doldurur."""
    if reset and DB_PATH.exists():
        DB_PATH.unlink()

    conn = get_connection()
    conn.executescript(SCHEMA)

    existing = conn.execute("SELECT COUNT(*) FROM malls").fetchone()[0]
    if existing == 0:
        conn.executemany(
            "INSERT INTO malls VALUES (?, ?, ?, ?, ?)", MALLS
        )
        conn.executemany(
            "INSERT INTO tenants VALUES (?, ?, ?, ?, ?, ?, ?)", TENANTS
        )
        conn.commit()

    conn.close()


if __name__ == "__main__":
    init_db(reset=True)
    print(f"Veritabanı hazır: {DB_PATH}")
