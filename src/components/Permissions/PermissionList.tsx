import { Permission, User, Team } from '@types'
import { PermissionCard } from '@components/Permissions/PermissionCard'

interface PermissionListProps {
  permissions: Permission[]
  users: User[]
  teams: Team[]
  onUpdatePermission: (id: string, data: Partial<Permission>) => void
}

export function PermissionList({ permissions, users, teams, onUpdatePermission }: PermissionListProps) {
  if (permissions.length === 0) {
    return (
      <div className="empty-state">
        <p>No permissions found.</p>
      </div>
    )
  }

  return (
    <div className="permission-list">
      <div className="permission-grid">
        {permissions.map(permission => {
          const user = users.find(u => u.id === permission.userId)
          const team = teams.find(t => t.id === permission.teamId)
          return (
            <PermissionCard
              key={permission.id}
              permission={permission}
              userName={user?.name || 'Unknown User'}
              teamName={team?.name || 'Unknown Team'}
              onUpdate={onUpdatePermission}
            />
          )
        })}
      </div>
    </div>
  )
}
