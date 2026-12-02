import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { Group } from '../../data/types'
import { fmtUsd, useData } from '../../data/load'
import { useUrlState } from '../../lib/urlState'
import { CiteThis } from '../../components/CiteThis'
import { norm, type Body, type Country } from './parts/common'
import './explorer.css'

const TILES = [
  { to: '/matrix', t: 'Firm × channel matrix', d: 'Which public channels reach each funded group: found, searched and none, or not searched.' },
  { to: '/network', t: 'Network', d: 'Lenders, owners, funds, courts and suppliers as one graph with typed links.' },
  { to: '/records', t: 'Records table', d: 'Every record with its unit, grade, confidence and source. Filter and download.' },
  { to: '/coverage', t: 'What Sayari can see', d: 'Registry coverage by country and source type: where a record can and cannot be checked.' },
  { to: '/cases', t: 'Case files', d: 'Six long-form dossiers chosen by stated rules.' },
]

type Hit = { kind: 'Firm' | 'Public body' | 'Country'; label: string; to: string; note: string }

export function ExplorerIndex() {
  const { data: groups } = useData<Group[]>('groups')
  const { data: bodies } = useData<Body[]>('bodies')
  const { data: countries } = useData<Record<string, Country>>('countries')
  const [q, setQ] = useUrlState('q')

  const all = useMemo<Hit[]>(() => [
    ...(groups ?? []).map((g) => ({ kind: 'Firm' as const, label: g.parent, to: `/firm/${g.slug}`, note: `Tier ${g.tier} · ${fmtUsd(g.t1)} thesis money · ${g.iso3s.join(', ') || 'regional'}` })),
    ...(bodies ?? []).map((b) => ({ kind: 'Public body' as const, label: b.name, to: `/body/${b.slug}`, note: `${b.n_groups} group${b.n_groups === 1 ? '' : 's'} reached · ${b.countries.join(', ')}` })),
    ...Object.values(countries ?? {}).map((c) => ({ kind: 'Country' as const, label: c.name, to: `/country/${c.iso3}`, note: `${c.iso3} · ${c.deals.length} thesis deal${c.deals.length === 1 ? '' : 's'}` })),
  ], [groups, bodies, countries])

  const hits = useMemo(() => {
    const n = norm(q)
    if (!n) return []
    return all.filter((h) => norm(h.label).includes(n) || norm(h.to.split('/').pop() ?? '') === n)
      .sort((a, b) => +norm(b.label).startsWith(n) - +norm(a.label).startsWith(n) || a.label.localeCompare(b.label)).slice(0, 30)
  }, [all, q])

  const topFirms = useMemo(() => (groups ?? []).filter((g) => g.tier === 'A').sort((a, b) => b.t1 - a.t1).slice(0, 12), [groups])

  return (
    <div className="page ex">
      <section className="section" aria-labelledby="exi-title">
        <span className="kicker">Explorer</span>
        <h1 id="exi-title" className="ct-title">Look up a firm, a public body or a country</h1>
        <p className="lede">
          {groups?.length ?? 82} funded parent groups, {bodies?.length ?? 96} public bodies and {Object.keys(countries ?? {}).length || 101} countries, each with its own page.
          Every number carries an ⓘ with its source, record date, grade and confidence.
        </p>

        <div className="exi-search" role="search">
          <label htmlFor="exi-q" className="kicker">Search</label>
          <input id="exi-q" className="input exi-input" type="search" value={q} autoComplete="off" placeholder="e.g. Coca-Cola, EBRD, Mexico, TUR"
            onChange={(e) => setQ(e.target.value)} aria-describedby="exi-count" />
          <span id="exi-count" className="muted ex-small" role="status">{q ? `${hits.length}${hits.length === 30 ? '+' : ''} match${hits.length === 1 ? '' : 'es'}` : ''}</span>
        </div>
        {q && (
          hits.length ? (
            <ul className="exi-hits">
              {hits.map((h) => (
                <li key={h.to}><Link to={h.to}><span className="exi-kind">{h.kind}</span><b>{h.label}</b><small>{h.note}</small></Link></li>
              ))}
            </ul>
          ) : <p className="ex-empty">Nothing matches “{q}”. The Explorer covers the 82 thesis-funded groups, the public bodies linked to them and the countries in the data.</p>
        )}

        <nav className="exi-tiles" aria-label="Explorer views">
          {TILES.map((t) => <Link key={t.to} to={t.to} className="exi-tile"><b>{t.t} →</b><span>{t.d}</span></Link>)}
        </nav>
      </section>

      <section className="ex-sec" aria-labelledby="exi-read">
        <h2 id="exi-read" className="exi-h2">How to read these pages</h2>
        <dl className="exi-read">
          <dt>Grade A · B</dt>
          <dd>A is a primary record from its official publisher (an annual report, a registry filing, a lender’s disclosure). B is a relationship in Sayari’s corporate graph or a reputable secondary source.</dd>
          <dt>Confidence</dt>
          <dd>How sure the match is that the record concerns the same legal entity: high or medium. Only high- and medium-confidence matches count in any number here.</dd>
          <dt>Units are never added</dt>
          <dd>A loan, an equity stake, a tax incentive and an ownership share are different things. Each amount appears in its own unit, and summaries across channels are counts of channels, not sums of money.</dd>
          <dt>Searched vs not searched</dt>
          <dd>“Not found in the sources searched” is not the same as none. Tier A groups were searched in every module; Tier B groups for ownership, state links, officials and risk flags only.</dd>
          <dt>Thesis money</dt>
          <dd>Copper marks the thesis’s development-bank commitments: at least US$6.43bn (a lower bound) in 2024 prices.</dd>
          <dt>A link is not wrongdoing</dt>
          <dd>These pages describe what records show. A shared owner, a public office-holder on a board or a risk flag is a fact to weigh, not a finding of misconduct. Private individuals are counted, never named.</dd>
        </dl>
      </section>

      {topFirms.length > 0 && (
        <section className="ex-sec" aria-labelledby="exi-top">
          <h2 id="exi-top" className="exi-h2">Largest Tier A groups by thesis money</h2>
          <ul className="exi-firms">
            {topFirms.map((g) => (
              <li key={g.slug}><Link to={`/firm/${g.slug}`}><b>{g.parent}</b><span className="num ex-copper">{fmtUsd(g.t1)}</span>
                <small>{g.channel_count ?? 0} of 8 channels</small></Link></li>
            ))}
          </ul>
        </section>
      )}
      <CiteThis viewTitle="Explorer" />
    </div>
  )
}
