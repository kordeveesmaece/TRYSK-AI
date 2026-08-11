import { Box, Chip, IconButton, Paper, Typography } from '@mui/material'
import { Send, Sparkles, Wrench } from 'lucide-react'
import { useState, type ChangeEvent, type KeyboardEvent } from 'react'
import type { ChatMessage } from '@/types/domain'
import { tokens } from '@/theme'
import { sendChatMessage } from '@/services/api'

const initialMessages: ChatMessage[] = [
  {
    id: 'm0',
    role: 'assistant',
    content:
      'Merhaba! TRYSK verilerinizi doğal dille sorgulayabilirsiniz. Örn: "Bu ay dolan sözleşmeler hangileri?"',
    timestamp: new Date().toISOString(),
  },
]

export default function AiChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)

  async function handleSend() {
    if (!input.trim()) return
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setThinking(true)

    try {
      const reply = await sendChatMessage(userMsg.content)
      setMessages((prev) => [...prev, reply])
    } catch (error) {
      console.error('AI chat error:', error)
      const message = error instanceof Error ? error.message : 'Bilinmeyen bir hata oluştu.'
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `Sohbet sırasında bir hata oluştu: ${message}`,
          timestamp: new Date().toISOString(),
        },
      ])
    } finally {
      setThinking(false)
    }
  }

  return (
    <Paper
      sx={{
        width: 340,
        flexShrink: 0,
        borderRadius: 2.5,
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 210px)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          padding: '1.5px',
          borderRadius: 'inherit',
          background: tokens.colors.aiGradient,
          backgroundSize: '200% 200%',
          animation: 'aiGlow 6s ease infinite',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          pointerEvents: 'none',
        },
        '@keyframes aiGlow': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2.5, py: 2, borderBottom: `1px solid ${tokens.colors.border}` }}>
        <Sparkles size={16} color={tokens.colors.primary} />
        <Typography variant="h6">AI Asistan</Typography>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 2.5, py: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {messages.map((m) => (
          <Box key={m.id} sx={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
            <Box
              sx={{
                bgcolor: m.role === 'user' ? tokens.colors.primary : tokens.colors.canvas,
                color: m.role === 'user' ? '#fff' : tokens.colors.textPrimary,
                borderRadius: 2,
                px: 1.75,
                py: 1.1,
              }}
            >
              <Typography variant="body2">{m.content}</Typography>
            </Box>
            {m.toolCalled && (
              <Chip
                icon={<Wrench size={12} />}
                label={m.toolCalled}
                size="small"
                sx={{ mt: 0.5, fontSize: 11, fontFamily: tokens.fonts.numeric }}
              />
            )}
          </Box>
        ))}
        {thinking && (
          <Typography variant="body2" sx={{ color: tokens.colors.textSecondary, fontStyle: 'italic' }}>
            MCP tool çağrılıyor…
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', gap: 1, p: 2, borderTop: `1px solid ${tokens.colors.border}` }}>
        <Box
          component="input"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          onKeyDown={(e: KeyboardEvent) => e.key === 'Enter' && handleSend()}
          placeholder="Bir soru sorun..."
          sx={{
            flexGrow: 1,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: '8px',
            px: 1.5,
            py: 1,
            fontSize: 14,
            fontFamily: tokens.fonts.body,
            outline: 'none',
          }}
        />
        <IconButton onClick={handleSend} sx={{ bgcolor: tokens.colors.primary, color: '#fff', '&:hover': { bgcolor: tokens.colors.primaryDark } }}>
          <Send size={16} />
        </IconButton>
      </Box>
    </Paper>
  )
}
