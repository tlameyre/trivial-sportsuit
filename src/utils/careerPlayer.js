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
