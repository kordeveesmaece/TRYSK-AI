# TRYSK AI Analytics Platform — Frontend

D365FO tabanlı AVM/mağaza/kiracı modülü (TRYSKMall, TRYSKShop, TRYSKTenant) üzerine
kurulu, Power BI + Copilot hissi veren kurumsal AI Analytics Platform'un React/TypeScript
frontend'i.

## Kurulum

```bash
npm install
npm run dev
```

Uygulama `http://localhost:5173` üzerinde açılır. Şu an tüm veriler
`src/services/mockData.ts` içindeki mock veriden geliyor — backend hazır olana kadar
arayüzü gerçek veri şekliyle çalışır halde tutmak için.

## Yapı

```
src/
  theme/          # Renk paleti, tipografi, MUI tema token'ları
  layouts/         # Sidebar + sayfa iskeleti (MainLayout)
  components/      # Sidebar, TopBar, KpiCard, ChartCard, AiChatPanel, DataTable
  pages/           # Dashboard, Shops, Tenants, Analytics, AiAssistant
  types/domain.ts  # Mall/Shop/Tenant/KPI tipleri — D365FO Data Entity şemasına paralel
  services/
    mockData.ts    # Geçici mock veri
    api.ts         # FastAPI backend'e bağlanacak axios client (şu an stub)
```

## Tasarım kararları

- **Palet**: Açık, sakin bir kurumsal zemin (#F6F7FA) + koyu lacivert sidebar (#14121F).
  AI özellikleri (chat paneli, "Ask AI" aksiyonları) için ayrı bir mor-mavi-turkuaz
  gradyan (`tokens.colors.aiGradient`) — Copilot'un görsel diline gönderme yapıyor ama
  geri kalan arayüzde kullanılmıyor, böylece "AI burada aktif" sinyali net kalıyor.
- **Tipografi**: Başlıklarda Sora (karakterli), gövde/tablo metninde Inter (yoğun veri
  için en okunaklı), büyük KPI rakamlarında JetBrains Mono (tabular hizalama).
- **İmza öğe**: AI Asistan panelinin kenarlığındaki yavaş gradyan parıltı animasyonu —
  panelin "canlı/aktif" hissini vermesi için, geri kalan arayüz kasıtlı olarak sakin.

## Backend bağlandığında değişecek yerler

1. `src/services/api.ts` — `sendChatMessage` zaten doğru şekilde tanımlı,
   `vite.config.ts` içindeki proxy (`/api` → `localhost:8000`) FastAPI'ye yönlendiriyor.
2. `src/components/AiChatPanel.tsx` — `mockAssistantReply` fonksiyonunu kaldırıp
   `sendChatMessage` çağrısıyla değiştir.
3. `src/services/mockData.ts` — yerini React Query / SWR ile yapılan gerçek
   `/api/malls`, `/api/shops`, `/api/tenants`, `/api/kpi-summary` çağrılarına bırakacak.
4. Dashboard'daki KPI/grafik state'i, AI chat'ten gelen `kpiUpdate` / `chartUpdate`
   alanlarıyla güncellenecek şekilde bir Context/Zustand store'a taşınmalı (şu an
   sayfa bazlı local state).

## Sıradaki adım

Bu frontend hazır olduğuna göre sıradaki adım MCP Server + D365FO OData entegrasyonu.
Bu noktada Claude ile devam edip backend'i kurabilirsin.
