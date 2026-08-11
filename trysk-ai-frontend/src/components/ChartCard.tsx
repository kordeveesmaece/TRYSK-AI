import { Box, Paper, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { tokens } from '@/theme'

interface ChartCardProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export default function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <Paper sx={{ p: 3, borderRadius: 2.5, flex: 1, minWidth: 0 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6">{title}</Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ color: tokens.colors.textSecondary }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {children}
    </Paper>
  )
}
