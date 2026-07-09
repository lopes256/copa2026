import type { Match, KnockoutMatch } from '../types'

export function generateGroupMatches(): Match[] {
  const groupMatchData: Omit<Match, 'homeScore' | 'awayScore' | 'played'>[] = [
    // Matchday 1 - June 11-17
    { id: 'G01', homeTeam: 'MEX', awayTeam: 'RSA', group: 'A', stage: 'group', date: '11/06', stadium: 'Mexico City Stadium' },
    { id: 'G02', homeTeam: 'KOR', awayTeam: 'CZE', group: 'A', stage: 'group', date: '12/06', stadium: 'Estadio Guadalajara' },
    { id: 'G03', homeTeam: 'CAN', awayTeam: 'BIH', group: 'B', stage: 'group', date: '12/06', stadium: 'Toronto Stadium' },
    { id: 'G04', homeTeam: 'USA', awayTeam: 'PAR', group: 'D', stage: 'group', date: '12/06', stadium: 'Los Angeles Stadium' },
    { id: 'G05', homeTeam: 'QAT', awayTeam: 'SUI', group: 'B', stage: 'group', date: '13/06', stadium: 'San Francisco Bay Area Stadium' },
    { id: 'G06', homeTeam: 'BRA', awayTeam: 'MAR', group: 'C', stage: 'group', date: '13/06', stadium: 'New York New Jersey Stadium' },
    { id: 'G07', homeTeam: 'HAI', awayTeam: 'SCO', group: 'C', stage: 'group', date: '13/06', stadium: 'Boston Stadium' },
    { id: 'G08', homeTeam: 'AUS', awayTeam: 'TUR', group: 'D', stage: 'group', date: '13/06', stadium: 'BC Place Vancouver' },
    { id: 'G09', homeTeam: 'GER', awayTeam: 'CUW', group: 'E', stage: 'group', date: '14/06', stadium: 'Houston Stadium' },
    { id: 'G10', homeTeam: 'NED', awayTeam: 'JPN', group: 'F', stage: 'group', date: '14/06', stadium: 'Dallas Stadium' },
    { id: 'G11', homeTeam: 'CIV', awayTeam: 'ECU', group: 'E', stage: 'group', date: '14/06', stadium: 'Philadelphia Stadium' },
    { id: 'G12', homeTeam: 'SWE', awayTeam: 'TUN', group: 'F', stage: 'group', date: '14/06', stadium: 'Estadio Monterrey' },
    { id: 'G13', homeTeam: 'ESP', awayTeam: 'CPV', group: 'H', stage: 'group', date: '15/06', stadium: 'Atlanta Stadium' },
    { id: 'G14', homeTeam: 'BEL', awayTeam: 'EGY', group: 'G', stage: 'group', date: '15/06', stadium: 'Seattle Stadium' },
    { id: 'G15', homeTeam: 'KSA', awayTeam: 'URU', group: 'H', stage: 'group', date: '15/06', stadium: 'Miami Stadium' },
    { id: 'G16', homeTeam: 'IRN', awayTeam: 'NZL', group: 'G', stage: 'group', date: '15/06', stadium: 'Los Angeles Stadium' },
    { id: 'G17', homeTeam: 'FRA', awayTeam: 'SEN', group: 'I', stage: 'group', date: '16/06', stadium: 'New York New Jersey Stadium' },
    { id: 'G18', homeTeam: 'IRQ', awayTeam: 'NOR', group: 'I', stage: 'group', date: '16/06', stadium: 'Boston Stadium' },
    { id: 'G19', homeTeam: 'ARG', awayTeam: 'ALG', group: 'J', stage: 'group', date: '16/06', stadium: 'Kansas City Stadium' },
    { id: 'G20', homeTeam: 'AUT', awayTeam: 'JOR', group: 'J', stage: 'group', date: '16/06', stadium: 'San Francisco Bay Area Stadium' },
    { id: 'G21', homeTeam: 'POR', awayTeam: 'COD', group: 'K', stage: 'group', date: '17/06', stadium: 'Houston Stadium' },
    { id: 'G22', homeTeam: 'ENG', awayTeam: 'CRO', group: 'L', stage: 'group', date: '17/06', stadium: 'Dallas Stadium' },
    { id: 'G23', homeTeam: 'GHA', awayTeam: 'PAN', group: 'L', stage: 'group', date: '17/06', stadium: 'Toronto Stadium' },
    { id: 'G24', homeTeam: 'UZB', awayTeam: 'COL', group: 'K', stage: 'group', date: '17/06', stadium: 'Mexico City Stadium' },

    // Matchday 2 - June 18-23
    { id: 'G25', homeTeam: 'CZE', awayTeam: 'RSA', group: 'A', stage: 'group', date: '18/06', stadium: 'Atlanta Stadium' },
    { id: 'G26', homeTeam: 'SUI', awayTeam: 'BIH', group: 'B', stage: 'group', date: '18/06', stadium: 'Los Angeles Stadium' },
    { id: 'G27', homeTeam: 'CAN', awayTeam: 'QAT', group: 'B', stage: 'group', date: '18/06', stadium: 'BC Place Vancouver' },
    { id: 'G28', homeTeam: 'MEX', awayTeam: 'KOR', group: 'A', stage: 'group', date: '18/06', stadium: 'Estadio Guadalajara' },
    { id: 'G29', homeTeam: 'USA', awayTeam: 'AUS', group: 'D', stage: 'group', date: '19/06', stadium: 'Seattle Stadium' },
    { id: 'G30', homeTeam: 'SCO', awayTeam: 'MAR', group: 'C', stage: 'group', date: '19/06', stadium: 'Boston Stadium' },
    { id: 'G31', homeTeam: 'BRA', awayTeam: 'HAI', group: 'C', stage: 'group', date: '19/06', stadium: 'Philadelphia Stadium' },
    { id: 'G32', homeTeam: 'TUR', awayTeam: 'PAR', group: 'D', stage: 'group', date: '19/06', stadium: 'San Francisco Bay Area Stadium' },
    { id: 'G33', homeTeam: 'NED', awayTeam: 'SWE', group: 'F', stage: 'group', date: '20/06', stadium: 'Houston Stadium' },
    { id: 'G34', homeTeam: 'GER', awayTeam: 'CIV', group: 'E', stage: 'group', date: '20/06', stadium: 'Toronto Stadium' },
    { id: 'G35', homeTeam: 'ECU', awayTeam: 'CUW', group: 'E', stage: 'group', date: '20/06', stadium: 'Kansas City Stadium' },
    { id: 'G36', homeTeam: 'TUN', awayTeam: 'JPN', group: 'F', stage: 'group', date: '20/06', stadium: 'Estadio Monterrey' },
    { id: 'G37', homeTeam: 'ESP', awayTeam: 'KSA', group: 'H', stage: 'group', date: '21/06', stadium: 'Atlanta Stadium' },
    { id: 'G38', homeTeam: 'BEL', awayTeam: 'IRN', group: 'G', stage: 'group', date: '21/06', stadium: 'Los Angeles Stadium' },
    { id: 'G39', homeTeam: 'URU', awayTeam: 'CPV', group: 'H', stage: 'group', date: '21/06', stadium: 'Miami Stadium' },
    { id: 'G40', homeTeam: 'NZL', awayTeam: 'EGY', group: 'G', stage: 'group', date: '21/06', stadium: 'BC Place Vancouver' },
    { id: 'G41', homeTeam: 'ARG', awayTeam: 'AUT', group: 'J', stage: 'group', date: '22/06', stadium: 'Dallas Stadium' },
    { id: 'G42', homeTeam: 'FRA', awayTeam: 'IRQ', group: 'I', stage: 'group', date: '22/06', stadium: 'Philadelphia Stadium' },
    { id: 'G43', homeTeam: 'NOR', awayTeam: 'SEN', group: 'I', stage: 'group', date: '22/06', stadium: 'New York New Jersey Stadium' },
    { id: 'G44', homeTeam: 'JOR', awayTeam: 'ALG', group: 'J', stage: 'group', date: '22/06', stadium: 'San Francisco Bay Area Stadium' },
    { id: 'G45', homeTeam: 'POR', awayTeam: 'UZB', group: 'K', stage: 'group', date: '23/06', stadium: 'Houston Stadium' },
    { id: 'G46', homeTeam: 'ENG', awayTeam: 'GHA', group: 'L', stage: 'group', date: '23/06', stadium: 'Boston Stadium' },
    { id: 'G47', homeTeam: 'PAN', awayTeam: 'CRO', group: 'L', stage: 'group', date: '23/06', stadium: 'Toronto Stadium' },
    { id: 'G48', homeTeam: 'COL', awayTeam: 'COD', group: 'K', stage: 'group', date: '23/06', stadium: 'Estadio Guadalajara' },

    // Matchday 3 - June 24-27
    { id: 'G49', homeTeam: 'SUI', awayTeam: 'CAN', group: 'B', stage: 'group', date: '24/06', stadium: 'BC Place Vancouver' },
    { id: 'G50', homeTeam: 'BIH', awayTeam: 'QAT', group: 'B', stage: 'group', date: '24/06', stadium: 'Seattle Stadium' },
    { id: 'G51', homeTeam: 'BRA', awayTeam: 'SCO', group: 'C', stage: 'group', date: '24/06', stadium: 'Miami Stadium' },
    { id: 'G52', homeTeam: 'MAR', awayTeam: 'HAI', group: 'C', stage: 'group', date: '24/06', stadium: 'Atlanta Stadium' },
    { id: 'G53', homeTeam: 'CZE', awayTeam: 'MEX', group: 'A', stage: 'group', date: '24/06', stadium: 'Mexico City Stadium' },
    { id: 'G54', homeTeam: 'RSA', awayTeam: 'KOR', group: 'A', stage: 'group', date: '24/06', stadium: 'Estadio Monterrey' },
    { id: 'G55', homeTeam: 'ECU', awayTeam: 'GER', group: 'E', stage: 'group', date: '25/06', stadium: 'New York New Jersey Stadium' },
    { id: 'G56', homeTeam: 'CUW', awayTeam: 'CIV', group: 'E', stage: 'group', date: '25/06', stadium: 'Philadelphia Stadium' },
    { id: 'G57', homeTeam: 'TUN', awayTeam: 'NED', group: 'F', stage: 'group', date: '25/06', stadium: 'Kansas City Stadium' },
    { id: 'G58', homeTeam: 'JPN', awayTeam: 'SWE', group: 'F', stage: 'group', date: '25/06', stadium: 'Dallas Stadium' },
    { id: 'G59', homeTeam: 'USA', awayTeam: 'TUR', group: 'D', stage: 'group', date: '25/06', stadium: 'Los Angeles Stadium' },
    { id: 'G60', homeTeam: 'PAR', awayTeam: 'AUS', group: 'D', stage: 'group', date: '25/06', stadium: 'San Francisco Bay Area Stadium' },
    { id: 'G61', homeTeam: 'NOR', awayTeam: 'FRA', group: 'I', stage: 'group', date: '26/06', stadium: 'Boston Stadium' },
    { id: 'G62', homeTeam: 'SEN', awayTeam: 'IRQ', group: 'I', stage: 'group', date: '26/06', stadium: 'Toronto Stadium' },
    { id: 'G63', homeTeam: 'URU', awayTeam: 'ESP', group: 'H', stage: 'group', date: '26/06', stadium: 'Estadio Guadalajara' },
    { id: 'G64', homeTeam: 'CPV', awayTeam: 'KSA', group: 'H', stage: 'group', date: '26/06', stadium: 'Houston Stadium' },
    { id: 'G65', homeTeam: 'NZL', awayTeam: 'BEL', group: 'G', stage: 'group', date: '26/06', stadium: 'BC Place Vancouver' },
    { id: 'G66', homeTeam: 'EGY', awayTeam: 'IRN', group: 'G', stage: 'group', date: '26/06', stadium: 'Seattle Stadium' },
    { id: 'G67', homeTeam: 'PAN', awayTeam: 'ENG', group: 'L', stage: 'group', date: '27/06', stadium: 'New York New Jersey Stadium' },
    { id: 'G68', homeTeam: 'CRO', awayTeam: 'GHA', group: 'L', stage: 'group', date: '27/06', stadium: 'Philadelphia Stadium' },
    { id: 'G69', homeTeam: 'COL', awayTeam: 'POR', group: 'K', stage: 'group', date: '27/06', stadium: 'Miami Stadium' },
    { id: 'G70', homeTeam: 'COD', awayTeam: 'UZB', group: 'K', stage: 'group', date: '27/06', stadium: 'Atlanta Stadium' },
    { id: 'G71', homeTeam: 'ARG', awayTeam: 'JOR', group: 'J', stage: 'group', date: '27/06', stadium: 'Dallas Stadium' },
    { id: 'G72', homeTeam: 'ALG', awayTeam: 'AUT', group: 'J', stage: 'group', date: '27/06', stadium: 'Kansas City Stadium' },
  ]

  return groupMatchData.map(m => ({
    ...m,
    homeScore: null,
    awayScore: null,
    played: false,
  }))
}

