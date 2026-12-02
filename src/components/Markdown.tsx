import { Fragment, type ReactNode } from 'react'

/** Minimal, safe Markdown renderer for the case files and findings (headings, paragraphs, lists, tables, code, bold, italic, links). No HTML passthrough. */
function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = []
  const rx = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0; let m: RegExpExecArray | null; let i = key
  while ((m = rx.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('**')) out.push(<strong key={i++}>{inline(t.slice(2, -2), i * 100)}</strong>)
    else if (t.startsWith('`')) out.push(<code key={i++}>{t.slice(1, -1)}</code>)
    else if (t.startsWith('[')) {
      const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!
      const safe = /^https?:\/\//.test(mm[2]) ? mm[2] : undefined
      out.push(safe ? <a key={i++} href={safe} target="_blank" rel="noreferrer">{mm[1]}</a> : <span key={i++}>{mm[1]}</span>)
    } else out.push(<em key={i++}>{inline(t.slice(1, -1), i * 100)}</em>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Markdown({ source, skipTitle = false }: { source: string; skipTitle?: boolean }) {
  const lines = source.replace(/\r/g, '').split('\n')
  const blocks: ReactNode[] = []
  let i = 0; let k = 0
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) {
      const buf: string[] = []; i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++; blocks.push(<pre key={k++} className="md-pre"><code>{buf.join('\n')}</code></pre>); continue
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(l)
    if (h) {
      i++
      if (skipTitle && h[1].length === 1) continue
      const lvl = Math.min(h[1].length + 1, 5)
      const Tag = (`h${lvl}`) as 'h2'
      blocks.push(<Tag key={k++} className="md-h">{inline(h[2])}</Tag>); continue
    }
    if (l.trim().startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells)
        i++
      }
      const [head, ...body] = rows
      blocks.push(
        <div key={k++} className="md-tablewrap" tabIndex={0} role="region" aria-label="Table">
          <table className="md-table"><thead><tr>{head.map((c, j) => <th key={j} scope="col">{inline(c)}</th>)}</tr></thead>
            <tbody>{body.map((r, ri) => <tr key={ri}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody></table>
        </div>)
      continue
    }
    if (/^\s*[-*]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) {
      const ordered = /^\s*\d+\.\s+/.test(l)
      const items: { text: string; depth: number }[] = []
      while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) {
        const depth = (/^(\s*)/.exec(lines[i])![1].length >= 2) ? 1 : 0
        items.push({ text: lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''), depth }); i++
      }
      const L = ordered ? 'ol' : 'ul'
      blocks.push(<L key={k++} className="md-list">{items.map((it, j) => <li key={j} className={it.depth ? 'md-sub' : undefined}>{inline(it.text)}</li>)}</L>)
      continue
    }
    if (l.startsWith('>')) {
      const buf: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''))
      blocks.push(<blockquote key={k++} className="md-quote">{inline(buf.join(' '))}</blockquote>); continue
    }
    const buf: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\||```|\s*[-*]\s|\s*\d+\.\s|>)/.test(lines[i])) buf.push(lines[i++])
    blocks.push(<p key={k++}>{inline(buf.join(' '))}</p>)
  }
  return <div className="md">{blocks.map((b, j) => <Fragment key={j}>{b}</Fragment>)}</div>
}
