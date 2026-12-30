// Picks `count` distinct players in random order. The `avoided` ids are only drawn
// once all the other players have been.
export function drawPlayers(players, count, avoided = [], random = Math.random) {
  const fresh = players.filter((player) => !avoided.includes(player.id))
  const seen = players.filter((player) => avoided.includes(player.id))
  return Array.from({ length: Math.min(count, players.length) }, () => {
    const pool = fresh.length ? fresh : seen
    return pool.splice(Math.floor(random() * pool.length), 1)[0]
  })
}
