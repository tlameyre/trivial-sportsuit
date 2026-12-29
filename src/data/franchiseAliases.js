// Usual short names, keyed by league then ESPN team id. The full name and the nickname are
// always accepted; a city alone never is.
export const FRANCHISE_ALIASES = {
  nba: {
    5: ['cavs'],
    6: ['mavs'],
    16: ['wolves'],
    20: ['sixers'],
    22: ['blazers'],
  },
  nfl: {
    17: ['pats'],
    25: ['niners'],
    27: ['bucs'],
  },
  nhl: {
    7: ['canes'],
    10: ['habs'],
    21: ['leafs'],
  },
  mlb: {
    29: ['dbacks', 'd backs'],
  },
}
