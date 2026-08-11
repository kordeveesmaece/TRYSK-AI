import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material'
import {
  LayoutDashboard,
  Store,
  Users,
  LineChart,
  Sparkles,
  Settings,
  HelpCircle,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { tokens } from '@/theme'

interface NavItem {
  label: string
  path: string
  icon: typeof LayoutDashboard
}

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: 'ÇALIŞMA ALANI',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
      { label: 'Mağazalar', path: '/shops', icon: Store },
      { label: 'Kiracılar', path: '/tenants', icon: Users },
      { label: 'Analitik', path: '/analytics', icon: LineChart },
    ],
  },
  {
    label: 'AI',
    items: [{ label: 'AI Asistan', path: '/ai-assistant', icon: Sparkles }],
  },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <Box
      component="nav"
      sx={{
        width: 248,
        flexShrink: 0,
        bgcolor: tokens.colors.sidebar,
        borderRight: `1px solid ${tokens.colors.sidebarBorder}`,
        height: '100%',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        px: 2,
        py: 3,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1, mb: 4 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '9px',
            background: tokens.colors.identityGradient,
          }}
        />
        <Box>
          <Typography sx={{ fontFamily: tokens.fonts.display, fontWeight: 700, lineHeight: 1.1, color: tokens.colors.textPrimary }}>
            TRYSK AI
          </Typography>
          <Typography sx={{ fontSize: 11, color: tokens.colors.textSecondary }}>
            Analytics Platform
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, flexGrow: 1 }}>
        {navGroups.map((group) => (
          <Box key={group.label}>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 0.6,
                color: tokens.colors.sidebarGroupLabel,
                px: 1.5,
                mb: 0.75,
              }}
            >
              {group.label}
            </Typography>
            <List sx={{ display: 'flex', flexDirection: 'column', gap: 0.25, p: 0 }}>
              {group.items.map(({ label, path, icon: Icon }) => {
                const active = location.pathname === path
                return (
                  <ListItemButton
                    key={path}
                    component={NavLink}
                    to={path}
                    sx={{
                      borderRadius: '8px',
                      color: active ? tokens.colors.sidebarTextActive : tokens.colors.sidebarText,
                      bgcolor: active ? tokens.colors.sidebarActiveBg : 'transparent',
                      '&:hover': { bgcolor: tokens.colors.sidebarActiveBg },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 34, color: active ? tokens.colors.primary : 'inherit' }}>
                      <Icon size={17} />
                    </ListItemIcon>
                    <ListItemText
                      primary={label}
                      primaryTypographyProps={{ fontSize: 13.5, fontWeight: active ? 600 : 500 }}
                    />
                  </ListItemButton>
                )
              })}
            </List>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25, borderTop: `1px solid ${tokens.colors.sidebarBorder}`, pt: 1.5 }}>
        <ListItemButton sx={{ borderRadius: '8px', color: tokens.colors.sidebarText }}>
          <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
            <Settings size={17} />
          </ListItemIcon>
          <ListItemText primary="Ayarlar" primaryTypographyProps={{ fontSize: 13.5, fontWeight: 500 }} />
        </ListItemButton>
        <ListItemButton sx={{ borderRadius: '8px', color: tokens.colors.sidebarText }}>
          <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
            <HelpCircle size={17} />
          </ListItemIcon>
          <ListItemText primary="Yardım" primaryTypographyProps={{ fontSize: 13.5, fontWeight: 500 }} />
        </ListItemButton>
        <Typography sx={{ fontSize: 11, color: tokens.colors.sidebarGroupLabel, px: 1.5, mt: 1 }}>
          D365FO · Ollama · MCP
        </Typography>
      </Box>
    </Box>
  )
}
