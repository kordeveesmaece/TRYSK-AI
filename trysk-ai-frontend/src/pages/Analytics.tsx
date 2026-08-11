import { Box } from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import TopBar from '@/components/TopBar'
import ChartCard from '@/components/ChartCard'
import { mockTenants } from '@/services/mockData'
import { tokens } from '@/theme'

const revenueBySector = Object.values(
  mockTenants.reduce<Record<string, { sector: string; revenue: number }>>((acc, t) => {
    acc[t.sector] ??= { sector: t.sector, revenue: 0 }
    acc[t.sector].revenue += t.monthlyRevenue
    return acc
  }, {}),
)

export default function Analytics() {
  return (
    <Box>
      <TopBar title="Analitik" subtitle="Sektör ve performans kırılımları" />
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <ChartCard title="Sektör Bazında Aylık Gelir">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueBySector} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={tokens.colors.border} />
              <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `₺${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="sector" tick={{ fontSize: 12 }} width={90} />
              <Tooltip formatter={(v: number) => `₺${v.toLocaleString('tr-TR')}`} />
              <Bar dataKey="revenue" fill={tokens.colors.primary} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </Box>
    </Box>
  )
}
