// Picks `count` distinct players in random order.
export function drawPlayers(players, count, random = Math.random) {
  const pool = [...players]
  return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(random() * pool.length), 1)[0])
}
