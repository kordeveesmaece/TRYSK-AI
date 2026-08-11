import { createTheme } from '@mui/material/styles'

/**
 * Tasarım token sistemi (v2 — açık tema)
 * ----------------------------------------
 * Palet: Açık, beyaza yakın zemin ve açık sol menü — kurumsal AI asistanı
 * referanslarındaki (TYRO tarzı) hafif, ferah his. Kimlik/AI unsurları
 * (logo, avatarlar, AI paneli) için çok renkli mor-pembe-mavi-turkuaz
 * gradyan — marka imzası, düz UI elemanlarında kullanılmıyor.
 * Tipografi: Başlıklarda "Sora", gövde/tablolarda "Inter", KPI rakamlarında
 * "JetBrains Mono".
 */

export const tokens = {
  colors: {
    canvas: '#F7F8FA',
    surface: '#FFFFFF',
    border: '#E4E7EC',
    sidebar: '#FFFFFF',
    sidebarBorder: '#EAECF0',
    sidebarActiveBg: '#F0F4FF',
    sidebarText: '#475467',
    sidebarTextActive: '#101828',
    sidebarGroupLabel: '#98A2B3',
    textPrimary: '#101828',
    textSecondary: '#667085',
    primary: '#2F6FED',
    primaryDark: '#1D4FC4',
    success: '#12B76A',
    warning: '#F79009',
    danger: '#F04438',
    // AI paneli kenarlığı için (canlı/aktif hissi)
    aiGradient: 'linear-gradient(135deg, #6D5BFF 0%, #2F6FED 55%, #00C2A8 100%)',
    // Logo, avatarlar, kimlik rozetleri için — daha renkli/canlı
    identityGradient: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 45%, #2F6FED 100%)',
  },
  fonts: {
    display: '"Sora", sans-serif',
    body: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif',
    numeric: '"JetBrains Mono", monospace',
  },
}

export const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: tokens.colors.canvas,
      paper: tokens.colors.surface,
    },
    primary: {
      main: tokens.colors.primary,
      dark: tokens.colors.primaryDark,
    },
    success: { main: tokens.colors.success },
    warning: { main: tokens.colors.warning },
    error: { main: tokens.colors.danger },
    text: {
      primary: tokens.colors.textPrimary,
      secondary: tokens.colors.textSecondary,
    },
    divider: tokens.colors.border,
  },
  typography: {
    fontFamily: tokens.fonts.body,
    h1: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    h2: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    h3: { fontFamily: tokens.fonts.display, fontWeight: 600 },
    h4: { fontFamily: tokens.fonts.display, fontWeight: 600, fontSize: '1.5rem' },
    h5: { fontFamily: tokens.fonts.display, fontWeight: 600, fontSize: '1.15rem' },
    h6: { fontFamily: tokens.fonts.display, fontWeight: 600, fontSize: '1rem' },
    body1: { fontSize: '0.9rem' },
    body2: { fontSize: '0.825rem' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          // "Masaüstü duvar kağıdı" hissi — pencere bunun üstünde yüzüyor
          background:
            'radial-gradient(circle at 15% 10%, #EEF0FF 0%, #F7F8FA 45%, #F2ECFB 100%)',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
        '*::-webkit-scrollbar': {
          width: 8,
          height: 8,
        },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(16, 24, 40, 0.18)',
          borderRadius: 8,
        },
        '*::-webkit-scrollbar-track': {
          backgroundColor: 'transparent',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${tokens.colors.border}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: tokens.colors.border,
        },
      },
    },
  },
})
