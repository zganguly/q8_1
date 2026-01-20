import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DashboardProvider } from './context/DashboardContext'
import { Layout } from './components/Layout/Layout'
import { DashboardHome } from './pages/DashboardHome'
import { UsersPage } from './pages/UsersPage'
import { TeamsPage } from './pages/TeamsPage'
import { PermissionsPage } from './pages/PermissionsPage'
import { UserDetails } from './components/Users/UserDetails'
import { TeamDetails } from './components/Teams/TeamDetails'
import './App.css'

function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/teams/:id" element={<TeamDetails />} />
            <Route path="/permissions" element={<PermissionsPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </DashboardProvider>
  )
}

export default App
