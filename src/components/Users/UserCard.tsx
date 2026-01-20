import { User } from '../../types'

interface UserCardProps {
  user: User
  onClick: () => void
  onDelete: () => void
}

export function UserCard({ user, onClick, onDelete }: UserCardProps) {
  return (
    <div className="user-card card" onClick={onClick}>
      <div className="card-header">
        <h3>{user.name}</h3>
        <button 
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
        >
          ×
        </button>
      </div>
      <p className="card-email">{user.email}</p>
      <span className={`role-badge role-${user.role}`}>
        {user.role}
      </span>
    </div>
  )
}
