import { useMemo, useRef, useState } from 'react'
import { useData } from '../../data/load'
import type { Source } from '../../data/types'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, src, useTip, ViewToggle } from './common'

interface Flag { entity: string; group: string | null; flag: string; category: string; definition: string; grade: string; confidence: string; source: Source }

/** The research files use many fine-grained category labels; the story groups them into readable buckets. Rows that record a clean screen are counted separately. */
const BUCKETS: { key: string; label: string; test: RegExp }[] = [
  { key: 'labour', label: 'Forced or child labour goods (trade-based)', test: /forced|child|supply_chain/i },
  { key: 'state', label: 'State-owned enterprise links', test: /state_/i },
  { key: 'reg', label: 'Regulatory action (entity or owner)', test: /regulatory|^network$/i },
  { key: 'ctx', label: 'Country context (AML and governance indices)', test: /country_context|jurisdiction/i },
  { key: 'shell', label: 'Shell-company indicators (shared address, mass registration)', test: /shell/i },
  { key: 'export', label: 'Export controls and high-risk procurement', test: /export_controls|procurement_/i },
  { key: 'sanc', label: 'Sanctions lists and sanctions-adjacent links', test: /sanction/i },
  { key: 'pep', label: 'One hop from a politically exposed person', test: /political/i },
  { key: 'env', label: 'Environmental (EUDR commodity risk)', test: /environmental$|environmental_risk|EUDR/i },
  { key: 'media', label: 'Adverse media and ESG controversy', test: /adverse|reputational/i },
  { key: 'other', label: 'Other records (accountability complaint, insolvency)', test: /other|complaint/i },
]
const isClean = (f: Flag) => /^(integrity|none|debarment|debarment_and_reputational)$/.test(f.category)
const clean = (d: string) => d.replace(/^"+|"+$/g, '').trim()

export function ChIntegrity() {
  const { data: flags } = useData<Flag[]>('flags')
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const { buckets, screens } = useMemo(() => {
    if (!flags) return { buckets: [], screens: 0 }
    const hits = flags.filter((f) => !isClean(f))
    const out = BUCKETS.map((b) => {
      const rs = hits.filter((f) => b.test.test(f.category))
      const defs = new Map<string, number>()
      for (const r of rs) { const d = clean(r.definition || ''); if (d.length > 20 && !/^\(/.test(d)) defs.set(d, (defs.get(d) ?? 0) + 1) }
      const def = [...defs.entries()].sort((a, c) => c[1] - a[1] || c[0].length - a[0].length)[0]?.[0] ?? ''
      return { ...b, n: rs.length, groups: new Set(rs.map((r) => r.group)).size, def, rows: rs }
    }).filter((b) => b.n > 0)
    // assign each row to its first matching bucket only
    const seen = new Set<Flag>()
    for (const b of out) { b.rows = b.rows.filter((r) => !seen.has(r)); b.rows.forEach((r) => seen.add(r)); b.n = b.rows.length; b.groups = new Set(b.rows.map((r) => r.group)).size }
    return { buckets: out.filter((b) => b.n > 0).sort((a, b) => b.n - a.n), screens: flags.filter(isClean).length }
  }, [flags])
  const max = Math.max(1, ...buckets.map((b) => b.n))
  return (
    <Chapter n={8} kicker="Integrity" title={<>Across {flags ? buckets.reduce((s, b) => s + b.n, 0) : '…'} risk-flag records, <Hl c="var(--risk)">no World Bank, EBRD or IDB debarment</Hl> was found on a matched entity.</>}
      deeper={[{ to: '/records', label: 'All flag records' }, { to: '/method', label: 'How flags were screened' }]}>
      <Prose>
        <p>Current or former, in the sources searched: “not found” is not “none”.
          <Provenance grade="B" confidence="high" source={src('Sayari risk screening (check_watchlist, depth 2)', 'sayari')} logId="S010 (M8)" /></p>
        <p>The flags that do appear are mostly about where a firm trades and who it trades with: suppliers on the US Labor Department’s goods lists, links one hop from a state-owned
          enterprise, country-level indices. A flag is reported as “flagged by [source] for [category]”, never as a finding of conduct. Separately, IFC’s own accountability office handled a 2013
          pollution and noise complaint at PNS de Colombia’s Cajicá plant, closed by mediated agreement in 2023.</p>
      </Prose>
      <figure className="st-fig" aria-labelledby="flags-cap">
        <div className="st-fighead">
          <h3 id="flags-cap" className="st-h3">Flag records on funded groups and their entities, by category</h3>
          <ViewToggle mode={mode} set={setMode} label="Flags by category" />
        </div>
        {mode === 'chart' ? (
          <div className="st-flags" ref={box}>
            <div className="st-flagrow st-flagrow--zero">
              <div className="st-flagrow__sum">
                <span className="st-flagrow__label st-flagrow__label--plain"><b>Lender debarment</b> (World Bank, EBRD, IDB)</span>
                <span className="st-flagrow__track"><i className="st-zero" aria-hidden="true" /></span>
                <span className="st-flagrow__val num">0<small> · not found</small></span>
              </div>
            </div>
            {buckets.map((b) => (
              <details key={b.key} className="st-flagrow">
                <summary {...bind(<><b className="num">{b.n} flag records</b><span>{b.label}</span><span className="st-tip__sub">{b.groups} group{b.groups > 1 ? 's' : ''}</span></>)} tabIndex={undefined}>
                  <span className="st-flagrow__label">{b.label}</span>
                  <span className="st-flagrow__track"><i style={{ width: `${(b.n / max) * 100}%` }} /></span>
                  <span className="st-flagrow__val num">{b.n}<small> · {b.groups} group{b.groups > 1 ? 's' : ''}</small></span>
                </summary>
                {b.def && <blockquote className="st-def">“{b.def}”</blockquote>}
              </details>
            ))}
            {layer}
          </div>
        ) : (
          <div className="tablewrap st-tall" tabIndex={0} role="region" aria-label="Flags by category, table">
            <table className="table">
              <thead><tr><th scope="col">Category</th><th scope="col">Flag records</th><th scope="col">Groups</th><th scope="col">Definition (quoted)</th></tr></thead>
              <tbody>{buckets.map((b) => <tr key={b.key}><td>{b.label}</td><td className="num">{b.n}</td><td className="num">{b.groups}</td><td>{b.def ? `“${b.def}”` : '—'}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        <p className="st-cap">Open a category for its definition, quoted from the source’s risk catalogue. {screens} further screening rows returned no sanctions, regulatory or debarment flag.
          Counts are flag records, not firms or incidents; one entity can carry several.
          <Provenance grade="B" confidence="medium" source={src('research/all_flags.csv', 'sayari')} logId="S010 (M8)" extra={{ Note: 'categories grouped for reading; raw categories in the records table' }} /></p>
      </figure>
    </Chapter>
  )
}
