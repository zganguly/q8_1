import { Team } from '@types'
import { TeamCard } from '@components/Teams/TeamCard'

interface TeamListProps {
  teams: Team[]
  onTeamClick: (teamId: string) => void
  onDeleteTeam: (teamId: string) => void
}

export function TeamList({ teams, onTeamClick, onDeleteTeam }: TeamListProps) {
  if (teams.length === 0) {
    return (
      <div className="empty-state">
        <p>No teams found. Create your first team!</p>
      </div>
    )
  }

  return (
    <div className="team-list">
      <div className="team-grid">
        {teams.map(team => (
          <TeamCard
            key={team.id}
            team={team}
            onClick={() => onTeamClick(team.id)}
            onDelete={() => onDeleteTeam(team.id)}
          />
        ))}
      </div>
    </div>
  )
}
