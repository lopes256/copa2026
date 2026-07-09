import { useState, useEffect, useMemo, useCallback } from 'react'
import type { Match, KnockoutMatch } from './types'

import { calculateGroupStandings, advanceKnockoutTeams, advanceKnockoutRound } from './data/standings'
import {
  fetchGroupMatches, fetchKnockoutMatches, fetchStandings,
  updateGroupMatch, updateKnockoutMatch, resetKnockoutMatch
} from './api'
import { Header } from './components/Header'
import { GroupStage } from './components/GroupStage'
import { KnockoutStage } from './components/KnockoutStage'
import { Bracket } from './components/Bracket'
import './App.css'

interface AppState {
  groupMatches: Match[]
  knockoutMatches: KnockoutMatch[]
  activeTab: 'groups' | 'knockout' | 'bracket'
}

function getKnockoutTitle(stage: string): string {
  const titles: Record<string, string> = {
    round32: '1ª Fase Eliminatória (32 avos)',
    round16: 'Oitavas de Final',
    quarter: 'Quartas de Final',
    semi: 'Semifinais',
    thirdPlace: 'Disputa de 3º Lugar',
    final: 'Grande Final',
  }
  return titles[stage] || stage
}

const knockoutStages = ['round32', 'round16', 'quarter', 'semi', 'thirdPlace', 'final'] as const