export function generateKnockoutMatches(): KnockoutMatch[] {
  const stageConfig: { stage: KnockoutMatch['stage']; count: number; prefix: string; dates: string[] }[] = [
    { stage: 'round32', count: 16, prefix: '32', dates: ['28/06', '29/06', '30/06', '01/07', '02/07', '03/07'] },
    { stage: 'round16', count: 8, prefix: 'OF', dates: ['04/07', '05/07', '06/07', '07/07'] },
    { stage: 'quarter', count: 4, prefix: 'QF', dates: ['09/07', '10/07', '11/07'] },
    { stage: 'semi', count: 2, prefix: 'SF', dates: ['14/07', '15/07'] },
    { stage: 'thirdPlace', count: 1, prefix: '3P', dates: ['18/07'] },
    { stage: 'final', count: 1, prefix: 'F', dates: ['19/07'] },
  ]

  const knockStadiums = [
    'Los Angeles Stadium', 'Boston Stadium', 'New York New Jersey Stadium',
    'Dallas Stadium', 'Mexico City Stadium', 'Houston Stadium',
    'Philadelphia Stadium', 'Seattle Stadium', 'BC Place Vancouver',
    'Kansas City Stadium', 'Atlanta Stadium', 'Miami Stadium',
    'Estadio Guadalajara', 'Estadio Monterrey', 'San Francisco Bay Area Stadium',
    'Toronto Stadium',
  ]

  const matches: KnockoutMatch[] = []
  let matchCount = 0

  stageConfig.forEach(({ stage, count, prefix, dates }) => {
    for (let i = 0; i < count; i++) {
      matchCount++
      matches.push({
        id: `${prefix}${String(matchCount).padStart(2, '0')}`,
        stage,
        homeTeam: null,
        awayTeam: null,
        homeScore: null,
        awayScore: null,
        winner: null,
        date: dates[Math.min(Math.floor(i / (count / dates.length)), dates.length - 1)] || dates[0],
        stadium: knockStadiums[matchCount % knockStadiums.length],
        played: false,
        bracket: i % 2 === 0 ? 'upper' : 'lower',
        position: i,
      })
    }
  })

  return matches
}
