import { Avatar, Box, InputBase, Typography } from '@mui/material'
import { Search } from 'lucide-react'
import { tokens } from '@/theme'

interface TopBarProps {
  title: string
  subtitle?: string
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 4,
        py: 2.5,
        borderBottom: `1px solid ${tokens.colors.border}`,
      }}
    >
      <Box>
        <Typography variant="h4">{title}</Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ color: tokens.colors.textSecondary, mt: 0.25 }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            bgcolor: tokens.colors.canvas,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: '8px',
            px: 1.5,
            py: 0.75,
            width: 260,
          }}
        >
          <Search size={16} color={tokens.colors.textSecondary} />
          <InputBase placeholder="Mağaza, kiracı ara..." sx={{ fontSize: 14, width: '100%' }} />
        </Box>
        <Avatar sx={{ width: 34, height: 34, background: tokens.colors.identityGradient, fontSize: 14 }}>
          SY
        </Avatar>
      </Box>
    </Box>
  )
}
