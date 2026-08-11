import type { KpiSummary, Mall, RevenueByMonth, Shop, Tenant } from '@/types/domain'

export const mockMalls: Mall[] = [
  { mallId: 'MALL-01', name: 'Akasya AVM', city: 'İstanbul', totalShops: 142, occupiedShops: 131 },
  { mallId: 'MALL-02', name: 'Vadi İstanbul', city: 'İstanbul', totalShops: 98, occupiedShops: 90 },
  { mallId: 'MALL-03', name: 'Optimum Ankara', city: 'Ankara', totalShops: 76, occupiedShops: 65 },
  { mallId: 'MALL-04', name: 'Forum Bornova', city: 'İzmir', totalShops: 110, occupiedShops: 104 },
]

export const mockTenants: Tenant[] = [
  { tenantId: 'T-1001', companyName: 'Mavi Giyim', sector: 'Tekstil', shopId: 'S-201', leaseStartDate: '2023-03-01', leaseEndDate: '2026-09-15', monthlyRevenue: 185000 },
  { tenantId: 'T-1002', companyName: 'Kahve Dünyası', sector: 'F&B', shopId: 'S-118', leaseStartDate: '2022-11-01', leaseEndDate: '2026-08-20', monthlyRevenue: 92000 },
  { tenantId: 'T-1003', companyName: 'Teknosa', sector: 'Elektronik', shopId: 'S-045', leaseStartDate: '2021-06-01', leaseEndDate: '2027-06-01', monthlyRevenue: 410000 },
  { tenantId: 'T-1004', companyName: 'LC Waikiki', sector: 'Tekstil', shopId: 'S-089', leaseStartDate: '2023-01-15', leaseEndDate: '2026-10-05', monthlyRevenue: 260000 },
  { tenantId: 'T-1005', companyName: 'Starbucks', sector: 'F&B', shopId: 'S-012', leaseStartDate: '2020-09-01', leaseEndDate: '2026-09-01', monthlyRevenue: 155000 },
]

export const mockShops: Shop[] = mockTenants.map((t, i) => ({
  shopId: t.shopId,
  mallId: mockMalls[i % mockMalls.length].mallId,
  unitNo: `U-${100 + i}`,
  areaSqm: 45 + i * 12,
  tenantId: t.tenantId,
  status: i % 3 === 0 ? 'expiring_soon' : 'active',
}))

export const mockKpiSummary: KpiSummary = {
  totalMalls: mockMalls.length,
  totalShops: mockMalls.reduce((sum, m) => sum + m.totalShops, 0),
  occupancyRate: 0.91,
  expiringLeases90d: 7,
  totalMonthlyRevenue: mockTenants.reduce((sum, t) => sum + t.monthlyRevenue, 0),
  revenueChangePct: 4.2,
}

export const mockRevenueTrend: RevenueByMonth[] = [
  { month: 'Mar', revenue: 3_150_000 },
  { month: 'Nis', revenue: 3_280_000 },
  { month: 'May', revenue: 3_190_000 },
  { month: 'Haz', revenue: 3_420_000 },
  { month: 'Tem', revenue: 3_610_000 },
  { month: 'Ağu', revenue: 3_780_000 },
]