function App() {
  const [state, setState] = useState<AppState>({
    groupMatches: [],
    knockoutMatches: [],
    activeTab: 'groups',
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dbStandings, setDbStandings] = useState<any[]>([])

  const loadData = useCallback(async () => {
    try {
      const [groupMatches, knockoutMatches, standings] = await Promise.all([
        fetchGroupMatches(),
        fetchKnockoutMatches(),
        fetchStandings(),
      ])
      setState(prev => ({ ...prev, groupMatches, knockoutMatches }))
      setDbStandings(standings)
      setError(null)
    } catch (err) {
      console.error('Failed to load data:', err)
      setError('Erro ao carregar dados do servidor')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const apiStandings = useMemo(() => {
    return dbStandings.map((s: any) => ({
      team: s.team,
      group: s.group,
      pts: s.pts,
      gp: s.gp,
      w: s.w,
      d: s.d,
      l: s.l,
      gf: s.gf,
      ga: s.ga,
      gd: s.gd,
    }))
  }, [dbStandings])

  const allGroupsComplete = useMemo(() => {
    const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
    return groups.every(g => {
      const gMatches = state.groupMatches.filter(m => m.stage === 'group' && m.group === g)
      return gMatches.length > 0 && gMatches.every(m => m.played)
    })
  }, [state.groupMatches])

  const computedKnockout = useMemo(() => {
    let matches = state.knockoutMatches
    if (allGroupsComplete) {
      matches = advanceKnockoutTeams(state.groupMatches, matches)
    }
    return advanceKnockoutRound(matches)
  }, [allGroupsComplete, state.groupMatches, state.knockoutMatches])

  const handleUpdateScore = useCallback(async (id: string, homeScore: number | null, awayScore: number | null) => {
    const groupMatch = state.groupMatches.find(m => m.id === id)
    if (groupMatch) {
      const bothSet = homeScore !== null && awayScore !== null
      setState(prev => ({
        ...prev,
        groupMatches: prev.groupMatches.map(m =>
          m.id === id ? { ...m, homeScore, awayScore, played: bothSet } : m
        ),
      }))
      try {
        await updateGroupMatch(id, homeScore, awayScore)
        const standings = await fetchStandings()
        setDbStandings(standings)
      } catch (err) {
        console.error('Failed to update score:', err)
        loadData()
      }
      return
    }

    const knockMatch = state.knockoutMatches.find(m => m.id === id)
    if (knockMatch) {
      if (homeScore === null || awayScore === null) {
        setState(prev => ({
          ...prev,
          knockoutMatches: prev.knockoutMatches.map(m =>
            m.id === id ? { ...m, homeScore, awayScore } : m
          ),
        }))
        return
      }
      if (homeScore === awayScore) return
      const winner = homeScore > awayScore ? knockMatch.homeTeam : knockMatch.awayTeam
      setState(prev => ({
        ...prev,
        knockoutMatches: prev.knockoutMatches.map(m =>
          m.id === id ? { ...m, homeScore, awayScore, played: true, winner } : m
        ),
      }))
      try {
        await updateKnockoutMatch(id, homeScore, awayScore, winner)
      } catch (err) {
        console.error('Failed to update knockout:', err)
        loadData()
      }
    }
  }, [state.groupMatches, state.knockoutMatches, loadData])

  const handleResetScore = useCallback(async (id: string) => {
    const groupMatch = state.groupMatches.find(m => m.id === id)
    if (groupMatch) {
      setState(prev => ({
        ...prev,
        groupMatches: prev.groupMatches.map(m =>
          m.id === id ? { ...m, homeScore: null, awayScore: null, played: false } : m
        ),
      }))
      try {
        await updateGroupMatch(id, null, null)
        const standings = await fetchStandings()
        setDbStandings(standings)
      } catch (err) {
        console.error('Failed to reset score:', err)
        loadData()
      }
      return
    }

    setState(prev => {
      const stages = ['round32', 'round16', 'quarter', 'semi', 'thirdPlace', 'final']
      const matchStage = prev.knockoutMatches.find(m => m.id === id)?.stage
      const stageIdx = matchStage ? stages.indexOf(matchStage) : -1
      return {
        ...prev,
        knockoutMatches: prev.knockoutMatches.map(m => {
          const mStageIdx = stages.indexOf(m.stage)
          if (m.id === id) {
            return { ...m, homeScore: null, awayScore: null, played: false, winner: null }
          }
          if (mStageIdx > stageIdx) {
            return { ...m, homeScore: null, awayScore: null, played: false, winner: null, homeTeam: null, awayTeam: null }
          }
          return m
        }),
      }
    })
    try {
      await resetKnockoutMatch(id)
    } catch (err) {
      console.error('Failed to reset knockut:', err)
      loadData()
    }
  }, [state.groupMatches, loadData])

  if (loading) {
    return (
      <div className="app">
        <Header />
        <main className="main" style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Carregando dados do servidor...</p>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <Header />
        <main className="main" style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: '#e74c3c' }}>{error}</p>
          <button onClick={loadData} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
            Tentar novamente
          </button>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />
      
      <nav className="tabs">
        <button
          className={`tab ${state.activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setState(prev => ({ ...prev, activeTab: 'groups' }))}
        >
          Fase de Grupos
        </button>
        <button
          className={`tab ${state.activeTab === 'knockout' ? 'active' : ''}`}
          onClick={() => setState(prev => ({ ...prev, activeTab: 'knockout' }))}
        >
          Fase Eliminatória
        </button>
        <button
          className={`tab ${state.activeTab === 'bracket' ? 'active' : ''}`}
          onClick={() => setState(prev => ({ ...prev, activeTab: 'bracket' }))}
        >
          Chaveamento
        </button>
      </nav>

      <main className="main">
        {state.activeTab === 'groups' && (
          <GroupStage
            matches={state.groupMatches}
            standings={apiStandings.length > 0 ? apiStandings : calculateGroupStandings(state.groupMatches)}
            onUpdateScore={handleUpdateScore}
            onResetScore={handleResetScore}
          />
        )}

        {state.activeTab === 'knockout' && (
          <div className="knockout-container">
            {!allGroupsComplete ? (
              <div className="alert">
                Complete todos os jogos da fase de grupos para liberar a fase eliminatória.
              </div>
            ) : (
              knockoutStages.map(stage => (
                <KnockoutStage
                  key={stage}
                  matches={computedKnockout}
                  stage={stage}
                  title={getKnockoutTitle(stage)}
                  onUpdateScore={handleUpdateScore}
                  onResetScore={handleResetScore}
                />
              ))
            )}
          </div>
        )}

        {state.activeTab === 'bracket' && (
          <Bracket matches={computedKnockout} />
        )}
      </main>

      <footer className="footer">
        <p>Copa do Mundo 2026 &mdash; Aplicação de Gerenciamento</p>
      </footer>
    </div>
  )
}

export default App
