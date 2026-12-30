// Generates src/data/players.js from the English Wikipedia articles, and fetches from ESPN
// the club logos that are missing. Resizing relies on macOS `sips`.
import { existsSync, writeFileSync } from 'node:fs'
import { CAREER_PLAYERS } from './careerPlayers.mjs'
import { CLUB_LOGO_IDS, CLUB_NAMES } from './careerClubs.mjs'
import { parseHonours } from './careerHonours.mjs'
import { saveImage } from './download.mjs'
import { normalize } from '../src/utils/matchEntry.js'

const LOGO_DIR = 'public/logos/clubs'
const LOGO_SIZE = 128
const BATCH = 10
const ESPN_LEAGUES = [
  'eng.1', 'eng.2', 'esp.1', 'esp.2', 'ita.1', 'ita.2', 'ger.1', 'ger.2', 'fra.1', 'fra.2',
  'ned.1', 'por.1', 'bel.1', 'sco.1', 'tur.1', 'gre.1', 'sui.1', 'aut.1', 'swe.1', 'nor.1', 'den.1',
  'bra.1', 'arg.1', 'uru.1', 'col.1', 'chi.1', 'mex.1', 'usa.1', 'ksa.1', 'jpn.1', 'chn.1',
  'uefa.champions', 'uefa.europa',
]
// Reserve sides are not part of a career worth guessing
const RESERVES = /( B| C| II| 2)$|-2 |Castilla|^Jong |Amateure|Atlètic|Atlético B|Sevilla Atlético|Primavera/

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Wikipedia answers 429 to requests sent too quickly
async function fetchWikipedia(params) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`https://en.wikipedia.org/w/api.php?${new URLSearchParams(params)}`, {
      headers: { 'User-Agent': 'quiz-data-script' },
    })
    if (response.ok) return response.json()
    if (response.status !== 429 || attempt === 5) throw new Error(`${response.status} Wikipedia`)
    await pause(Number(response.headers.get('retry-after') ?? 10 * attempt) * 1000)
  }
}

async function fetchArticles(titles) {
  const pages = new Map()
  for (let start = 0; start < titles.length; start += BATCH) {
    const batch = titles.slice(start, start + BATCH)
    const params = {
      action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main',
      redirects: '1', format: 'json', formatversion: '2', titles: batch.join('|'),
    }
    const contents = new Map()
    const renamed = new Map()
    // Long articles do not all fit in one answer: the rest comes with `continue`
    let next = {}
    do {
      await pause(1000)
      const data = await fetchWikipedia({ ...params, ...next })
      for (const item of [...(data.query.normalized ?? []), ...(data.query.redirects ?? [])]) renamed.set(item.from, item.to)
      for (const page of data.query.pages) {
        if (page.revisions) contents.set(page.title, page.revisions[0].slots.main.content)
      }
      next = data.continue
    } while (next)
    for (const title of batch) {
      let target = title
      while (renamed.has(target)) target = renamed.get(target)
      pages.set(title, contents.get(target))
    }
  }
  return pages
}

const clean = (value) => value.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|<!--[\s\S]*?-->|<ref[\s\S]*$/g, '').trim()

function parseCareer(wikitext) {
  const fields = Object.fromEntries(
    [...wikitext.matchAll(/^\s*\|\s*((?:years|clubs|caps|goals)\d+)\s*=(.*)$/gm)].map((match) => [match[1], clean(match[2])]),
  )
  const career = []
  for (let index = 1; fields[`clubs${index}`]; index++) {
    const value = fields[`clubs${index}`]
    const link = value.match(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/)
    const label = link ? (link[2] ?? link[1]) : value.replace(/→|\(.*?\)|\{\{.*?\}\}/g, '').trim()
    if (RESERVES.test(label)) continue
    const years = (fields[`years${index}`] ?? '').match(/\d{4}|[–-]\s*$/g) ?? []
    const from = Number(years[0])
    // "2023–" is still running, "2005" lasted one season
    const to = years.length > 1 ? Number(years[1]) || null : from
    const apps = fields[`caps${index}`]?.match(/\d+/)
    const goals = fields[`goals${index}`]?.match(/\d+/)
    career.push({
      page: link?.[1] ?? label, label, from, to, loan: /→|loan/i.test(value),
      apps: apps ? Number(apps[0]) : null, goals: goals ? Number(goals[0]) : null,
    })
  }
  return career
}

const GENERIC = new Set(['fc', 'cf', 'afc', 'sc', 'ssc', 'ss', 'cd', 'ud', 'rc', 'club', 'futbol', 'football', 'calcio', 'sk', 'fk'])
const key = (name) => normalize(name).split(' ').filter((word) => !GENERIC.has(word)).join(' ')

async function fetchEspnTeams() {
  const ids = new Map()
  for (const league of ESPN_LEAGUES) {
    const response = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/teams`)
    if (!response.ok) continue
    const { sports } = await response.json()
    for (const { team } of sports[0].leagues[0].teams) {
      if (!ids.has(key(team.displayName))) ids.set(key(team.displayName), Number(team.id))
    }
  }
  return ids
}

const slug = (name) => normalize(name).replace(/ /g, '-')

const pages = await fetchArticles(CAREER_PLAYERS.map(([title]) => title))
const espn = await fetchEspnTeams()
const logos = new Map()
const unmatched = new Set()

async function logoOf({ page, label }) {
  const id = CLUB_LOGO_IDS[label] ?? espn.get(key(label)) ?? espn.get(key(page))
  if (!id) {
    unmatched.add(label)
    return null
  }
  if (!logos.has(id)) {
    const file = `${LOGO_DIR}/${id}.png`
    let found = existsSync(file)
    if (!found) {
      found = await saveImage(`https://a.espncdn.com/i/teamlogos/soccer/500/${id}.png`, file, LOGO_SIZE).then(() => true, () => false)
    }
    logos.set(id, found ? `/logos/clubs/${id}.png` : null)
  }
  return logos.get(id)
}

const players = []
for (const [title, nationality, position, aliases = []] of CAREER_PLAYERS) {
  const career = parseCareer(pages.get(title) ?? '')
  if (career.length < 2) {
    console.warn(`Skipped, no readable career: ${title}`)
    continue
  }
  const name = title.replace(/ \(.*\)$/, '')
  const clubs = []
  for (const { page, label, ...stint } of career) {
    clubs.push({ name: CLUB_NAMES[label] ?? label, ...stint, logo: await logoOf({ page, label }) })
  }
  players.push({ id: slug(name), name, nationality, position, aliases, clubs, ...parseHonours(pages.get(title)) })
}

writeFileSync(
  'src/data/players.js',
  `// Generated by scripts/fetch-careers.mjs — do not edit by hand.\n// Careers come from English Wikipedia (CC BY-SA); appearances count league games only.\nexport const PLAYERS = ${JSON.stringify(players, null, 2)}\n`,
)
console.log(`${players.length} players, ${logos.size} logos`)
console.log(`Without logo: ${[...unmatched].sort().join(', ')}`)
