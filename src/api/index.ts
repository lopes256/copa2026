import type { Team, Match, KnockoutMatch, GroupStanding } from '../types'

const BASE_URL = '/api'

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function fetchTeams(): Promise<Team[]> {
  const data = await fetchJson<any[]>('/teams')
  return data.map((t: any) => ({
    id: t.id,
    name: t.name,
    flag: t.flag,
    group: t.group,
  }))
}

export async function fetchGroupMatches(): Promise<Match[]> {
  const data = await fetchJson<any[]>('/matches/groups')
  return data.map((m: any) => ({
    id: m.id,
    homeTeam: m.home_team,
    awayTeam: m.away_team,
    homeScore: m.home_score,
    awayScore: m.away_score,
    group: m.group,
    stage: 'group' as const,
    date: m.date,
    stadium: m.stadium,
    played: m.played,
  }))
}

export async function updateGroupMatch(id: string, homeScore: number | null, awayScore: number | null): Promise<void> {
  await fetchJson(`/matches/groups/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ homeScore, awayScore }),
  })
}

export async function fetchKnockoutMatches(): Promise<KnockoutMatch[]> {
  const data = await fetchJson<any[]>('/matches/knockout')
  return data.map((m: any) => ({
    id: m.id,
    stage: m.stage,
    homeTeam: m.home_team,
    awayTeam: m.away_team,
    homeScore: m.home_score,
    awayScore: m.away_score,
    winner: m.winner,
    date: m.date,
    stadium: m.stadium,
    played: m.played,
    round: m.round,
    bracket: m.bracket,
    position: m.position,
  }))
}

export async function updateKnockoutMatch(id: string, homeScore: number | null, awayScore: number | null, winner: string | null): Promise<void> {
  await fetchJson(`/matches/knockout/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ homeScore, awayScore, winner }),
  })
}

export async function advanceKnockoutMatch(id: string, homeTeam: string, awayTeam: string): Promise<void> {
  await fetchJson(`/matches/knockout/${id}/advance`, {
    method: 'PUT',
    body: JSON.stringify({ homeTeam, awayTeam }),
  })
}

export async function resetKnockoutMatch(id: string): Promise<void> {
  await fetchJson(`/matches/knockout/${id}/reset`, {
    method: 'PUT',
  })
}

export async function fetchStandings(): Promise<GroupStanding[]> {
  const data = await fetchJson<any[]>('/standings')
  return data.map((s: any) => ({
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
}
