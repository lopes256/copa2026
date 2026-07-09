import type { Match, GroupStanding, KnockoutMatch } from '../types'
import { teams } from './teams'

const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

export function calculateGroupStandings(matches: Match[]): GroupStanding[] {
  const standings: Record<string, GroupStanding> = {}

  teams.forEach(team => {
    standings[team.id] = {
      team: team.id,
      group: team.group,
      pts: 0, gp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0,
    }
  })

  matches.filter(m => m.played).forEach(match => {
    const home = standings[match.homeTeam]
    const away = standings[match.awayTeam]
    if (!home || !away || match.homeScore === null || match.awayScore === null) return

    home.gp++
    away.gp++
    home.gf += match.homeScore
    home.ga += match.awayScore
    away.gf += match.awayScore
    away.ga += match.homeScore
    home.gd = home.gf - home.ga
    away.gd = away.gf - away.ga

    if (match.homeScore > match.awayScore) {
      home.w++
      home.pts += 3
      away.l++
    } else if (match.homeScore < match.awayScore) {
      away.w++
      away.pts += 3
      home.l++
    } else {
      home.d++
      away.d++
      home.pts += 1
      away.pts += 1
    }
  })

  return Object.values(standings).sort((a, b) => {
    if (a.group !== b.group) return a.group.localeCompare(b.group)
    if (b.pts !== a.pts) return b.pts - a.pts
    if (b.gd !== a.gd) return b.gd - a.gd
    if (b.gf !== a.gf) return b.gf - a.gf
    return a.team.localeCompare(b.team)
  })
}

function getThirdPlaceStandings(standings: GroupStanding[]): GroupStanding[] {
  const thirdPlaced: GroupStanding[] = []
  groups.forEach(group => {
    const groupTeams = standings.filter(s => s.group === group)
    const sorted = [...groupTeams].sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts
      if (b.gd !== a.gd) return b.gd - a.gd
      if (b.gf !== a.gf) return b.gf - a.gf
      return a.team.localeCompare(b.team)
    })
    if (sorted.length >= 3) {
      thirdPlaced.push(sorted[2])
    }
  })
  return thirdPlaced.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts
    if (b.gd !== a.gd) return b.gd - a.gd
    if (b.gf !== a.gf) return b.gf - a.gf
    return a.team.localeCompare(b.team)
  })
}

export function getGroupQualifiers(standings: GroupStanding[]): string[][] {
  const qualifiers: string[][] = []

  groups.forEach(group => {
    const groupTeams = standings.filter(s => s.group === group)
    const sorted = [...groupTeams].sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts
      if (b.gd !== a.gd) return b.gd - a.gd
      if (b.gf !== a.gf) return b.gf - a.gf
      return a.team.localeCompare(b.team)
    })
    if (sorted.length >= 2) {
      qualifiers.push([sorted[0].team, sorted[1].team])
    }
  })

  return qualifiers
}

function getKnockoutSeedOrder(qualifiers: string[][], thirdPlace: GroupStanding[]): string[] {
  const seeded: string[] = []
  qualifiers.forEach(([first, second]) => {
    seeded.push(first)
    seeded.push(second)
  })
  thirdPlace.slice(0, 8).forEach(tp => seeded.push(tp.team))
  return seeded
}

export function advanceKnockoutTeams(
  groupMatches: Match[],
  knockoutMatches: KnockoutMatch[]
): KnockoutMatch[] {
  const standings = calculateGroupStandings(groupMatches)
  const allGroupsComplete = groups.every(g => {
    const gMatches = groupMatches.filter(m => m.stage === 'group' && m.group === g)
    return gMatches.length > 0 && gMatches.every(m => m.played)
  })

  if (!allGroupsComplete) return knockoutMatches

  const qualifiers = getGroupQualifiers(standings)
  const thirdPlace = getThirdPlaceStandings(standings)
  const seeds = getKnockoutSeedOrder(qualifiers, thirdPlace)

  if (seeds.length < 32) return knockoutMatches

  const updates = [...knockoutMatches]
  const round32Pairs = [
    [0, 31], [15, 16], [7, 24], [8, 23],
    [3, 28], [12, 19], [4, 27], [11, 20],
    [1, 30], [14, 17], [6, 25], [9, 22],
    [2, 29], [13, 18], [5, 26], [10, 21],
  ]

  round32Pairs.forEach(([h, a], i) => {
    if (updates[i]) {
      updates[i] = { ...updates[i], homeTeam: seeds[h], awayTeam: seeds[a] }
    }
  })

  return updates
}

export function advanceKnockoutRound(matches: KnockoutMatch[]): KnockoutMatch[] {
  const updates = [...matches]
  const byStage: Record<string, KnockoutMatch[]> = {}
  matches.forEach(m => {
    if (!byStage[m.stage]) byStage[m.stage] = []
    byStage[m.stage].push(m)
  })

  const stageOrder = ['round32', 'round16', 'quarter', 'semi', 'thirdPlace', 'final']

  for (let si = 0; si < stageOrder.length - 1; si++) {
    const currentStage = stageOrder[si]
    const nextStage = stageOrder[si + 1]
    const currentMatches = byStage[currentStage] || []
    const nextMatches = byStage[nextStage] || []

    if (currentMatches.length === 0 || nextMatches.length === 0) continue
    if (currentMatches.some(m => m.played === false)) break

    const winners = currentMatches.map(m => m.winner).filter(Boolean) as string[]

    if (nextStage === 'thirdPlace') {
      const losers = currentMatches.map(m => {
        return m.winner === m.homeTeam ? m.awayTeam : m.homeTeam
      }).filter(Boolean) as string[]

      nextMatches.forEach((nm, i) => {
        const idx = updates.findIndex(u => u.id === nm.id)
        if (idx >= 0 && losers[i * 2] && losers[i * 2 + 1]) {
          updates[idx] = { ...updates[idx], homeTeam: losers[i * 2], awayTeam: losers[i * 2 + 1] }
        }
      })
    } else {
      nextMatches.forEach((nm, i) => {
        const idx = updates.findIndex(u => u.id === nm.id)
        if (idx >= 0 && winners[i * 2] && winners[i * 2 + 1]) {
          updates[idx] = { ...updates[idx], homeTeam: winners[i * 2], awayTeam: winners[i * 2 + 1] }
        }
      })
    }
  }

  return updates
}
