import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDashboard } from '../context/DashboardContext'

export function DashboardHome() {
  const { state, actions } = useDashboard()

  useEffect(() => {
    actions.fetchUsers()
    actions.fetchTeams()
    actions.fetchPermissions()
  }, [])

  const stats = {
    totalUsers: state.users.length,
    totalTeams: state.teams.length,
    totalPermissions: state.permissions.length,
    activeMembers: state.users.filter(u => u.role === 'member').length
  }

  return (
    <div className="page-content">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
          <Link to="/users" className="stat-link">View Users →</Link>
        </div>

        <div className="stat-card card">
          <h3>Total Teams</h3>
          <p className="stat-number">{stats.totalTeams}</p>
          <Link to="/teams" className="stat-link">View Teams →</Link>
        </div>

        <div className="stat-card card">
          <h3>Permissions</h3>
          <p className="stat-number">{stats.totalPermissions}</p>
          <Link to="/permissions" className="stat-link">View Permissions →</Link>
        </div>

        <div className="stat-card card">
          <h3>Active Members</h3>
          <p className="stat-number">{stats.activeMembers}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <Link to="/users/new" className="action-card card">
            <h4>+ Create User</h4>
            <p>Add a new user to the system</p>
          </Link>
          <Link to="/teams/new" className="action-card card">
            <h4>+ Create Team</h4>
            <p>Create a new team</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
