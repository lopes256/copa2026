import pool from './db.js'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

const teams = [
  { id: 'MEX', name: 'México', flag: '🇲🇽', group: 'A' },
  { id: 'KOR', name: 'Coreia do Sul', flag: '🇰🇷', group: 'A' },
  { id: 'RSA', name: 'África do Sul', flag: '🇿🇦', group: 'A' },
  { id: 'CZE', name: 'República Tcheca', flag: '🇨🇿', group: 'A' },
  { id: 'CAN', name: 'Canadá', flag: '🇨🇦', group: 'B' },
  { id: 'SUI', name: 'Suíça', flag: '🇨🇭', group: 'B' },
  { id: 'QAT', name: 'Catar', flag: '🇶🇦', group: 'B' },
  { id: 'BIH', name: 'Bósnia e Herzegovina', flag: '🇧🇦', group: 'B' },
  { id: 'BRA', name: 'Brasil', flag: '🇧🇷', group: 'C' },
  { id: 'MAR', name: 'Marrocos', flag: '🇲🇦', group: 'C' },
  { id: 'SCO', name: 'Escócia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', group: 'C' },
  { id: 'HAI', name: 'Haiti', flag: '🇭🇹', group: 'C' },
  { id: 'USA', name: 'Estados Unidos', flag: '🇺🇸', group: 'D' },
  { id: 'PAR', name: 'Paraguai', flag: '🇵🇾', group: 'D' },
  { id: 'AUS', name: 'Austrália', flag: '🇦🇺', group: 'D' },
  { id: 'TUR', name: 'Turquia', flag: '🇹🇷', group: 'D' },
  { id: 'GER', name: 'Alemanha', flag: '🇩🇪', group: 'E' },
  { id: 'ECU', name: 'Equador', flag: '🇪🇨', group: 'E' },
  { id: 'CIV', name: 'Costa do Marfim', flag: '🇨🇮', group: 'E' },
  { id: 'CUW', name: 'Curaçao', flag: '🇨🇼', group: 'E' },
  { id: 'NED', name: 'Holanda', flag: '🇳🇱', group: 'F' },
  { id: 'JPN', name: 'Japão', flag: '🇯🇵', group: 'F' },
  { id: 'TUN', name: 'Tunísia', flag: '🇹🇳', group: 'F' },
  { id: 'SWE', name: 'Suécia', flag: '🇸🇪', group: 'F' },
  { id: 'BEL', name: 'Bélgica', flag: '🇧🇪', group: 'G' },
  { id: 'IRN', name: 'Irã', flag: '🇮🇷', group: 'G' },
  { id: 'EGY', name: 'Egito', flag: '🇪🇬', group: 'G' },
  { id: 'NZL', name: 'Nova Zelândia', flag: '🇳🇿', group: 'G' },
  { id: 'ESP', name: 'Espanha', flag: '🇪🇸', group: 'H' },
  { id: 'URU', name: 'Uruguai', flag: '🇺🇾', group: 'H' },
  { id: 'KSA', name: 'Arábia Saudita', flag: '🇸🇦', group: 'H' },
  { id: 'CPV', name: 'Cabo Verde', flag: '🇨🇻', group: 'H' },
  { id: 'FRA', name: 'França', flag: '🇫🇷', group: 'I' },
  { id: 'SEN', name: 'Senegal', flag: '🇸🇳', group: 'I' },
  { id: 'NOR', name: 'Noruega', flag: '🇳🇴', group: 'I' },
  { id: 'IRQ', name: 'Iraque', flag: '🇮🇶', group: 'I' },
  { id: 'ARG', name: 'Argentina', flag: '🇦🇷', group: 'J' },
  { id: 'AUT', name: 'Áustria', flag: '🇦🇹', group: 'J' },
  { id: 'ALG', name: 'Argélia', flag: '🇩🇿', group: 'J' },
  { id: 'JOR', name: 'Jordânia', flag: '🇯🇴', group: 'J' },
  { id: 'POR', name: 'Portugal', flag: '🇵🇹', group: 'K' },
  { id: 'COL', name: 'Colômbia', flag: '🇨🇴', group: 'K' },
  { id: 'UZB', name: 'Uzbequistão', flag: '🇺🇿', group: 'K' },
  { id: 'COD', name: 'Congo DR', flag: '🇨🇩', group: 'K' },
  { id: 'ENG', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'L' },
  { id: 'CRO', name: 'Croácia', flag: '🇭🇷', group: 'L' },
  { id: 'PAN', name: 'Panamá', flag: '🇵🇦', group: 'L' },
  { id: 'GHA', name: 'Gana', flag: '🇬🇭', group: 'L' },
]

