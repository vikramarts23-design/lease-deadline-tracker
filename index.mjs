import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const day = 86400000
function parseDate(value) {
  const time = Date.parse(value + 'T00:00:00Z')
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0,10) !== value)
    throw new Error('Expected a valid YYYY-MM-DD date')
  return time
}

export function deadlines(leases, asOf) {
  const today = parseDate(asOf)
  const seen = new Set()
  return leases.map(({id, expires, noticeDays}) => {
    if (typeof id !== 'string' || !id.trim() || seen.has(id)) throw new Error('Invalid or duplicate ID')
    seen.add(id)
    if (!Number.isInteger(noticeDays) || noticeDays < 0 || noticeDays > 36500)
      throw new Error('Invalid notice period')
    const end = parseDate(expires)
    const due = end - noticeDays * day
    const remaining = (due - today) / day
    const status = end < today ? 'expired' : remaining < 0 ? 'overdue' :
      remaining === 0 ? 'due today' : 'upcoming'
    return {id, deadline:new Date(due).toISOString().slice(0,10), remaining, status}
  }).sort((a,b) => a.remaining - b.remaining || a.id.localeCompare(b.id))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.table(deadlines(JSON.parse(readFileSync(process.argv[2],'utf8')),process.argv[3]))
