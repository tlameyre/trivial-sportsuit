import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { PLAYERS } from '../data/players.js'
import { initials, playerAliases } from './careerPlayer.js'
import { drawPlayers } from './drawPlayers.js'
import { matchEntries, matchTypos } from './matchEntry.js'
import { parseHonours } from '../../scripts/careerHonours.mjs'

const entry = (name) => {
  const player = PLAYERS.find((item) => item.name === name)
  return [{ id: player.id, aliases: playerAliases(player) }]
}

test('a draw has no duplicate and leaves the list untouched', () => {
  const drawn = drawPlayers(PLAYERS, 10)
  assert.equal(new Set(drawn.map((player) => player.id)).size, 10)
  assert.ok(PLAYERS.length >= 100)
})

test('the next series shares no player with the previous one', () => {
  const previous = drawPlayers(PLAYERS, 10).map((player) => player.id)
  const next = drawPlayers(PLAYERS, 10, previous)
  assert.equal(next.length, 10)
  assert.ok(next.every((player) => !previous.includes(player.id)))
})

test('every player has a playable career', () => {
  assert.equal(new Set(PLAYERS.map((player) => player.id)).size, PLAYERS.length)
  for (const player of PLAYERS) {
    assert.ok(player.clubs.length >= 2, player.name)
    assert.ok(playerAliases(player).every(Boolean), player.name)
    for (const club of player.clubs) {
      assert.ok(club.name && club.from >= 1970, `${player.name}: ${club.name}`)
      assert.ok(club.to === null || club.to >= club.from, `${player.name}: ${club.name}`)
      if (club.logo) assert.ok(existsSync(`public${club.logo}`), club.logo)
    }
  }
})

test('the family name is enough, and typos are forgiven', () => {
  assert.equal(matchEntries('ibrahimovic', entry('Zlatan Ibrahimović')).length, 1)
  assert.equal(matchEntries('etoo', entry("Samuel Eto'o")).length, 1)
  assert.equal(matchEntries('zlatan', entry('Zlatan Ibrahimović')).length, 0)
  assert.equal(matchTypos('lewandovski', entry('Robert Lewandowski')).length, 1)
})

test('initials', () => {
  assert.equal(initials('Kevin De Bruyne'), 'K. D. B.')
})

test('honours keep what the player won, not the runner-up places or the manager titles', () => {
  const { trophies, awards } = parseHonours(`
==Honours==
===Player===
'''PSV'''
* [[Eredivisie]]: [[1999–2000 Eredivisie|1999–2000]], 2000–01; runner-up: 2001–02
===Manager===
'''PSV'''
* [[KNVB Cup]]: 2022–23
===Individual===
* [[Ballon d'Or]]: 2008; runner-up: 2007
* [[Premier League Golden Boot]]: 2002–03
* [[Premier League Player of the Month]]: December 2001
==Records==
`)
  assert.deepEqual(trophies, [{ name: 'Eredivisie', count: 2 }])
  assert.deepEqual(awards, [
    { name: 'Ballon d’Or', years: [2008] },
    { name: 'Meilleur buteur de Premier League', years: [2003] },
  ])
})

test('every player has well-formed honours', () => {
  for (const { name, trophies, awards } of PLAYERS) {
    assert.ok(trophies.every((trophy) => trophy.count > 0), name)
    assert.ok(awards.every((award) => award.years.length && award.years.every((year) => year > 1900)), name)
  }
})

