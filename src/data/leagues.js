// Order drives each sport's screen. Colors live in styles/_variables.scss, keyed by id.
// `noun` names what has to be found. Football leagues carry their ESPN code.
export const LEAGUES = [
  { id: 'eng', sport: 'foot', name: 'Premier League', tag: 'Angleterre', espn: 'eng.1', logo: 'eng.svg', noun: 'club' },
  { id: 'esp', sport: 'foot', name: 'Liga', tag: 'Espagne', espn: 'esp.1', logo: 'esp.png', noun: 'club' },
  { id: 'fra', sport: 'foot', name: 'Ligue 1', tag: 'France', espn: 'fra.1', logo: 'fra.svg', noun: 'club' },
  { id: 'ita', sport: 'foot', name: 'Serie A', tag: 'Italie', espn: 'ita.1', logo: 'ita.svg', noun: 'club' },
  { id: 'ger', sport: 'foot', name: 'Bundesliga', tag: 'Allemagne', espn: 'ger.1', logo: 'ger.svg', noun: 'club' },
  { id: 'ucl', sport: 'foot', name: 'Champions League', tag: 'Europe', espn: 'uefa.champions', logo: 'ucl.png', noun: 'club' },
  { id: 'top14', sport: 'rugby', name: 'Top 14', tag: 'France', logo: 'top14.webp', noun: 'club' },
  { id: 'f1', sport: 'auto', name: 'Formule 1', tag: 'Monde', logo: 'f1.png', noun: 'pilote', acceptsTypos: true },
  { id: 'motogp', sport: 'auto', name: 'Moto GP', tag: 'Monde', logo: 'motogp.svg', noun: 'pilote', wideLogo: true, acceptsTypos: true },
  { id: 'nba', sport: 'us', name: 'NBA', tag: 'Basket', logo: 'nba.png', noun: 'équipe', feminine: true },
  { id: 'nfl', sport: 'us', name: 'NFL', tag: 'Foot US', logo: 'nfl.png', noun: 'équipe', feminine: true },
  { id: 'nhl', sport: 'us', name: 'NHL', tag: 'Hockey', logo: 'nhl.png', noun: 'équipe', feminine: true },
  { id: 'mlb', sport: 'us', name: 'MLB', tag: 'Baseball', logo: 'mlb.png', noun: 'équipe', feminine: true },
]
