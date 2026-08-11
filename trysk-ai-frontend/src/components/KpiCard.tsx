import { Box, Paper, Typography } from '@mui/material'
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { tokens } from '@/theme'

interface KpiCardProps {
  label: string
  value: string
  icon: LucideIcon
  changePct?: number
  accent?: string
}

export default function KpiCard({ label, value, icon: Icon, changePct, accent }: KpiCardProps) {
  const positive = (changePct ?? 0) >= 0

  return (
    <Paper sx={{ p: 2.5, borderRadius: 2.5, flex: 1, minWidth: 200 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body2" sx={{ color: tokens.colors.textSecondary, fontWeight: 500 }}>
          {label}
        </Typography>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${accent ?? tokens.colors.primary}1A`,
            color: accent ?? tokens.colors.primary,
          }}
        >
          <Icon size={16} />
        </Box>
      </Box>

      <Typography sx={{ fontFamily: tokens.fonts.numeric, fontSize: 26, fontWeight: 600 }}>
        {value}
      </Typography>

      {changePct !== undefined && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.75 }}>
          {positive ? (
            <ArrowUpRight size={14} color={tokens.colors.success} />
          ) : (
            <ArrowDownRight size={14} color={tokens.colors.danger} />
          )}
          <Typography
            variant="body2"
            sx={{ color: positive ? tokens.colors.success : tokens.colors.danger, fontWeight: 600 }}
          >
            {Math.abs(changePct)}%
          </Typography>
          <Typography variant="body2" sx={{ color: tokens.colors.textSecondary }}>
            geçen aya göre
          </Typography>
        </Box>
      )}
    </Paper>
  )
}
