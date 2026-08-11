import { Box } from '@mui/material'
import TopBar from '@/components/TopBar'
import DataTable from '@/components/DataTable'
import { mockTenants } from '@/services/mockData'
import { tokens } from '@/theme'
import type { Tenant } from '@/types/domain'

export default function Tenants() {
  return (
    <Box>
      <TopBar title="Kiracılar" subtitle={`${mockTenants.length} kiracı listeleniyor`} />
      <Box sx={{ p: 3 }}>
        <DataTable<Tenant>
          rows={mockTenants}
          keyField={(t) => t.tenantId}
          columns={[
            { header: 'Firma', render: (t) => t.companyName },
            { header: 'Sektör', render: (t) => t.sector },
            { header: 'Mağaza', render: (t) => t.shopId },
            { header: 'Sözleşme Bitiş', render: (t) => new Date(t.leaseEndDate).toLocaleDateString('tr-TR') },
            {
              header: 'Aylık Gelir',
              align: 'right',
              render: (t) => (
                <span style={{ fontFamily: tokens.fonts.numeric }}>
                  ₺{t.monthlyRevenue.toLocaleString('tr-TR')}
                </span>
              ),
            },
          ]}
        />
      </Box>
    </Box>
  )
}
