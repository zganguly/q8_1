import { useState, useEffect } from 'react'
import { User, Team } from '../../types'

interface UserFormProps {
  initialData?: Partial<User>
  teams: Team[]
  onSubmit: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

export function UserForm({ initialData, teams, onSubmit, onCancel }: UserFormProps) {
  const [name, setName] = useState(initialData?.name || '')
  const [email, setEmail] = useState(initialData?.email || '')
  const [role, setRole] = useState<User['role']>(initialData?.role || 'member')
  const [teamId, setTeamId] = useState(initialData?.teamId || '')

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '')
      setEmail(initialData.email || '')
      setRole(initialData.role || 'member')
      setTeamId(initialData.teamId || '')
    }
  }, [initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      name,
      email,
      role,
      teamId: teamId || null
    })
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="role">Role</label>
        <select 
          id="role"
          value={role} 
          onChange={(e) => setRole(e.target.value as User['role'])}
        >
          <option value="admin">Admin</option>
          <option value="member">Member</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="team">Team</label>
        <select 
          id="team"
          value={teamId} 
          onChange={(e) => setTeamId(e.target.value)}
        >
          <option value="">No Team</option>
          {teams.map(team => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Save
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  )
}
