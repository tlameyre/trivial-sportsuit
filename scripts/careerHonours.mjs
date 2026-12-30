// Reads the "Honours" section of an English Wikipedia article: team trophies and the main individual awards.

// Competition names shown in French. The others keep their Wikipedia name.
const TROPHY_NAMES = [
  [/super ?cup|supercoppa|supercopa|supercup|community shield|charity shield|crui?j?y?ff shield|trophée des champions|recopa sudamericana/i, 'Supercoupes'],
  [/fifa club world cup|intercontinental cup/i, 'Mondial des clubs'],
  [/champions league|european cup$/i, 'Ligue des champions'],
  [/europa league|uefa cup$/i, 'Ligue Europa'],
  [/conference league/i, 'Ligue Conférence'],
  [/fifa world cup/i, 'Coupe du monde'],
  [/uefa european championship|uefa euro/i, 'Euro'],
  [/nations league/i, 'Ligue des nations'],
  [/copa am[ée]rica/i, 'Copa América'],
  [/africa cup of nations/i, 'Coupe d’Afrique des nations'],
  [/olympic/i, 'Jeux olympiques'],
  [/^la liga$/i, 'Liga'],
  [/^division 1$/i, 'Ligue 1'],
  [/^knvb cup$/i, 'Coupe des Pays-Bas'],
  [/^(efl|football league|league) cup$/i, 'Coupe de la Ligue anglaise'],
  [/^fa cup$/i, 'Coupe d’Angleterre'],
  [/^coppa italia$/i, 'Coupe d’Italie'],
  [/^copa del rey$/i, 'Coupe du Roi'],
  [/^dfb-pokal$/i, 'Coupe d’Allemagne'],
]

const AWARD_NAMES = [
  [/^(fifa )?ballon d'or($|\/)/i, 'Ballon d’Or'],
  [/fifa world player of the year|best fifa men's player/i, 'Meilleur joueur FIFA'],
  [/uefa (men's player of the year|best player in europe)/i, 'Meilleur joueur UEFA'],
  [/european golden (shoe|boot)/i, 'Soulier d’or européen'],
  [/^(?!.*club).*world cup golden ball/i, 'Meilleur joueur du Mondial'],
  [/^(?!.*club).*world cup golden (boot|shoe)/i, 'Meilleur buteur du Mondial'],
  [/^(?!.*club).*world cup golden glove/i, 'Meilleur gardien du Mondial'],
  [/yashin trophy/i, 'Trophée Yachine'],
  [/kopa trophy/i, 'Trophée Kopa'],
  [/golden boy/i, 'Golden Boy'],
  [/puskás award/i, 'Prix Puskás'],
  [/^uefa team of the year/i, 'Équipe type de l’UEFA'],
  [/african footballer of the year/i, 'Meilleur joueur africain'],
  [/south american footballer of the year/i, 'Meilleur joueur sud-américain'],
  [/premier league player of the season|pfa players' player of the year/i, 'Meilleur joueur de Premier League'],
  [/premier league golden boot/i, 'Meilleur buteur de Premier League'],
  [/pichichi/i, 'Meilleur buteur de Liga'],
  [/^la liga (best player|most valuable player|player of the season)/i, 'Meilleur joueur de Liga'],
  [/^serie a (footballer of the year|most valuable player)/i, 'Meilleur joueur de Serie A'],
  [/capocannoniere|serie a top ?scorer/i, 'Meilleur buteur de Serie A'],
  [/ligue 1 player of the year/i, 'Meilleur joueur de Ligue 1'],
  [/ligue 1 top ?scorer/i, 'Meilleur buteur de Ligue 1'],
  [/^bundesliga player of the season/i, 'Meilleur joueur de Bundesliga'],
  [/^bundesliga top ?scorer|torjägerkanone/i, 'Meilleur buteur de Bundesliga'],
  [/champions league top ?(goal)?scorer/i, 'Meilleur buteur de Ligue des champions'],
  [/guldbollen/i, 'Guldbollen (meilleur Suédois)'],
]

// Lines about a nomination or a lower rank are not wins
const NOT_WON = /runner|nominat|second|third|2nd|3rd|\bplace\b|month|match|squad|dream|bronze|silver/i
const YOUTH = /under[- ]?\d\d|\bU-?\d\d\b|youth|junior|primavera|viareggio|beloften|premier league international cup/i
const SEASON = /(\d{4})(?:[–-](\d{2,4}))?/

const plain = (text) =>
  text
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/<[^>]*>|''+/g, '')
    .trim()

// A season is named after the year it ends: 2007–08 is 2008
function endYear(text) {
  const [, start, end] = text.match(SEASON)
  if (!end) return Number(start)
  return end.length === 4 ? Number(end) : Number(start) + 1
}

const wonYears = (text) =>
  text
    .split(/[,;](?![^()]*\))/)
    .filter((item) => SEASON.test(item) && !NOT_WON.test(item))
    .map(endYear)

function honoursSection(wikitext) {
  const start = wikitext.search(/^==\s*Hono(u)?rs[^=]*==\s*$/m)
  if (start < 0) return ''
  const body = wikitext.slice(start).replace(/^.*\n/, '')
  const end = body.search(/^==[^=]/m)
  return (end < 0 ? body : body.slice(0, end)).replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|<!--[\s\S]*?-->|\{\{(efn|sfn|cite)[^{}]*\}\}/g, '')
}

export function parseHonours(wikitext) {
  const trophies = new Map()
  const awards = new Map()
  let part = 'team'
  // Heading level of the section about the manager career, while reading it
  let manager = 0
  for (const line of honoursSection(wikitext).split('\n')) {
    // A team or category heading: '''Ajax''', ===Individual=== or ;Records
    const heading = line.match(/^\s*(?:=+|;|''')\s*(.+?)\s*(?:=+|''')?\s*$/)
    if (heading && !line.startsWith('*')) {
      const title = plain(heading[1])
      const level = line.match(/^\s*(=*)/)[1].length
      if (/^manager|^as a (manager|coach)/i.test(title)) {
        manager = level || 3
        part = 'ignored'
        continue
      }
      // Only a heading as high as the manager one can bring back the player's awards
      if (manager && !(level && level <= manager && /individual/i.test(title))) continue
      if (/individual/i.test(title)) part = 'individual'
      else if (/record|order|decoration/i.test(title)) part = 'ignored'
      // Teams are listed first: further headings only group the individual awards
      else if (part === 'team' || part === 'youth') part = YOUTH.test(title) ? 'youth' : 'team'
      continue
    }
    if (!line.startsWith('*') || part === 'ignored' || part === 'youth') continue

    const text = plain(line.replace(/^\*+\s*/, ''))
    const colon = text.indexOf(':')
    if (colon < 0) continue
    const label = text.slice(0, colon).trim()
    const years = wonYears(text.slice(colon + 1))
    if (!years.length || NOT_WON.test(label) || YOUTH.test(label)) continue

    if (part === 'team') {
      const name = TROPHY_NAMES.find(([pattern]) => pattern.test(label))?.[1] ?? label
      trophies.set(name, (trophies.get(name) ?? 0) + years.length)
    } else {
      const name = AWARD_NAMES.find(([pattern]) => pattern.test(label))?.[1]
      if (name) awards.set(name, [...new Set([...(awards.get(name) ?? []), ...years])].sort())
    }
  }
  return {
    trophies: [...trophies].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    // Listed in the order of AWARD_NAMES, the most famous first
    awards: AWARD_NAMES.filter(([, name]) => awards.has(name)).map(([, name]) => ({ name, years: awards.get(name) })),
  }
}
