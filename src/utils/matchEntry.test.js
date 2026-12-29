import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { LEAGUES } from '../data/leagues.js'
import { CLUBS } from '../data/clubs.js'
import { CLUB_ALIASES } from '../data/clubAliases.js'
import { RIDERS } from '../data/riders.js'
import { RIDER_ALIASES } from '../data/riderAliases.js'
import { F1_DRIVERS } from '../data/f1Drivers.js'
import { FRANCHISES } from '../data/franchises.js'
import { FRANCHISE_ALIASES } from '../data/franchiseAliases.js'
import { RUGBY_CLUBS } from '../data/rugbyClubs.js'
import { TEAM_NAMES } from '../data/teams.js'
import { getLeagueEntries } from './leagueEntries.js'
import { matchEntries, matchTypos, normalize } from './matchEntry.js'
import { formatTime } from './formatTime.js'

const names = (leagueId, text) => {
  const entries = getLeagueEntries(leagueId)
  return matchEntries(text, entries).map((id) => entries.find((entry) => entry.id === id).name)
}

// Feeds the text one character at a time, as the input does, and clears it on a match.
const typed = (leagueId, text) => {
  const found = []
  let value = ''
  for (const char of text) {
    value += char
    const matches = names(leagueId, value)
    if (matches.length) {
      found.push(...matches)
      value = ''
    }
  }
  return found
}

test('normalize drops case, accents and punctuation', () => {
  assert.equal(normalize('  Saint-Étienne!! '), 'saint etienne')
})

test('accepts aliases, accents and surrounding words', () => {
  assert.deepEqual(names('fra', 'le PSG bien sûr'), ['Paris Saint-Germain'])
  assert.deepEqual(names('esp', 'Barça'), ['FC Barcelone'])
  assert.deepEqual(names('eng', 'man utd'), ['Manchester United'])
  assert.deepEqual(names('ger', 'Mönchengladbach'), ['Mönchengladbach'])
})

test('ignores ambiguous words and partial words', () => {
  for (const [league, word] of [['fra', 'paris'], ['eng', 'manchester'], ['eng', 'united'], ['eng', 'city'], ['esp', 'real'], ['ita', 'milan'], ['ger', 'borussia'], ['fra', 'lensois']]) {
    assert.deepEqual(names(league, word), [], word)
  }
})

test('typing a full name never reveals another one on the way', () => {
  for (const { id } of LEAGUES) {
    for (const entry of getLeagueEntries(id)) {
      for (const alias of entry.aliases) {
        const sharing = getLeagueEntries(id).filter((other) => other.aliases.includes(alias)).map((other) => other.name)
        const others = typed(id, alias).filter((name) => !sharing.includes(name))
        assert.deepEqual(others, [], `${id}: "${alias}"`)
      }
    }
  }
})

test('every entry can be found by typing its name', () => {
  for (const { id } of LEAGUES) {
    for (const entry of getLeagueEntries(id)) {
      assert.ok(typed(id, entry.name).includes(entry.name), `${id}: ${entry.name}`)
    }
  }
})

const guessed = (text) => {
  const entries = getLeagueEntries('motogp')
  return matchTypos(text, entries).map((id) => entries.find((entry) => entry.id === id).name)
}

test('Champions League: short names of the foreign clubs', () => {
  assert.deepEqual(names('ucl', 'psv'), ['PSV Eindhoven'])
  assert.deepEqual(names('ucl', 'Bodø'), ['Bodø/Glimt'])
  assert.deepEqual(names('ucl', 'porto'), ['FC Porto'])
})

test('riders: family name only', () => {
  for (const word of ['marc', 'alex', 'fabio', 'pecco', 'toprak', 'diggia']) {
    assert.deepEqual(names('motogp', word), [], word)
    assert.deepEqual(guessed(word), [], word)
  }
  assert.deepEqual(names('motogp', 'marquez'), ['Marc Márquez', 'Álex Márquez'])
  assert.deepEqual(names('motogp', 'Razgatlıoğlu'), ['Toprak Razgatlıoğlu'])
})

