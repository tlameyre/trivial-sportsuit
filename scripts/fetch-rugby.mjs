// Downloads the Top 14 logos from the LNR.
import { RUGBY_CLUBS } from '../src/data/rugbyClubs.js'
import { saveImage } from './download.mjs'

for (const { id } of RUGBY_CLUBS) {
  await saveImage(`https://cdn.lnr.fr/club/${id}/photo/logo.8206c50760a4b8d710981ac3cd2abfbbfc50e03d`, `public/logos/top14/${id}.png`, 128)
}
await saveImage('https://assets.lnr.fr/1/1/1/8/0/7/conversions/logo-top14.e32e7e9a-logo.webp', 'public/logos/leagues/top14.webp')
console.log(`Top 14: ${RUGBY_CLUBS.length} logos`)
