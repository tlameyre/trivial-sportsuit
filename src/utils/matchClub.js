export function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Ids of the clubs having one of their aliases written as whole words in the text.
export function matchClubs(text, clubs) {
  const haystack = ` ${normalize(text)} `
  return clubs
    .filter((club) => club.aliases.some((alias) => haystack.includes(` ${alias} `)))
    .map((club) => club.id)
}
