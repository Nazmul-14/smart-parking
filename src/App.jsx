import { Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import DashboardPage from './pages/DashboardPage'
import HistoryPage from './pages/HistoryPage'

export default function App() {
  return <AppShell><Routes><Route path="/" element={<DashboardPage />} /><Route path="/history" element={<HistoryPage />} /></Routes></AppShell>
}

