import { useState } from 'react'
import { User, Team } from '@types'
import { UserCard } from '@components/Users/UserCard'

interface UserListProps {
  users: User[]
  teams: Team[]
  onUserClick: (userId: string) => void
  onDeleteUser: (userId: string) => void
}

export function UserList({ users, teams, onUserClick, onDeleteUser }: UserListProps) {
  const [selectedTeam, setSelectedTeam] = useState<string>('')

  const filteredUsers = selectedTeam === '' 
    ? users 
    : users.filter(user => user.teamId === selectedTeam)

  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found. Create your first user!</p>
      </div>
    )
  }

  return (
    <div className="user-list">
      <div className="filter-section">
        <label htmlFor="team-filter">Filter by Team:</label>
        <select
          id="team-filter"
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="filter-dropdown"
        >
          <option value="">All Teams</option>
          {teams.map(team => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="empty-state">
          <p>No users found for the selected team.</p>
        </div>
      ) : (
        <div className="user-grid">
          {filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => onUserClick(user.id)}
              onDelete={() => onDeleteUser(user.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
