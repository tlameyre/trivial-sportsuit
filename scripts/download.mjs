import { execFileSync } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export async function fetchOk(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response
}

// Saves an image, shrunk to `size` pixels when given (relies on macOS `sips`).
export async function saveImage(url, file, size) {
  const response = await fetchOk(url)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, Buffer.from(await response.arrayBuffer()))
  if (size) execFileSync('sips', ['-Z', String(size), file], { stdio: 'ignore' })
}
