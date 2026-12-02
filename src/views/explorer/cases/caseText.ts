/* Case files: selection rules (from research/cases/README.md, hardcoded: the README is not in cases.json),
   case → group mapping, and a restorer for markdown whose line breaks were collapsed by the data build. */

export interface CaseFile { slug: string; file: string; markdown: string }

export interface Rule { n: number; slug: string; rule: string; basis: string; selected: string }
export const RULES: Rule[] = [
  { n: 1, slug: 'coca-cola-system', rule: 'Largest money shift after re-tracing (M1)', basis: 'Thesis US$m whose controlling owner differs from the thesis parent label',
    selected: 'Coca-Cola system (642.3 of 1,027.7 under AG Anadolu; 148.5 under MCS)' },
  { n: 2, slug: 'atlantic-grupa', rule: 'Most public channels reaching one group (M3–M10)', basis: 'Channel count in the firm × channel matrix; tie broken by thesis Tier 1 US$m',
    selected: 'Coca-Cola system (7) already taken → Atlantic Grupa (6; 293.1) ahead of Nestlé (6; 61.3)' },
  { n: 3, slug: 'pepsico-mexico', rule: 'Funding and litigation in the same group (M5)', basis: 'Number of C1 lawsuits',
    selected: 'PepsiCo Mexico (13 lawsuits; IFC-48820)' },
  { n: 4, slug: 'podravka', rule: 'Largest state ownership stake in a funded or litigating firm (M3)', basis: '% held by a state body in the funded entity itself',
    selected: 'Podravka (Republic of Croatia 25.5%, 27.3% in 2015)' },
  { n: 5, slug: 'pran-rfl', rule: 'Strongest upstream risk link from a funded plant (M6)', basis: 'Share of top suppliers flagged, by grade',
    selected: 'PRAN-RFL (top 10 of 59 palm-oil suppliers flagged EUDR + ILAB)' },
  { n: 6, slug: 'edita', rule: 'Clearest revolving-door case (M4)', basis: 'Office → firm role with dated office (grade A)',
    selected: 'Podravka already taken → Edita Food Industries' },
]
export const ruleFor = (slug: string) => RULES.find((r) => r.slug === slug) ?? null

/** Case slug → groups.json slug (PepsiCo is not one of the 82 funded groups). */
export const CASE_GROUP: Record<string, string | null> = {
  'coca-cola-system': 'coca-cola-system', 'atlantic-grupa': 'atlantic-grupa', 'pepsico-mexico': null,
  podravka: 'podravka', 'pran-rfl': 'pran-rfl-group', edita: 'edita-food-industries',
}

/* ------------------------------------------------------------------ markdown restoration */

/** Split a heading line from the body that followed it once line breaks are lost. */
function splitHeading(level: number, rest: string): [string, string] {
  let end = rest.length
  for (const rx of [/ \| /, / - /, / \*\*/, / \d+\. /, / @@CODE/]) { const m = rx.exec(rest); if (m && m.index < end) end = m.index }
  let head = rest.slice(0, end); let body = rest.slice(end)
  if (level >= 2) {
    // A sub-heading ends where a new capitalised sentence starts outside brackets ("Why this case The lenders…").
    let depth = 0
    for (let i = 1; i < head.length - 1; i++) {
      const c = head[i]
      if (c === '(') depth++
      else if (c === ')') depth--
      else if (c === ' ' && depth === 0 && /[a-z)]/.test(head[i - 1]) && /[A-Z]/.test(head[i + 1])) { body = head.slice(i) + body; head = head.slice(0, i); break }
    }
  }
  return [head.trim(), body.trim()]
}

function parseTable(b: string): [string[], string] {
  const pieces = b.split('|')
  let i = 1; const head: string[] = []
  while (i < pieces.length && pieces[i].trim() !== '') head.push(pieces[i++].trim())
  const n = head.length
  const rows = [head]
  while (i + n < pieces.length && pieces[i].trim() === '') {
    rows.push(pieces.slice(i + 1, i + 1 + n).map((c) => c.trim())); i += n + 1
  }
  return [rows.map((r) => `| ${r.join(' | ')} |`), pieces.slice(i).join('|')]
}

function splitParas(p: string): string[] {
  return p.split(/\s(?=\*\*[A-Z][^*]{0,40}:\*\*)/).map((x) => x.trim()).filter(Boolean)
}

function restoreBody(b: string): string[] {
  const out: string[] = []
  let s = b.trim()
  let guard = 0
  while (s && guard++ < 200) {
    if (s.startsWith('|')) { const [rows, rest] = parseTable(s); out.push(rows.join('\n')); s = rest.trim(); continue }
    const code = /^@@CODE\d+@@/.exec(s)
    if (code) { out.push(code[0]); s = s.slice(code[0].length).trim(); continue }
    const stop = (() => { const m = / @@CODE\d+@@| \|(?= )/.exec(s); return m ? m.index : s.length })()
    const chunk = s.slice(0, stop); s = s.slice(stop).trim()
    if (/^(-|\d+\.) /.test(chunk)) {
      const ordered = /^\d+\. /.test(chunk)
      const items = chunk.split(ordered ? /\s(?=\d+\. )/ : /\s(?=- )/).map((x) => x.trim())
      const last = items[items.length - 1]
      const tail = /\.\s(?=\*\*[A-Z][^*]{0,40}:\*\*)/.exec(last)
      if (tail) { items[items.length - 1] = last.slice(0, tail.index + 1); out.push(items.join('\n')); out.push(...splitParas(last.slice(tail.index + 2))) }
      else out.push(items.join('\n'))
    } else out.push(...splitParas(chunk))
  }
  return out
}

/** Best-effort line breaks for ASCII ownership sketches: a new line starts after ")" where the next statement opens. */
function restoreCode(c: string): string {
  return c.replace(/\)\s+(?=[A-Z][^→─]{0,60}─)/g, ')\n')
}

export function restoreMarkdown(src: string): { markdown: string; flattened: boolean } {
  let s = src.replace(/PRIVATE_PERSON_\d+/g, 'Private individual')
  if (s.includes('\n')) return { markdown: s, flattened: false }
  const codes: string[] = []
  s = s.replace(/```\s*([\s\S]*?)\s*```/g, (_m, c: string) => { codes.push(c); return ` @@CODE${codes.length - 1}@@ ` })
  const blocks: string[] = []
  for (const chunk of s.trim().split(/\s(?=#{1,4} )/)) {
    const h = /^(#{1,4}) ([\s\S]*)$/.exec(chunk)
    if (h) { const [head, body] = splitHeading(h[1].length, h[2]); blocks.push(`${h[1]} ${head}`, ...restoreBody(body)) }
    else blocks.push(...restoreBody(chunk))
  }
  const md = blocks.join('\n\n').replace(/@@CODE(\d+)@@/g, (_m, i: string) => '```\n' + restoreCode(codes[+i]) + '\n```')
  return { markdown: md, flattened: true }
}

export interface CaseSummary { title: string; number: string | null; thesisView: string | null }
export function summarise(md: string): CaseSummary {
  const h = /^#\s+(.+)$/m.exec(md)?.[1] ?? ''
  const m = /^Case\s+(\d+):\s*(.+)$/.exec(h)
  const tv = /\*\*Thesis view:\*\*\s*([^\n]+)/.exec(md)?.[1] ?? null
  return { title: m ? m[2] : h, number: m ? m[1] : null, thesisView: tv }
}
