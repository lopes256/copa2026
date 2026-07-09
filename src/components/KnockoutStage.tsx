import type { KnockoutMatch } from '../types'
import { teams } from '../data/teams'

interface KnockoutStageProps {
  matches: KnockoutMatch[]
  stage: string
  title: string
  onUpdateScore: (id: string, homeScore: number | null, awayScore: number | null) => void
  onResetScore: (id: string) => void
}

export function KnockoutStage({ matches, stage, title, onUpdateScore, onResetScore }: KnockoutStageProps) {
  const stageMatches = matches.filter(m => m.stage === stage)

  if (stageMatches.length === 0) return null

  const scoreOptions = Array.from({ length: 15 }, (_, i) => i)

  return (
    <section className="knockout-stage">
      <h2>{title}</h2>
      <div className="knockout-matches">
        {stageMatches.map(m => {
          const home = m.homeTeam ? teams.find(t => t.id === m.homeTeam) : null
          const away = m.awayTeam ? teams.find(t => t.id === m.awayTeam) : null

          const handleHomeScore = (e: React.ChangeEvent<HTMLSelectElement>) => {
            const val = parseInt(e.target.value)
            onUpdateScore(m.id, val, m.awayScore)
          }

          const handleAwayScore = (e: React.ChangeEvent<HTMLSelectElement>) => {
            const val = parseInt(e.target.value)
            onUpdateScore(m.id, m.homeScore, val)
          }

          return (
            <div key={m.id} className={`match-card ${m.played ? 'played' : ''} ${!m.homeTeam ? 'empty' : ''}`}>
              <div className="match-header">
                <span className="match-stage">{title}</span>
                <span className="match-date">{m.date}</span>
              </div>
              <div className="match-body">
                <div className="team home">
                  {home ? (
                    <>
                      <span className="flag">{home.flag}</span>
                      <span className="name">{home.name}</span>
                    </>
                  ) : (
                    <span className="name tbd">A definir</span>
                  )}
                </div>
                <div className="score">
                  {m.played ? (
                    <>
                      <span className="score-value">{m.homeScore}</span>
                      <span className="score-sep">×</span>
                      <span className="score-value">{m.awayScore}</span>
                    </>
                  ) : m.homeTeam ? (
                    <div className="score-inputs">
                      <select value={m.homeScore ?? ''} onChange={handleHomeScore}>
                        <option value="" disabled>--</option>
                        {scoreOptions.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                      <span className="score-sep">×</span>
                      <select value={m.awayScore ?? ''} onChange={handleAwayScore}>
                        <option value="" disabled>--</option>
                        {scoreOptions.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                  ) : (
                    <span className="tbd">?</span>
                  )}
                </div>
                <div className="team away">
                  {away ? (
                    <>
                      <span className="name">{away.name}</span>
                      <span className="flag">{away.flag}</span>
                    </>
                  ) : (
                    <span className="name tbd">A definir</span>
                  )}
                </div>
              </div>
              <div className="match-footer">
                <span className="stadium">{m.stadium}</span>
                {m.played && (
                  <button className="btn-reset" onClick={() => onResetScore(m.id)}>
                    Resetar
                  </button>
                )}
              </div>
              {m.played && m.winner && (
                <div className="match-winner">
                  Vencedor: {teams.find(t => t.id === m.winner)?.flag} {teams.find(t => t.id === m.winner)?.name}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
