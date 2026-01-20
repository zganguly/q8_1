import { useEffect } from 'react'
import { useDashboard } from '../context/DashboardContext'
import { PermissionList } from '../components/Permissions/PermissionList'

export function PermissionsPage() {
  const { state, actions } = useDashboard()

  useEffect(() => {
    actions.fetchPermissions()
    actions.fetchUsers()
    actions.fetchTeams()
  }, [])

  const handleUpdatePermission = async (id: string, data: Parameters<typeof actions.updatePermission>[1]) => {
    await actions.updatePermission(id, data)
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
        <h2>Permissions</h2>
      </div>

      <PermissionList
        permissions={state.permissions}
        users={state.users}
        teams={state.teams}
        onUpdatePermission={handleUpdatePermission}
      />
    </div>
  )
}
