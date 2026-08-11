import axios from 'axios'
import type { ChatMessage } from '@/types/domain'

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 60_000,
})

// Backend'deki /api/chat endpoint'i şu şekli dönecek şekilde tasarlanmalı:
// { message: ChatMessage, chartUpdate?: {...}, kpiUpdate?: {...} }
// Böylece AI cevabı hem sohbet balonunu hem dashboard state'ini tek istekte günceller.
export async function sendChatMessage(content: string): Promise<ChatMessage> {
  const { data } = await apiClient.post('/chat', { message: content })
  return data.message
}
