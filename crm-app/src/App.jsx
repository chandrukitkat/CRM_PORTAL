import { BrowserRouter, Navigate, Route, Routes, Outlet } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import LeadsPage from './pages/LeadsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import InteractiveAnalyticsPage from './pages/InteractiveAnalyticsPage'
import PipelinePage from './pages/PipelinePage'
import SettingsPage from './pages/SettingsPage'
import LogoutPage from './pages/LogoutPage'
import AddLeadPage from './pages/AddLeadPage'
import EditLeadPage from './pages/EditLeadPage'
import LoginPage from './pages/LoginPage'
import AIChatPage from './pages/AIChatPage'

function ProtectedRoute() {
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true'
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="ai-copilot" element={<AIChatPage />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="interactive-analytics" element={<InteractiveAnalyticsPage />} />
            <Route path="pipeline" element={<PipelinePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="logout" element={<LogoutPage />} />
            <Route path="add-lead" element={<AddLeadPage />} />
            <Route path="edit-lead/:id" element={<EditLeadPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

