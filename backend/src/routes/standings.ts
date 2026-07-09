import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

router.get('/', async (_req, res) => {
  try {
    const allStandings = []

    for (const group of GROUPS) {
      const teams = await query<{ id: string; name: string; flag: string }>(
        'SELECT id, name, flag FROM teams WHERE "group" = $1 ORDER BY id',
        [group]
      )

      const matches = await query<{ home_team: string; away_team: string; home_score: number; away_score: number }>(
        `SELECT home_team, away_team, home_score, away_score
         FROM group_matches WHERE "group" = $1 AND played = TRUE`,
        [group]
      )

      const stats: Record<string, { pts: number; gp: number; w: number; d: number; l: number; gf: number; ga: number }> = {}

      for (const t of teams) {
        stats[t.id] = { pts: 0, gp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 }
      }

      for (const m of matches) {
        if (!stats[m.home_team] || !stats[m.away_team]) continue
        const h = stats[m.home_team]
        const a = stats[m.away_team]

        h.gp++; a.gp++
        h.gf += m.home_score; h.ga += m.away_score
        a.gf += m.away_score; a.ga += m.home_score

        if (m.home_score > m.away_score) { h.w++; h.pts += 3; a.l++ }
        else if (m.home_score < m.away_score) { a.w++; a.pts += 3; h.l++ }
        else { h.d++; a.d++; h.pts += 1; a.pts += 1 }
      }

      const standings = teams.map(t => ({
        team: t.id,
        name: t.name,
        flag: t.flag,
        group,
        ...stats[t.id],
        gd: stats[t.id].gf - stats[t.id].ga,
      })).sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts
        if (b.gd !== a.gd) return b.gd - a.gd
        if (b.gf !== a.gf) return b.gf - a.gf
        return a.team.localeCompare(b.team)
      })

      allStandings.push(...standings)
    }

    res.json(allStandings)
  } catch (err) {
    console.error('Error calculating standings:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
