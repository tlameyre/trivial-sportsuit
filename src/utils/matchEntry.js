export function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    // Turkish dotless i and Nordic ø have no decomposition
    .replace(/ı/g, 'i')
    .replace(/ø/g, 'o')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Ids of the entries having one of their aliases written as whole words in the text.
export function matchEntries(text, entries) {
  const haystack = ` ${normalize(text)} `
  return entries
    .filter((entry) => entry.aliases.some((alias) => haystack.includes(` ${alias} `)))
    .map((entry) => entry.id)
}

const allowedTypos = (alias) => (alias.length <= 3 ? 0 : alias.length <= 7 ? 1 : 2)

// Edits (insert, delete, replace, swap of neighbours) turning one word into the other.
function editDistance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  rows[0] = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1)
      }
    }
  }
  return rows[a.length][b.length]
}

// Ids of the entries whose alias is the closest to a misspelled word of the text.
// Nothing when two different aliases are equally close: the guess is ambiguous.
export function matchTypos(text, entries) {
  const words = normalize(text).split(' ')
  let best = Infinity
  let matches = []
  for (const entry of entries) {
    for (const alias of entry.aliases) {
      for (const word of words) {
        const distance = editDistance(word, alias)
        if (distance > allowedTypos(alias) || distance > best) continue
        if (distance < best) matches = []
        best = distance
        matches.push({ id: entry.id, alias })
      }
    }
  }
  if (new Set(matches.map((match) => match.alias)).size > 1) return []
  return [...new Set(matches.map((match) => match.id))]
}
