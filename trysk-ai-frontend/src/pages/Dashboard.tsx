import { Box } from '@mui/material'
import { Building2, DoorOpen, TrendingUp, AlertTriangle } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import TopBar from '@/components/TopBar'
import KpiCard from '@/components/KpiCard'
import ChartCard from '@/components/ChartCard'
import AiChatPanel from '@/components/AiChatPanel'
import { mockKpiSummary, mockMalls, mockRevenueTrend } from '@/services/mockData'
import { tokens } from '@/theme'

export default function Dashboard() {
  const kpi = mockKpiSummary

  return (
    <Box>
      <TopBar title="Dashboard" subtitle="Tüm AVM portföyüne genel bakış" />

      <Box sx={{ display: 'flex', gap: 3, p: 3, alignItems: 'flex-start' }}>
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <KpiCard label="Toplam AVM" value={String(kpi.totalMalls)} icon={Building2} />
            <KpiCard
              label="Doluluk Oranı"
              value={`${Math.round(kpi.occupancyRate * 100)}%`}
              icon={DoorOpen}
              changePct={1.8}
              accent={tokens.colors.success}
            />
            <KpiCard
              label="Aylık Gelir"
              value={`₺${(kpi.totalMonthlyRevenue / 1_000_000).toFixed(2)}M`}
              icon={TrendingUp}
              changePct={kpi.revenueChangePct}
              accent={tokens.colors.primary}
            />
            <KpiCard
              label="90 Gün İçinde Bitecek Sözleşme"
              value={String(kpi.expiringLeases90d)}
              icon={AlertTriangle}
              accent={tokens.colors.warning}
            />
          </Box>

          <ChartCard title="Gelir Trendi" subtitle="Son 6 ay, tüm portföy toplamı">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={mockRevenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.colors.border} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={tokens.colors.textSecondary} />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke={tokens.colors.textSecondary}
                  tickFormatter={(v) => `₺${(v / 1_000_000).toFixed(1)}M`}
                />
                <Tooltip formatter={(v: number) => `₺${v.toLocaleString('tr-TR')}`} />
                <Line type="monotone" dataKey="revenue" stroke={tokens.colors.primary} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="AVM Bazında Doluluk" subtitle="Dolu / toplam mağaza sayısı">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={mockMalls}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.colors.border} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke={tokens.colors.textSecondary} />
                <YAxis tick={{ fontSize: 12 }} stroke={tokens.colors.textSecondary} />
                <Tooltip />
                <Bar dataKey="occupiedShops" fill={tokens.colors.primary} radius={[6, 6, 0, 0]} />
                <Bar dataKey="totalShops" fill={tokens.colors.border} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Box>

        <AiChatPanel />
      </Box>
    </Box>
  )
}
