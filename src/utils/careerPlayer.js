import { normalize } from './matchEntry.js'

// The full name, its last word, and the nicknames listed for the player.
export function playerAliases({ name, aliases }) {
  const full = normalize(name)
  return [...new Set([full, full.split(' ').pop(), ...aliases])]
}

export const initials = (name) =>
  name
    .split(' ')
    .map((word) => `${word[0].toUpperCase()}.`)
    .join(' ')

const sum = (items, key) => items.reduce((total, item) => total + (item[key] ?? 0), 0)

// Games and goals are league ones, as in the Wikipedia infoboxes
export const careerTotals = ({ clubs, trophies }) => ({
  apps: sum(clubs, 'apps'),
  goals: sum(clubs, 'goals'),
  trophies: sum(trophies, 'count'),
})
