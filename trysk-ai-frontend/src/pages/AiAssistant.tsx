import { Box } from '@mui/material'
import TopBar from '@/components/TopBar'
import AiAssistantChat from '@/components/AiAssistantChat'

export default function AiAssistant() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="AI Asistan" subtitle="MCP üzerinden D365FO verilerini doğal dille sorgulayın" />
      <Box sx={{ flexGrow: 1, minHeight: 0, p: 3 }}>
        <AiAssistantChat />
      </Box>
    </Box>
  )
}