const groupMatches = [
  { id: 'G01', home_team: 'MEX', away_team: 'RSA', group: 'A', date: '11/06', stadium: 'Mexico City Stadium' },
  { id: 'G02', home_team: 'KOR', away_team: 'CZE', group: 'A', date: '12/06', stadium: 'Estadio Guadalajara' },
  { id: 'G03', home_team: 'CAN', away_team: 'BIH', group: 'B', date: '12/06', stadium: 'Toronto Stadium' },
  { id: 'G04', home_team: 'USA', away_team: 'PAR', group: 'D', date: '12/06', stadium: 'Los Angeles Stadium' },
  { id: 'G05', home_team: 'QAT', away_team: 'SUI', group: 'B', date: '13/06', stadium: 'San Francisco Bay Area Stadium' },
  { id: 'G06', home_team: 'BRA', away_team: 'MAR', group: 'C', date: '13/06', stadium: 'New York New Jersey Stadium' },
  { id: 'G07', home_team: 'HAI', away_team: 'SCO', group: 'C', date: '13/06', stadium: 'Boston Stadium' },
  { id: 'G08', home_team: 'AUS', away_team: 'TUR', group: 'D', date: '13/06', stadium: 'BC Place Vancouver' },
  { id: 'G09', home_team: 'GER', away_team: 'CUW', group: 'E', date: '14/06', stadium: 'Houston Stadium' },
  { id: 'G10', home_team: 'NED', away_team: 'JPN', group: 'F', date: '14/06', stadium: 'Dallas Stadium' },
  { id: 'G11', home_team: 'CIV', away_team: 'ECU', group: 'E', date: '14/06', stadium: 'Philadelphia Stadium' },
  { id: 'G12', home_team: 'SWE', away_team: 'TUN', group: 'F', date: '14/06', stadium: 'Estadio Monterrey' },
  { id: 'G13', home_team: 'ESP', away_team: 'CPV', group: 'H', date: '15/06', stadium: 'Atlanta Stadium' },
  { id: 'G14', home_team: 'BEL', away_team: 'EGY', group: 'G', date: '15/06', stadium: 'Seattle Stadium' },
  { id: 'G15', home_team: 'KSA', away_team: 'URU', group: 'H', date: '15/06', stadium: 'Miami Stadium' },
  { id: 'G16', home_team: 'IRN', away_team: 'NZL', group: 'G', date: '15/06', stadium: 'Los Angeles Stadium' },
  { id: 'G17', home_team: 'FRA', away_team: 'SEN', group: 'I', date: '16/06', stadium: 'New York New Jersey Stadium' },
  { id: 'G18', home_team: 'IRQ', away_team: 'NOR', group: 'I', date: '16/06', stadium: 'Boston Stadium' },
  { id: 'G19', home_team: 'ARG', away_team: 'ALG', group: 'J', date: '16/06', stadium: 'Kansas City Stadium' },
  { id: 'G20', home_team: 'AUT', away_team: 'JOR', group: 'J', date: '16/06', stadium: 'San Francisco Bay Area Stadium' },
  { id: 'G21', home_team: 'POR', away_team: 'COD', group: 'K', date: '17/06', stadium: 'Houston Stadium' },
  { id: 'G22', home_team: 'ENG', away_team: 'CRO', group: 'L', date: '17/06', stadium: 'Dallas Stadium' },
  { id: 'G23', home_team: 'GHA', away_team: 'PAN', group: 'L', date: '17/06', stadium: 'Toronto Stadium' },
  { id: 'G24', home_team: 'UZB', away_team: 'COL', group: 'K', date: '17/06', stadium: 'Mexico City Stadium' },
  { id: 'G25', home_team: 'CZE', away_team: 'RSA', group: 'A', date: '18/06', stadium: 'Atlanta Stadium' },
  { id: 'G26', home_team: 'SUI', away_team: 'BIH', group: 'B', date: '18/06', stadium: 'Los Angeles Stadium' },
  { id: 'G27', home_team: 'CAN', away_team: 'QAT', group: 'B', date: '18/06', stadium: 'BC Place Vancouver' },
  { id: 'G28', home_team: 'MEX', away_team: 'KOR', group: 'A', date: '18/06', stadium: 'Estadio Guadalajara' },
  { id: 'G29', home_team: 'USA', away_team: 'AUS', group: 'D', date: '19/06', stadium: 'Seattle Stadium' },
  { id: 'G30', home_team: 'SCO', away_team: 'MAR', group: 'C', date: '19/06', stadium: 'Boston Stadium' },
  { id: 'G31', home_team: 'BRA', away_team: 'HAI', group: 'C', date: '19/06', stadium: 'Philadelphia Stadium' },
  { id: 'G32', home_team: 'TUR', away_team: 'PAR', group: 'D', date: '19/06', stadium: 'San Francisco Bay Area Stadium' },
  { id: 'G33', home_team: 'NED', away_team: 'SWE', group: 'F', date: '20/06', stadium: 'Houston Stadium' },
  { id: 'G34', home_team: 'GER', away_team: 'CIV', group: 'E', date: '20/06', stadium: 'Toronto Stadium' },
  { id: 'G35', home_team: 'ECU', away_team: 'CUW', group: 'E', date: '20/06', stadium: 'Kansas City Stadium' },
  { id: 'G36', home_team: 'TUN', away_team: 'JPN', group: 'F', date: '20/06', stadium: 'Estadio Monterrey' },
  { id: 'G37', home_team: 'ESP', away_team: 'KSA', group: 'H', date: '21/06', stadium: 'Atlanta Stadium' },
  { id: 'G38', home_team: 'BEL', away_team: 'IRN', group: 'G', date: '21/06', stadium: 'Los Angeles Stadium' },
  { id: 'G39', home_team: 'URU', away_team: 'CPV', group: 'H', date: '21/06', stadium: 'Miami Stadium' },
  { id: 'G40', home_team: 'NZL', away_team: 'EGY', group: 'G', date: '21/06', stadium: 'BC Place Vancouver' },
  { id: 'G41', home_team: 'ARG', away_team: 'AUT', group: 'J', date: '22/06', stadium: 'Dallas Stadium' },
  { id: 'G42', home_team: 'FRA', away_team: 'IRQ', group: 'I', date: '22/06', stadium: 'Philadelphia Stadium' },
  { id: 'G43', home_team: 'NOR', away_team: 'SEN', group: 'I', date: '22/06', stadium: 'New York New Jersey Stadium' },
  { id: 'G44', home_team: 'JOR', away_team: 'ALG', group: 'J', date: '22/06', stadium: 'San Francisco Bay Area Stadium' },
  { id: 'G45', home_team: 'POR', away_team: 'UZB', group: 'K', date: '23/06', stadium: 'Houston Stadium' },
  { id: 'G46', home_team: 'ENG', away_team: 'GHA', group: 'L', date: '23/06', stadium: 'Boston Stadium' },
  { id: 'G47', home_team: 'PAN', away_team: 'CRO', group: 'L', date: '23/06', stadium: 'Toronto Stadium' },
  { id: 'G48', home_team: 'COL', away_team: 'COD', group: 'K', date: '23/06', stadium: 'Estadio Guadalajara' },
  { id: 'G49', home_team: 'SUI', away_team: 'CAN', group: 'B', date: '24/06', stadium: 'BC Place Vancouver' },
  { id: 'G50', home_team: 'BIH', away_team: 'QAT', group: 'B', date: '24/06', stadium: 'Seattle Stadium' },
  { id: 'G51', home_team: 'BRA', away_team: 'SCO', group: 'C', date: '24/06', stadium: 'Miami Stadium' },
  { id: 'G52', home_team: 'MAR', away_team: 'HAI', group: 'C', date: '24/06', stadium: 'Atlanta Stadium' },
  { id: 'G53', home_team: 'CZE', away_team: 'MEX', group: 'A', date: '24/06', stadium: 'Mexico City Stadium' },
  { id: 'G54', home_team: 'RSA', away_team: 'KOR', group: 'A', date: '24/06', stadium: 'Estadio Monterrey' },
  { id: 'G55', home_team: 'ECU', away_team: 'GER', group: 'E', date: '25/06', stadium: 'New York New Jersey Stadium' },
  { id: 'G56', home_team: 'CUW', away_team: 'CIV', group: 'E', date: '25/06', stadium: 'Philadelphia Stadium' },
  { id: 'G57', home_team: 'TUN', away_team: 'NED', group: 'F', date: '25/06', stadium: 'Kansas City Stadium' },
  { id: 'G58', home_team: 'JPN', away_team: 'SWE', group: 'F', date: '25/06', stadium: 'Dallas Stadium' },
  { id: 'G59', home_team: 'USA', away_team: 'TUR', group: 'D', date: '25/06', stadium: 'Los Angeles Stadium' },
  { id: 'G60', home_team: 'PAR', away_team: 'AUS', group: 'D', date: '25/06', stadium: 'San Francisco Bay Area Stadium' },
  { id: 'G61', home_team: 'NOR', away_team: 'FRA', group: 'I', date: '26/06', stadium: 'Boston Stadium' },
  { id: 'G62', home_team: 'SEN', away_team: 'IRQ', group: 'I', date: '26/06', stadium: 'Toronto Stadium' },
  { id: 'G63', home_team: 'URU', away_team: 'ESP', group: 'H', date: '26/06', stadium: 'Estadio Guadalajara' },
  { id: 'G64', home_team: 'CPV', away_team: 'KSA', group: 'H', date: '26/06', stadium: 'Houston Stadium' },
  { id: 'G65', home_team: 'NZL', away_team: 'BEL', group: 'G', date: '26/06', stadium: 'BC Place Vancouver' },
  { id: 'G66', home_team: 'EGY', away_team: 'IRN', group: 'G', date: '26/06', stadium: 'Seattle Stadium' },
  { id: 'G67', home_team: 'PAN', away_team: 'ENG', group: 'L', date: '27/06', stadium: 'New York New Jersey Stadium' },
  { id: 'G68', home_team: 'CRO', away_team: 'GHA', group: 'L', date: '27/06', stadium: 'Philadelphia Stadium' },
  { id: 'G69', home_team: 'COL', away_team: 'POR', group: 'K', date: '27/06', stadium: 'Miami Stadium' },
  { id: 'G70', home_team: 'COD', away_team: 'UZB', group: 'K', date: '27/06', stadium: 'Atlanta Stadium' },
  { id: 'G71', home_team: 'ARG', away_team: 'JOR', group: 'J', date: '27/06', stadium: 'Dallas Stadium' },
  { id: 'G72', home_team: 'ALG', away_team: 'AUT', group: 'J', date: '27/06', stadium: 'Kansas City Stadium' },
]

