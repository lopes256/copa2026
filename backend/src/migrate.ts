import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import pool from './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function migrate() {
  const migrationsDir = path.join(__dirname, 'migrations')
  const files = fs.readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql') && f !== 'run.sql')
    .sort()

  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8')
    try {
      await pool.query(sql)
      console.log(`Migration applied: ${file}`)
    } catch (err) {
      console.error(`Migration failed: ${file}`, err)
      throw err
    }
  }

  console.log('All migrations applied successfully')
  await pool.end()
}

migrate().catch(() => process.exit(1))
