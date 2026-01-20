import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '@context/DashboardContext'
import { UserList } from '@components/Users/UserList'
import { UserForm } from '@components/Users/UserForm'

export function UsersPage() {
  const navigate = useNavigate()
  const { state, actions } = useDashboard()
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    actions.fetchUsers()
    actions.fetchTeams()
  }, [])

  const handleUserClick = (userId: string) => {
    navigate(`/users/${userId}`)
  }

  const handleDelete = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      await actions.deleteUser(userId)
    }
  }

  const handleCreate = async (userData: Parameters<typeof actions.createUser>[0]) => {
    await actions.createUser(userData)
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
        <h2>Users</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn btn-primary"
        >
          {showForm ? 'Cancel' : '+ New User'}
        </button>
      </div>

      {showForm && (
        <div className="form-container card">
          <h3>Create New User</h3>
          <UserForm
            teams={state.teams}
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <UserList
        users={state.users}
        teams={state.teams}
        onUserClick={handleUserClick}
        onDeleteUser={handleDelete}
      />
    </div>
  )
}
