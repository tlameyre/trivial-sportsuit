export const ERA_OPTIONS = [
  { value: 'all', label: 'Tous' },
  { value: 'active', label: 'En activité' },
  { value: 'retired', label: 'Retraités' },
]

export const ROUND_OPTIONS = [5, 10, 20].map((value) => ({ value, label: String(value) }))

export const HINT_OPTIONS = [
  { value: 'unlimited', label: 'Illimités' },
  { value: 'one', label: '1 par joueur' },
  { value: 'none', label: 'Aucun' },
]

export const DEFAULT_SETTINGS = { era: 'all', rounds: 10, hints: 'unlimited' }

const HINT_QUOTAS = { unlimited: Infinity, one: 1, none: 0 }

export const hintQuota = ({ hints }) => HINT_QUOTAS[hints]

// A club with no end year is the one the player is still at
export const isActive = (player) => player.clubs.some((club) => club.to === null)

export const filterPlayers = (players, era) =>
  era === 'all' ? players : players.filter((player) => isActive(player) === (era === 'active'))
