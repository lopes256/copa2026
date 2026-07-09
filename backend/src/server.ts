import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import cors from 'cors'
import teamsRouter from './routes/teams.js'
import matchesRouter from './routes/matches.js'
import standingsRouter from './routes/standings.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = parseInt(process.env.PORT || '3001')
const isProduction = process.env.NODE_ENV === 'production'

app.use(cors())
app.use(express.json())

app.use('/api/teams', teamsRouter)
app.use('/api/matches', matchesRouter)
app.use('/api/standings', standingsRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

if (isProduction) {
  const distPath = path.resolve(__dirname, '../../dist')
  app.use(express.static(distPath))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} [${isProduction ? 'production' : 'development'}]`)
})
