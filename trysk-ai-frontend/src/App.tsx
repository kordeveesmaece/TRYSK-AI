import { Route, Routes } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Dashboard from '@/pages/Dashboard'
import Shops from '@/pages/Shops'
import Tenants from '@/pages/Tenants'
import Analytics from '@/pages/Analytics'
import AiAssistant from '@/pages/AiAssistant'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/tenants" element={<Tenants />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
      </Route>
    </Routes>
  )
}
