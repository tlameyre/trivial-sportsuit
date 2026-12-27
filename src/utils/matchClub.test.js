import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { LEAGUES } from '../data/leagues.js'
import { CLUBS } from '../data/clubs.js'
import { CLUB_ALIASES } from '../data/clubAliases.js'
import { getLeagueClubs } from './leagueClubs.js'
import { matchClubs, normalize } from './matchClub.js'
import { formatTime } from './formatTime.js'

const names = (leagueId, text) => {
  const clubs = getLeagueClubs(leagueId)
  return matchClubs(text, clubs).map((id) => clubs.find((club) => club.id === id).name)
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

test('typing a full name never reveals another club on the way', () => {
  for (const { id } of LEAGUES) {
    for (const club of getLeagueClubs(id)) {
      for (const alias of club.aliases) {
        const others = typed(id, alias).filter((name) => name !== club.name)
        assert.deepEqual(others, [], `${id}: "${alias}"`)
      }
    }
  }
})

test('every club can be found by typing its name', () => {
  for (const { id } of LEAGUES) {
    for (const club of getLeagueClubs(id)) {
      assert.ok(typed(id, club.name).includes(club.name), `${id}: ${club.name}`)
    }
  }
})

test('data is complete', () => {
  const expected = { eng: 20, esp: 20, fra: 18, ita: 20, ger: 18 }
  for (const { id, logo } of LEAGUES) {
    assert.equal(CLUBS[id].length, expected[id])
    assert.ok(existsSync(`public/logos/leagues/${logo}`), logo)
    for (const club of CLUBS[id]) {
      assert.ok(CLUB_ALIASES[club.id], `aliases for ${club.name}`)
      assert.ok(existsSync(`public/logos/clubs/${club.id}.png`), club.name)
    }
  }
})

test('formatTime', () => {
  assert.equal(formatTime(0), '00:00')
  assert.equal(formatTime(167_900), '02:47')
})
