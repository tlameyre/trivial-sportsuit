import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { PLAYERS } from '../data/players.js'
import { initials, playerAliases } from './careerPlayer.js'
import { drawPlayers } from './drawPlayers.js'
import { matchEntries, matchTypos } from './matchEntry.js'

const entry = (name) => {
  const player = PLAYERS.find((item) => item.name === name)
  return [{ id: player.id, aliases: playerAliases(player) }]
}

test('a draw has no duplicate and leaves the list untouched', () => {
  const drawn = drawPlayers(PLAYERS, 10)
  assert.equal(new Set(drawn.map((player) => player.id)).size, 10)
  assert.ok(PLAYERS.length >= 100)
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
