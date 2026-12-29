import { CLUBS } from '../data/clubs.js'
import { CLUB_ALIASES, EXCLUDED_ALIASES } from '../data/clubAliases.js'
import { F1_DRIVERS } from '../data/f1Drivers.js'
import { FRANCHISES } from '../data/franchises.js'
import { FRANCHISE_ALIASES } from '../data/franchiseAliases.js'
import { RIDERS } from '../data/riders.js'
import { RIDER_ALIASES } from '../data/riderAliases.js'
import { RUGBY_CLUBS } from '../data/rugbyClubs.js'
import { normalize } from './matchEntry.js'

const withNames = (entry, name, aliases) => ({ ...entry, name, aliases: [...new Set([normalize(name), ...aliases])] })

function listEntries(leagueId) {
  switch (leagueId) {
    // A rider's full name is not an alias: only the family name counts
    case 'motogp':
      return RIDERS.map((rider) => {
        const { name = rider.name, aliases } = RIDER_ALIASES[rider.id]
        return { ...rider, name, aliases, art: rider.art ? `/logos/riders/${rider.id}.png` : null }
      })
    case 'f1':
      return F1_DRIVERS.map((driver) => ({
        ...driver,
        aliases: [normalize(driver.name).split(' ').pop()],
        art: `/logos/f1/${driver.id}.webp`,
      }))
    case 'top14':
      return RUGBY_CLUBS.map((club) => ({ ...withNames(club, club.name, club.aliases), logo: `/logos/top14/${club.id}.png` }))
    case 'nba':
    case 'nfl':
    case 'nhl':
    case 'mlb':
      return FRANCHISES[leagueId].map((team) => {
        const aliases = [normalize(team.nickname), ...(FRANCHISE_ALIASES[leagueId][team.id] ?? [])]
        return { ...withNames(team, team.name, aliases), logo: `/logos/${leagueId}/${team.id}.png` }
      })
    default:
      return CLUBS[leagueId].map((club) => {
        const { name = club.name, aliases = [] } = CLUB_ALIASES[club.id] ?? {}
        const kept = aliases.filter((alias) => !EXCLUDED_ALIASES[leagueId]?.includes(alias))
        return { ...withNames(club, name, kept), logo: `/logos/clubs/${club.id}.png` }
      })
  }
}

// What has to be found in a league (clubs, teams or riders), in table order.
export function getLeagueEntries(leagueId) {
  return listEntries(leagueId).map((entry, index) => ({ ...entry, rank: index + 1 }))
}
