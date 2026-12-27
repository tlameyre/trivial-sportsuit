export function formatTime(ms) {
  const seconds = Math.floor(ms / 1000)
  const pad = (value) => String(value).padStart(2, '0')
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`
}
