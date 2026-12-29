// Downloads the drivers' race number artwork from formula1.com.
import { F1_DRIVERS } from '../src/data/f1Drivers.js'
import { saveImage } from './download.mjs'

const TEAM_SLUGS = { redbull: 'redbullracing', haas: 'haasf1team' }

for (const { id, team, art } of F1_DRIVERS) {
  const slug = TEAM_SLUGS[team] ?? team
  const path = `common/f1/2026/${slug}/${art}/2026${slug}${art}numberwhitefrless.webp`
  await saveImage(`https://media.formula1.com/image/upload/c_fit,w_300/q_auto/v1740000001/${path}`, `public/logos/f1/${id}.webp`)
}
await saveImage('https://a.espncdn.com/i/teamlogos/leagues/500/f1.png', 'public/logos/leagues/f1.png', 256)
console.log(`F1: ${F1_DRIVERS.length} numbers`)
