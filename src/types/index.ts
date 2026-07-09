export interface Team {
  id: string
  name: string
  flag: string
  group: string
}

export interface Match {
  id: string
  homeTeam: string
  awayTeam: string
  homeScore: number | null
  awayScore: number | null
  group: string
  stage: Stage
  date: string
  stadium: string
  played: boolean
  round?: string
}

export type Stage = 'group' | 'round32' | 'round16' | 'quarter' | 'semi' | 'thirdPlace' | 'final'

export interface GroupStanding {
  team: string
  group: string
  pts: number
  gp: number
  w: number
  d: number
  l: number
  gf: number
  ga: number
  gd: number
}

export interface KnockoutMatch {
  id: string
  stage: Stage
  homeTeam: string | null
  awayTeam: string | null
  homeScore: number | null
  awayScore: number | null
  winner: string | null
  date: string
  stadium: string
  played: boolean
  round?: string
  bracket: 'upper' | 'lower'
  position: number
}
