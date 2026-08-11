import { Box, Typography } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/Sidebar'
import { tokens } from '@/theme'

const trafficLights = ['#FF5F57', '#FEBC2E', '#28C840']

export default function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: { xs: 'stretch', md: 'center' },
        p: { xs: 0, md: 3 },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1600,
          height: { xs: '100vh', md: 'calc(100vh - 48px)' },
          display: 'flex',
          flexDirection: 'column',
          bgcolor: tokens.colors.surface,
          borderRadius: { xs: 0, md: 4 },
          overflow: 'hidden',
          border: `1px solid ${tokens.colors.border}`,
          boxShadow: { xs: 'none', md: '0 30px 70px -25px rgba(16, 24, 40, 0.35)' },
        }}
      >
        {/* macOS tarzı pencere başlığı */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            px: 2,
            py: 1.1,
            flexShrink: 0,
            borderBottom: `1px solid ${tokens.colors.border}`,
            bgcolor: tokens.colors.sidebar,
          }}
        >
          <Box sx={{ display: 'flex', gap: 0.9 }}>
            {trafficLights.map((color) => (
              <Box
                key={color}
                sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: color }}
              />
            ))}
          </Box>
          <Typography
            sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: 12.5,
              fontWeight: 600,
              color: tokens.colors.textSecondary,
            }}
          >
            TRYSK AI Analytics Platform
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexGrow: 1, minHeight: 0 }}>
          <Sidebar />
          <Box component="main" sx={{ flexGrow: 1, minWidth: 0, overflowY: 'auto' }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
