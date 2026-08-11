import { Avatar, Box, Chip, IconButton, Paper, Typography } from '@mui/material'
import { Paperclip, Mic, RotateCcw, Send, Sparkles, Wrench } from 'lucide-react'
import { useState, type ChangeEvent, type KeyboardEvent } from 'react'
import type { ChatMessage } from '@/types/domain'
import { tokens } from '@/theme'
import { sendChatMessage } from '@/services/api'

const WELCOME: ChatMessage = {
  id: 'm0',
  role: 'assistant',
  content:
    'Merhaba! Ben TRYSK AI, kurumsal analiz asistanınız. Size nasıl yardımcı olabilirim?\n\n' +
    '•  Kira sözleşmesi bitiş tarihlerini sorgulamak\n' +
    '•  AVM bazında doluluk oranı analizi\n' +
    '•  Kiracı ve sektör bazlı gelir özeti\n' +
    '•  Firma/sektöre göre kiracı arama\n' +
    '•  Genel sorularınızı yanıtlamak\n\n' +
    'Ne öğrenmek istersiniz?',
  timestamp: new Date().toISOString(),
}

export default function AiAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME])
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
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: "Backend'e ulaşılamadı. FastAPI (localhost:8000) ve Ollama'nın çalıştığından emin ol.",
          timestamp: new Date().toISOString(),
        },
      ])
    } finally {
      setThinking(false)
    }
  }

  function resetChat() {
    setMessages([WELCOME])
  }

  return (
    <Box sx={{ maxWidth: 980, mx: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Persona / ajan kartı */}
      <Paper
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          py: 1.75,
          borderRadius: 3,
          mb: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ background: tokens.colors.identityGradient, width: 38, height: 38 }}>
            <Sparkles size={18} />
          </Avatar>
          <Box>
            <Typography variant="h6">TRYSK AI</Typography>
            <Typography variant="body2" sx={{ color: tokens.colors.textSecondary }}>
              Genel AI sohbet, TRYSK veri analiz ajanı
            </Typography>
          </Box>
        </Box>
        <Chip
          icon={<RotateCcw size={13} />}
          label="Yeni sohbet başlat"
          onClick={resetChat}
          clickable
          size="small"
          sx={{ fontWeight: 600 }}
        />
      </Paper>

      {/* Mesaj alanı - karşılıklı balonlar */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2, px: 0.5, pb: 2 }}>
        {messages.map((m) => (
          <Box
            key={m.id}
            sx={{
              display: 'flex',
              flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
              alignItems: 'flex-start',
              gap: 1.25,
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                flexShrink: 0,
                background: m.role === 'user' ? tokens.colors.identityGradient : tokens.colors.aiGradient,
                fontSize: 13,
              }}
            >
              {m.role === 'user' ? 'SY' : <Sparkles size={15} />}
            </Avatar>

            <Box
              sx={{
                maxWidth: '72%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: m.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  px: 2,
                  py: 1.25,
                  borderRadius: 3,
                  bgcolor: m.role === 'user' ? tokens.colors.primary : tokens.colors.surface,
                  color: m.role === 'user' ? '#fff' : tokens.colors.textPrimary,
                  border: m.role === 'user' ? 'none' : `1px solid ${tokens.colors.border}`,
                }}
              >
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                  {m.content}
                </Typography>
              </Paper>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
                {m.toolCalled && (
                  <Chip
                    icon={<Wrench size={11} />}
                    label={m.toolCalled}
                    size="small"
                    sx={{ fontSize: 10.5, fontFamily: tokens.fonts.numeric, height: 20 }}
                  />
                )}
                <Typography sx={{ fontSize: 11, color: tokens.colors.textSecondary }}>
                  {new Date(m.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
        {thinking && (
          <Typography variant="body2" sx={{ color: tokens.colors.textSecondary, fontStyle: 'italic', pl: 5.5 }}>
            MCP tool çağrılıyor…
          </Typography>
        )}
      </Box>

      {/* Giriş çubuğu */}
      <Paper sx={{ display: 'flex', alignItems: 'center', gap: 1, borderRadius: 4, px: 1.5, py: 1 }}>
        <IconButton size="small" disabled sx={{ color: tokens.colors.textSecondary }}>
          <Paperclip size={17} />
        </IconButton>
        <Box
          component="input"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          onKeyDown={(e: KeyboardEvent) => e.key === 'Enter' && handleSend()}
          placeholder="Bir şey yaz..."
          sx={{
            flexGrow: 1,
            border: 'none',
            outline: 'none',
            fontSize: 14.5,
            fontFamily: tokens.fonts.body,
            bgcolor: 'transparent',
          }}
        />
        <IconButton size="small" disabled sx={{ color: tokens.colors.textSecondary }}>
          <Mic size={17} />
        </IconButton>
        <IconButton
          onClick={handleSend}
          sx={{ bgcolor: tokens.colors.primary, color: '#fff', '&:hover': { bgcolor: tokens.colors.primaryDark } }}
        >
          <Send size={16} />
        </IconButton>
      </Paper>
    </Box>
  )
}
