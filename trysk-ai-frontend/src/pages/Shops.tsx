import { Box, Chip } from '@mui/material'
import TopBar from '@/components/TopBar'
import DataTable from '@/components/DataTable'
import { mockShops, mockTenants } from '@/services/mockData'
import { tokens } from '@/theme'
import type { LeaseStatus, Shop } from '@/types/domain'

const statusMap: Record<LeaseStatus, { label: string; color: string }> = {
  active: { label: 'Aktif', color: tokens.colors.success },
  expiring_soon: { label: 'Yakında Bitiyor', color: tokens.colors.warning },
  expired: { label: 'Süresi Doldu', color: tokens.colors.danger },
}

export default function Shops() {
  return (
    <Box>
      <TopBar title="Mağazalar" subtitle={`${mockShops.length} mağaza birimi listeleniyor`} />
      <Box sx={{ p: 3 }}>
        <DataTable<Shop>
          rows={mockShops}
          keyField={(s) => s.shopId}
          columns={[
            { header: 'Birim No', render: (s) => s.unitNo },
            { header: 'AVM', render: (s) => s.mallId },
            { header: 'Alan (m²)', render: (s) => s.areaSqm, align: 'right' },
            {
              header: 'Kiracı',
              render: (s) => mockTenants.find((t) => t.tenantId === s.tenantId)?.companyName ?? '—',
            },
            {
              header: 'Durum',
              render: (s) => (
                <Chip
                  label={statusMap[s.status].label}
                  size="small"
                  sx={{ bgcolor: `${statusMap[s.status].color}1A`, color: statusMap[s.status].color, fontWeight: 600 }}
                />
              ),
            },
          ]}
        />
      </Box>
    </Box>
  )
}
