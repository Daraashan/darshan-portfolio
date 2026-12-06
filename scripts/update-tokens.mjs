// Counts the Claude Code tokens you used, from the local session logs in ~/.claude/projects,
// and writes the totals to data/tokens.json for the /stack page.
// Run it whenever you want fresh numbers:  npm run tokens
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'

const ROOT = join(homedir(), '.claude', 'projects')
const TZ = 'Asia/Kolkata'
const dayOf = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: TZ })

function* jsonlFiles(dir) {
  let entries = []
  try { entries = readdirSync(dir) } catch { return }
  for (const name of entries) {
    const p = join(dir, name)
    let s
    try { s = statSync(p) } catch { continue }
    if (s.isDirectory()) yield* jsonlFiles(p)
    else if (name.endsWith('.jsonl')) yield p
  }
}

const seen = new Set()
const byDay = {}
for (const file of jsonlFiles(ROOT)) {
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.includes('"usage"')) continue
    let row
    try { row = JSON.parse(line) } catch { continue }
    const u = row?.message?.usage
    if (!u || !row.timestamp) continue
    const key = `${row.message.id}:${row.requestId ?? ''}`
    if (seen.has(key)) continue
    seen.add(key)
    const total = (u.input_tokens || 0) + (u.output_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0)
    const d = dayOf(row.timestamp)
    byDay[d] = (byDay[d] || 0) + total
  }
}

const today = dayOf(new Date().toISOString())
const month = today.slice(0, 7)
const monthTotal = Object.entries(byDay).filter(([d]) => d.startsWith(month)).reduce((a, [, n]) => a + n, 0)
const days = []
for (let i = 11; i >= 0; i--) {
  const d = dayOf(new Date(Date.now() - i * 86400000).toISOString())
  days.push({ date: d, total: byDay[d] || 0 })
}

const out = { updatedAt: new Date().toISOString(), month, monthTotal, days }
writeFileSync(new URL('../data/tokens.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')
console.log(`${month}: ${monthTotal.toLocaleString('en-IN')} tokens`)
