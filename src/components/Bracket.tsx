import type { KnockoutMatch } from '../types'
import { teams } from '../data/teams'

interface BracketProps {
  matches: KnockoutMatch[]
}

function MatchBracket({ match }: { match: KnockoutMatch }) {
  const home = match.homeTeam ? teams.find(t => t.id === match.homeTeam) : null
  const away = match.awayTeam ? teams.find(t => t.id === match.awayTeam) : null

  return (
    <div className={`bracket-match ${match.played ? 'played' : ''}`}>
      <div className={`bracket-team ${match.winner === match.homeTeam ? 'winner' : ''}`}>
        <span>{home ? `${home.flag} ${home.name}` : 'TBD'}</span>
        <span className="bracket-score">{match.played ? match.homeScore : '-'}</span>
      </div>
      <div className={`bracket-team ${match.winner === match.awayTeam ? 'winner' : ''}`}>
        <span>{away ? `${away.flag} ${away.name}` : 'TBD'}</span>
        <span className="bracket-score">{match.played ? match.awayScore : '-'}</span>
      </div>
    </div>
  )
}

export function Bracket({ matches }: BracketProps) {
  const round32 = matches.filter(m => m.stage === 'round32')
  const round16 = matches.filter(m => m.stage === 'round16')
  const quarters = matches.filter(m => m.stage === 'quarter')
  const semis = matches.filter(m => m.stage === 'semi')
  const thirdPlace = matches.filter(m => m.stage === 'thirdPlace')
  const final = matches.filter(m => m.stage === 'final')

  return (
    <section className="bracket-section">
      <h2>Chaveamento</h2>
      <div className="bracket">
        <div className="bracket-col">
          <h4>1ª Fase</h4>
          {round32.map(m => <MatchBracket key={m.id} match={m} />)}
        </div>
        <div className="bracket-col">
          <h4>Oitavas</h4>
          {round16.map(m => <MatchBracket key={m.id} match={m} />)}
        </div>
        <div className="bracket-col">
          <h4>Quartas</h4>
          {quarters.map(m => <MatchBracket key={m.id} match={m} />)}
        </div>
        <div className="bracket-col">
          <h4>Semis</h4>
          {semis.map(m => <MatchBracket key={m.id} match={m} />)}
        </div>
        <div className="bracket-col bracket-col-final">
          <div className="bracket-final-group">
            <h4>Final</h4>
            {final.map(m => <MatchBracket key={m.id} match={m} />)}
            <h4>3º Lugar</h4>
            {thirdPlace.map(m => <MatchBracket key={m.id} match={m} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
