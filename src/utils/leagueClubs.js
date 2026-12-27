import { CLUBS } from '../data/clubs.js'
import { CLUB_ALIASES } from '../data/clubAliases.js'
import { normalize } from './matchClub.js'

export function getLeagueClubs(leagueId) {
  return CLUBS[leagueId].map((club, index) => {
    const { name = club.name, aliases = [] } = CLUB_ALIASES[club.id] ?? {}
    return {
      id: club.id,
      rank: index + 1,
      name,
      aliases: [...new Set([normalize(name), ...aliases])],
    }
  })
}
