import { Permission } from '../../types'

interface PermissionCardProps {
  permission: Permission
  userName: string
  teamName: string
  onUpdate: (id: string, data: Partial<Permission>) => void
}

export function PermissionCard({ permission, userName, teamName, onUpdate }: PermissionCardProps) {
  const handleToggle = (field: 'canView' | 'canEdit' | 'canDelete') => {
    onUpdate(permission.id, {
      [field]: !permission[field]
    })
  }

  return (
    <div className="permission-card card">
      <div className="permission-header">
        <div>
          <h4>{userName}</h4>
          <p className="permission-team">{teamName}</p>
        </div>
      </div>
      <div className="permission-controls">
        <label className="permission-toggle">
          <input
            type="checkbox"
            checked={permission.canView}
            onChange={() => handleToggle('canView')}
          />
          <span>View</span>
        </label>
        <label className="permission-toggle">
          <input
            type="checkbox"
            checked={permission.canEdit}
            onChange={() => handleToggle('canEdit')}
          />
          <span>Edit</span>
        </label>
        <label className="permission-toggle">
          <input
            type="checkbox"
            checked={permission.canDelete}
            onChange={() => handleToggle('canDelete')}
          />
          <span>Delete</span>
        </label>
      </div>
    </div>
  )
}