const knockStadiums = [
  'Los Angeles Stadium', 'Boston Stadium', 'New York New Jersey Stadium',
  'Dallas Stadium', 'Mexico City Stadium', 'Houston Stadium',
  'Philadelphia Stadium', 'Seattle Stadium', 'BC Place Vancouver',
  'Kansas City Stadium', 'Atlanta Stadium', 'Miami Stadium',
  'Estadio Guadalajara', 'Estadio Monterrey', 'San Francisco Bay Area Stadium',
  'Toronto Stadium',
]

interface KnockoutSeed {
  stage: string
  count: number
  prefix: string
  dates: string[]
}

function generateKnockoutRows() {
  const stageConfig: KnockoutSeed[] = [
    { stage: 'round32', count: 16, prefix: '32', dates: ['28/06', '29/06', '30/06', '01/07', '02/07', '03/07'] },
    { stage: 'round16', count: 8, prefix: 'OF', dates: ['04/07', '05/07', '06/07', '07/07'] },
    { stage: 'quarter', count: 4, prefix: 'QF', dates: ['09/07', '10/07', '11/07'] },
    { stage: 'semi', count: 2, prefix: 'SF', dates: ['14/07', '15/07'] },
    { stage: 'thirdPlace', count: 1, prefix: '3P', dates: ['18/07'] },
    { stage: 'final', count: 1, prefix: 'F', dates: ['19/07'] },
  ]

  const rows: any[] = []
  let matchCount = 0

  stageConfig.forEach(({ stage, count, prefix, dates }) => {
    for (let i = 0; i < count; i++) {
      matchCount++
      rows.push({
        id: `${prefix}${String(matchCount).padStart(2, '0')}`,
        stage,
        home_team: null,
        away_team: null,
        home_score: null,
        away_score: null,
        winner: null,
        date: dates[Math.min(Math.floor(i / (count / dates.length)), dates.length - 1)] || dates[0],
        stadium: knockStadiums[matchCount % knockStadiums.length],
        played: false,
        bracket: i % 2 === 0 ? 'upper' : 'lower',
        position: i,
      })
    }
  })

  return rows
}

