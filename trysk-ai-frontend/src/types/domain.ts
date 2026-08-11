// D365FO Data Entity'lerine (TRYSKMall, TRYSKShop, TRYSKTenant) paralel tipler.
// Backend hazır olduğunda bu tipler OData response şemasıyla birebir eşleşecek.

export interface Mall {
  mallId: string
  name: string
  city: string
  totalShops: number
  occupiedShops: number
}

export type LeaseStatus = 'active' | 'expiring_soon' | 'expired'

export interface Shop {
  shopId: string
  mallId: string
  unitNo: string
  areaSqm: number
  tenantId: string | null
  status: LeaseStatus
}

export interface Tenant {
  tenantId: string
  companyName: string
  sector: string
  shopId: string
  leaseStartDate: string
  leaseEndDate: string
  monthlyRevenue: number
}

export interface KpiSummary {
  totalMalls: number
  totalShops: number
  occupancyRate: number
  expiringLeases90d: number
  totalMonthlyRevenue: number
  revenueChangePct: number
}

export interface RevenueByMonth {
  month: string
  revenue: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  toolCalled?: string
  timestamp: string
}
