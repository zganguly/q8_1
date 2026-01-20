import { Team } from '../../types'

interface TeamCardProps {
  team: Team
  onClick: () => void
  onDelete: () => void
}

export function TeamCard({ team, onClick, onDelete }: TeamCardProps) {
  return (
    <div className="team-card card" onClick={onClick}>
      <div className="card-header">
        <h3>{team.name}</h3>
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
      <p className="card-description">{team.description}</p>
      <div className="card-footer">
        <span className="member-count">{team.memberCount} members</span>
      </div>
    </div>
  )
}
