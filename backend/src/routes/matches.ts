import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

router.get('/groups', async (_req, res) => {
  try {
    const matches = await query(
      `SELECT id, home_team, away_team, home_score, away_score, "group", date, stadium, played
       FROM group_matches ORDER BY id`
    )
    res.json(matches)
  } catch (err) {
    console.error('Error fetching group matches:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/groups/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { homeScore, awayScore } = req.body
    const played = homeScore !== null && awayScore !== null

    const result = await query(
      `UPDATE group_matches SET home_score = $1, away_score = $2, played = $3
       WHERE id = $4 RETURNING id, home_team, away_team, home_score, away_score, "group", date, stadium, played`,
      [homeScore, awayScore, played, id]
    )

    if (result.length === 0) {
      res.status(404).json({ error: 'Match not found' })
      return
    }

    res.json(result[0])
  } catch (err) {
    console.error('Error updating group match:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.get('/knockout', async (_req, res) => {
  try {
    const matches = await query(
      `SELECT id, stage, home_team, away_team, home_score, away_score, winner,
              date, stadium, played, round, bracket, "position"
       FROM knockout_matches ORDER BY id`
    )
    res.json(matches)
  } catch (err) {
    console.error('Error fetching knockout matches:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/knockout/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { homeScore, awayScore, winner } = req.body
    const played = homeScore !== null && awayScore !== null

    const result = await query(
      `UPDATE knockout_matches SET home_score = $1, away_score = $2, played = $3, winner = $4
       WHERE id = $5
       RETURNING id, stage, home_team, away_team, home_score, away_score, winner, date, stadium, played, round, bracket, "position"`,
      [homeScore, awayScore, played, winner, id]
    )

    if (result.length === 0) {
      res.status(404).json({ error: 'Match not found' })
      return
    }

    res.json(result[0])
  } catch (err) {
    console.error('Error updating knockout match:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/knockout/:id/advance', async (req, res) => {
  try {
    const { id } = req.params
    const { homeTeam, awayTeam } = req.body

    const result = await query(
      `UPDATE knockout_matches SET home_team = $1, away_team = $2
       WHERE id = $3
       RETURNING id, stage, home_team, away_team, home_score, away_score, winner, date, stadium, played, round, bracket, "position"`,
      [homeTeam, awayTeam, id]
    )

    if (result.length === 0) {
      res.status(404).json({ error: 'Match not found' })
      return
    }

    res.json(result[0])
  } catch (err) {
    console.error('Error advancing knockout match:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/knockout/:id/reset', async (req, res) => {
  try {
    const { id } = req.params

    const result = await query(
      `UPDATE knockout_matches SET home_score = NULL, away_score = NULL, played = FALSE, winner = NULL
       WHERE id = $1
       RETURNING id, stage, home_team, away_team, home_score, away_score, winner, date, stadium, played, round, bracket, "position"`,
      [id]
    )

    if (result.length === 0) {
      res.status(404).json({ error: 'Match not found' })
      return
    }

    res.json(result[0])
  } catch (err) {
    console.error('Error resetting knockout match:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
