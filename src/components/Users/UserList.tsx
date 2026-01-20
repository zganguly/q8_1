import { User } from '../../types'
import { UserCard } from './UserCard'

interface UserListProps {
  users: User[]
  onUserClick: (userId: string) => void
  onDeleteUser: (userId: string) => void
}

export function UserList({ users, onUserClick, onDeleteUser }: UserListProps) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found. Create your first user!</p>
      </div>
    )
  }

  return (
    <div className="user-list">
      <div className="user-grid">
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => onUserClick(user.id)}
            onDelete={() => onDeleteUser(user.id)}
          />
        ))}
      </div>
    </div>
  )
}