test('riders: close typos are forgiven', () => {
  assert.deepEqual(guessed('quartaro'), ['Fabio Quartararo'])
  assert.deepEqual(guessed('bezecchi'), ['Marco Bezzecchi'])
  assert.deepEqual(guessed('bagnia'), ['Francesco Bagnaia'])
  assert.deepEqual(guessed('marqez'), ['Marc Márquez', 'Álex Márquez'])
  assert.deepEqual(guessed('marin'), [], 'as close to Marini as to Martin')
  assert.deepEqual(guessed('mi'), [], 'short names must be exact')
  assert.deepEqual(guessed('quart'), [], 'too far')
})

test('data is complete', () => {
  const expected = { eng: 20, esp: 20, fra: 18, ita: 20, ger: 18, ucl: 36 }
  for (const { logo } of LEAGUES) {
    assert.ok(existsSync(`public/logos/leagues/${logo}`), logo)
  }
  for (const [id, count] of Object.entries(expected)) {
    assert.equal(CLUBS[id].length, count)
    for (const entry of CLUBS[id]) {
      assert.ok(CLUB_ALIASES[entry.id], `aliases for ${entry.name}`)
      assert.ok(existsSync(`public/logos/clubs/${entry.id}.png`), entry.name)
    }
  }
})

test('rider data is complete', () => {
  assert.equal(RIDERS.length, 22)
  for (const rider of RIDERS) {
    assert.ok(RIDER_ALIASES[rider.id], `aliases for ${rider.name}`)
    assert.ok(TEAM_NAMES[rider.team], rider.team)
    assert.equal(rider.art, existsSync(`public/logos/riders/${rider.id}.png`), rider.name)
  }
})

test('North American teams: nickname or full name, never a city alone', () => {
  assert.deepEqual(names('nba', 'lakers'), ['Los Angeles Lakers'])
  assert.deepEqual(names('nba', 'sixers'), ['Philadelphia 76ers'])
  assert.deepEqual(names('mlb', 'red sox'), ['Boston Red Sox'])
  for (const [league, word] of [['nba', 'boston'], ['nfl', 'new york'], ['nhl', 'los angeles'], ['mlb', 'sox']]) {
    assert.deepEqual(names(league, word), [], word)
  }
})

test('F1: family name only, close typos forgiven', () => {
  const entries = getLeagueEntries('f1')
  assert.deepEqual(names('f1', 'max'), [])
  assert.deepEqual(names('f1', 'Pérez'), ['Sergio Pérez'])
  assert.deepEqual(matchTypos('verstapen', entries), [3])
})

test('team, rugby and F1 data is complete', () => {
  const counts = { nba: 30, nfl: 32, nhl: 32, mlb: 30 }
  for (const [id, count] of Object.entries(counts)) {
    assert.equal(FRANCHISES[id].length, count, id)
    for (const teamId of Object.keys(FRANCHISE_ALIASES[id])) {
      assert.ok(FRANCHISES[id].some((team) => team.id === Number(teamId)), `${id}: unknown team ${teamId}`)
    }
  }
  assert.equal(RUGBY_CLUBS.length, 14)
  assert.equal(F1_DRIVERS.length, 22)
  for (const id of [...Object.keys(counts), 'top14']) {
    for (const entry of getLeagueEntries(id)) assert.ok(existsSync(`public${entry.logo}`), entry.name)
  }
  for (const driver of getLeagueEntries('f1')) {
    assert.ok(TEAM_NAMES[driver.team], driver.team)
    assert.ok(existsSync(`public${driver.art}`), driver.name)
  }
})

test('formatTime', () => {
  assert.equal(formatTime(0), '00:00')
  assert.equal(formatTime(167_900), '02:47')
})
