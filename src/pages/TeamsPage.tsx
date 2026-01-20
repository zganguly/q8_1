import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '../context/DashboardContext'
import { TeamList } from '../components/Teams/TeamList'
import { TeamForm } from '../components/Teams/TeamForm'

export function TeamsPage() {
  const navigate = useNavigate()
  const { state, actions } = useDashboard()
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    actions.fetchTeams()
    actions.fetchUsers()
  }, [])

  const handleTeamClick = (teamId: string) => {
    navigate(`/teams/${teamId}`)
  }

  const handleDelete = async (teamId: string) => {
    if (confirm('Are you sure you want to delete this team?')) {
      await actions.deleteTeam(teamId)
    }
  }

  const handleCreate = async (teamData: Parameters<typeof actions.createTeam>[0]) => {
    await actions.createTeam(teamData)
    setShowForm(false)
  }

  if (state.isLoading) {
    return (
      <div className="page-content">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  if (state.error) {
    return (
      <div className="page-content">
        <div className="error-state">Error: {state.error}</div>
      </div>
    )
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Teams</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn btn-primary"
        >
          {showForm ? 'Cancel' : '+ New Team'}
        </button>
      </div>

      {showForm && (
        <div className="form-container card">
          <h3>Create New Team</h3>
          <TeamForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <TeamList
        teams={state.teams}
        onTeamClick={handleTeamClick}
        onDeleteTeam={handleDelete}
      />
    </div>
  )
}