async function seed() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    await client.query('DELETE FROM knockout_matches')
    await client.query('DELETE FROM group_matches')
    await client.query('DELETE FROM teams')

    for (const t of teams) {
      await client.query(
        'INSERT INTO teams (id, name, flag, "group") VALUES ($1, $2, $3, $4)',
        [t.id, t.name, t.flag, t.group]
      )
    }
    console.log(`Seeded ${teams.length} teams`)

    for (const m of groupMatches) {
      await client.query(
        `INSERT INTO group_matches (id, home_team, away_team, home_score, away_score, "group", date, stadium, played)
         VALUES ($1, $2, $3, NULL, NULL, $4, $5, $6, FALSE)`,
        [m.id, m.home_team, m.away_team, m.group, m.date, m.stadium]
      )
    }
    console.log(`Seeded ${groupMatches.length} group matches`)

    const knockRows = generateKnockoutRows()
    for (const m of knockRows) {
      await client.query(
        `INSERT INTO knockout_matches (id, stage, home_team, away_team, home_score, away_score, winner, date, stadium, played, round, bracket, "position")
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        [m.id, m.stage, m.home_team, m.away_team, m.home_score, m.away_score, m.winner, m.date, m.stadium, m.played, null, m.bracket, m.position]
      )
    }
    console.log(`Seeded ${knockRows.length} knockout matches`)

    await client.query('COMMIT')
    console.log('Seed completed successfully')
  } catch (err) {
    await client.query('ROLLBACK')
    console.error('Seed failed:', err)
    throw err
  } finally {
    client.release()
    await pool.end()
  }
}

seed().catch(() => process.exit(1))
