import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useDashboard } from '@context/DashboardContext'
import { TeamForm } from '@components/Teams/TeamForm'

export function TeamDetails() {
  const { id } = useParams<{ id: string }>()
  const { state, actions } = useDashboard()
  const [isEditing, setIsEditing] = useState(false)

  const team = state.teams.find(t => t.id === id)
  const teamMembers = state.users.filter(u => u.teamId === id)

  if (!team) {
    return (
      <div className="error-state">
        <p>Team not found</p>
        <Link to="/teams">Back to Teams</Link>
      </div>
    )
  }

  const handleUpdate = async (teamData: Parameters<typeof actions.updateTeam>[1]) => {
    await actions.updateTeam(team!.id, teamData)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="page-content">
        <h2>Edit Team</h2>
        <TeamForm
          initialData={team}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    )
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Team Details</h2>
        <div className="page-actions">
          <button onClick={() => setIsEditing(true)} className="btn btn-primary">
            Edit
          </button>
          <Link to="/teams" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </div>

      <div className="details-card card">
        <div className="detail-row">
          <strong>Name:</strong>
          <span>{team.name}</span>
        </div>
        <div className="detail-row">
          <strong>Description:</strong>
          <span>{team.description}</span>
        </div>
        <div className="detail-row">
          <strong>Members:</strong>
          <span>{team.memberCount}</span>
        </div>
        <div className="detail-row">
          <strong>Created:</strong>
          <span>{new Date(team.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {teamMembers.length > 0 && (
        <div className="section">
          <h3>Team Members</h3>
          <div className="members-list">
            {teamMembers.map(member => (
              <Link 
                key={member.id} 
                to={`/users/${member.id}`}
                className="member-item"
              >
                <div>
                  <strong>{member.name}</strong>
                  <span className="member-email">{member.email}</span>
                </div>
                <span className={`role-badge role-${member.role}`}>
                  {member.role}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
