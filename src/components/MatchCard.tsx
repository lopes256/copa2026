import type { Match } from '../types'
import { teams } from '../data/teams'

interface MatchCardProps {
  match: Match
  onUpdateScore: (id: string, homeScore: number | null, awayScore: number | null) => void
  onResetScore: (id: string) => void
}

export function MatchCard({ match, onUpdateScore, onResetScore }: MatchCardProps) {
  const home = teams.find(t => t.id === match.homeTeam)
  const away = teams.find(t => t.id === match.awayTeam)

  const handleHomeScore = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = parseInt(e.target.value)
    onUpdateScore(match.id, val, match.awayScore)
  }

  const handleAwayScore = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = parseInt(e.target.value)
    onUpdateScore(match.id, match.homeScore, val)
  }

  const scoreOptions = Array.from({ length: 15 }, (_, i) => i)

  return (
    <div className={`match-card ${match.played ? 'played' : ''}`}>
      <div className="match-header">
        <span className="match-group">{match.group}</span>
        <span className="match-stage">{match.stage === 'group' ? 'Grupo' : match.stage}</span>
        <span className="match-date">{match.date}</span>
      </div>
      <div className="match-body">
        <div className="team home">
          <span className="flag">{home?.flag}</span>
          <span className="name">{home?.name}</span>
        </div>
        <div className="score">
          {match.played ? (
            <>
              <span className="score-value">{match.homeScore}</span>
              <span className="score-sep">×</span>
              <span className="score-value">{match.awayScore}</span>
            </>
          ) : (
            <div className="score-inputs">
              <select value={match.homeScore ?? ''} onChange={handleHomeScore}>
                <option value="" disabled>--</option>
                {scoreOptions.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <span className="score-sep">×</span>
              <select value={match.awayScore ?? ''} onChange={handleAwayScore}>
                <option value="" disabled>--</option>
                {scoreOptions.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          )}
        </div>
        <div className="team away">
          <span className="name">{away?.name}</span>
          <span className="flag">{away?.flag}</span>
        </div>
      </div>
      <div className="match-footer">
        <span className="stadium">{match.stadium}</span>
        {match.played && (
          <button className="btn-reset" onClick={() => onResetScore(match.id)}>
            Resetar
          </button>
        )}
      </div>
    </div>
  )
}
