import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const teams = await query('SELECT id, name, flag, "group" FROM teams ORDER BY "group", name')
    res.json(teams)
  } catch (err) {
    console.error('Error fetching teams:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
