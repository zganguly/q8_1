import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useDashboard } from '@context/DashboardContext'
import { UserForm } from '@components/Users/UserForm'

export function UserDetails() {
  const { id } = useParams<{ id: string }>()
  const { state, actions } = useDashboard()
  const [isEditing, setIsEditing] = useState(false)

  const user = state.users.find(u => u.id === id)
  const team = user?.teamId ? state.teams.find(t => t.id === user.teamId) : null
  const userPermissions = state.permissions.filter(p => p.userId === id)

  if (!user) {
    return (
      <div className="error-state">
        <p>User not found</p>
        <Link to="/users">Back to Users</Link>
      </div>
    )
  }

  const handleUpdate = async (userData: Parameters<typeof actions.updateUser>[1]) => {
    await actions.updateUser(user!.id, userData)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="page-content">
        <h2>Edit User</h2>
        <UserForm
          initialData={user}
          teams={state.teams}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    )
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>User Details</h2>
        <div className="page-actions">
          <button onClick={() => setIsEditing(true)} className="btn btn-primary">
            Edit
          </button>
          <Link to="/users" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </div>

      <div className="details-card card">
        <div className="detail-row">
          <strong>Name:</strong>
          <span>{user.name}</span>
        </div>
        <div className="detail-row">
          <strong>Email:</strong>
          <span>{user.email}</span>
        </div>
        <div className="detail-row">
          <strong>Role:</strong>
          <span className={`role-badge role-${user.role}`}>{user.role}</span>
        </div>
        <div className="detail-row">
          <strong>Team:</strong>
          <span>{team ? team.name : 'No Team'}</span>
        </div>
        <div className="detail-row">
          <strong>Created:</strong>
          <span>{new Date(user.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {userPermissions.length > 0 && (
        <div className="section">
          <h3>Permissions</h3>
          <div className="permissions-list">
            {userPermissions.map(permission => {
              const permTeam = state.teams.find(t => t.id === permission.teamId)
              return (
                <div key={permission.id} className="permission-item">
                  <strong>{permTeam?.name || 'Unknown Team'}</strong>
                  <div className="permission-badges">
                    {permission.canView && <span className="badge">View</span>}
                    {permission.canEdit && <span className="badge">Edit</span>}
                    {permission.canDelete && <span className="badge">Delete</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
