import type { Match, GroupStanding } from '../types'
import { MatchCard } from './MatchCard'
import { teams } from '../data/teams'

interface GroupStageProps {
  matches: Match[]
  standings: GroupStanding[]
  onUpdateScore: (id: string, homeScore: number | null, awayScore: number | null) => void
  onResetScore: (id: string) => void
}

const groupLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

export function GroupStage({ matches, standings, onUpdateScore, onResetScore }: GroupStageProps) {
  const groupMatches = matches.filter(m => m.stage === 'group')

  return (
    <section className="group-stage">
      <h2>Fase de Grupos</h2>
      <div className="groups-grid">
        {groupLabels.map(group => {
          const groupTeams = teams.filter(t => t.group === group)
          const groupMatchList = groupMatches.filter(m => m.group === group)
          const groupStandings = standings.filter(s => s.group === group)

          return (
            <div key={group} className="group-card">
              <h3>Grupo {group}</h3>
              <div className="group-teams">
                {groupTeams.map(t => (
                  <span key={t.id} className="group-team-tag">
                    {t.flag} {t.name}
                  </span>
                ))}
              </div>
              <div className="group-matches">
                {groupMatchList.map(m => (
                  <MatchCard
                    key={m.id}
                    match={m}
                    onUpdateScore={onUpdateScore}
                    onResetScore={onResetScore}
                  />
                ))}
              </div>
              <table className="standings-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Time</th>
                    <th>P</th>
                    <th>J</th>
                    <th>V</th>
                    <th>E</th>
                    <th>D</th>
                    <th>GP</th>
                    <th>GC</th>
                    <th>SG</th>
                  </tr>
                </thead>
                <tbody>
                  {groupStandings.map((s, i) => {
                    const team = teams.find(t => t.id === s.team)
                    return (
                      <tr key={s.team} className={i < 2 ? 'qualified' : ''}>
                        <td>{i + 1}</td>
                        <td>{team?.flag} {team?.name}</td>
                        <td className="bold">{s.pts}</td>
                        <td>{s.gp}</td>
                        <td>{s.w}</td>
                        <td>{s.d}</td>
                        <td>{s.l}</td>
                        <td>{s.gf}</td>
                        <td>{s.ga}</td>
                        <td>{s.gd}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )
        })}
      </div>
    </section>
  )
}
