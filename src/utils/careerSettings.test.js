import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PLAYERS } from '../data/players.js'
import { ROUND_OPTIONS, filterPlayers } from './careerSettings.js'
import { drawPlayers } from './drawPlayers.js'

const players = [
  { id: 'playing', clubs: [{ to: 2020 }, { to: null }] },
  { id: 'retired', clubs: [{ to: 2015 }] },
]
const ids = (list) => list.map((player) => player.id)

test('filters players by era', () => {
  assert.deepEqual(ids(filterPlayers(players, 'all')), ['playing', 'retired'])
  assert.deepEqual(ids(filterPlayers(players, 'active')), ['playing'])
  assert.deepEqual(ids(filterPlayers(players, 'retired')), ['retired'])
})

test('every era fills the longest series', () => {
  const longest = Math.max(...ROUND_OPTIONS.map((option) => option.value))
  for (const era of ['all', 'active', 'retired']) assert.ok(filterPlayers(PLAYERS, era).length >= longest, era)
})

test('completes a series with avoided players when the others run out', () => {
  const pool = ['a', 'b', 'c'].map((id) => ({ id }))
  const drawn = ids(drawPlayers(pool, 3, ['a', 'b']))
  assert.equal(drawn[0], 'c')
  assert.deepEqual(drawn.toSorted(), ['a', 'b', 'c'])
})
