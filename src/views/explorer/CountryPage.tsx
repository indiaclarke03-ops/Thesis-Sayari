import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Group } from '../../data/types'
import { fmtUsd, useData } from '../../data/load'
import { Provenance } from '../../components/Provenance'
import { CiteThis } from '../../components/CiteThis'
import { Loading, M5_LABEL, NotFoundIn, SectionHead, type Body, type Country, type CoverageRow, type SourceTypeRow } from './parts/common'
import { YearBars } from './parts/YearBars'
import './explorer.css'

const COV_SRC = { label: 'Sayari data-source catalogue (lookup_data_sources)', url: null, type: 'sayari' as const }
const THESIS_SRC = { label: 'Thesis data (frozen 18 Nov 2026)', url: null, type: 'primary' as const }
const YN = (v: string | undefined) => (v === 'Y' ? 'yes' : v === 'N' ? 'no' : v || 'n/a')
const COV_FIELDS: [keyof CoverageRow, string][] = [
  ['has_registry_with_shareholders', 'Company registry with shareholders'], ['has_pep', 'PEP data'], ['pep_historic', 'Historic PEP data'],
  ['has_trade', 'Trade data'], ['has_ip', 'Trademark / IP data'], ['has_procurement', 'Procurement data'], ['has_asset_declarations', 'Asset declarations'],
]
const strengthClass = (s: string) => (s.startsWith('Binding') ? (s === 'Binding' ? 'is-binding' : 'is-binding-not') : 'is-voluntary')

function RegulationTimeline({ reg }: { reg: Country['regulation'] }) {
  const years = reg.map((r) => r.year).filter((y): y is number => y != null)
  const y0 = Math.min(2000, ...years), y1 = Math.max(2026, ...years)
  const x = (y: number) => ((y - y0) / (y1 - y0)) * 100
  const domains = [...new Set(reg.map((r) => r.domain))]
  const ticks = [] as number[]
  for (let t = Math.ceil(y0 / 5) * 5; t <= y1; t += 5) ticks.push(t)
  return (
    <figure className="rg">
      <ul className="rg-legend" aria-label="Legend">
        <li><span className="rg-dot is-binding" aria-hidden="true" /> Binding</li>
        <li><span className="rg-dot is-binding-not" aria-hidden="true" /> Binding, not yet in force or not implemented</li>
        <li><span className="rg-dot is-voluntary" aria-hidden="true" /> Voluntary</li>
      </ul>
      <div className="rg-rows" aria-hidden="true">
        {domains.map((d) => (
          <div key={d} className="rg-row">
            <span className="rg-label">{d}</span>
            <span className="rg-track">
              {reg.filter((r) => r.domain === d && r.year != null).map((r, i) => (
                <span key={i} className={`rg-dot ${strengthClass(r.strength)}`} style={{ left: `${x(r.year!)}%` }} title={`${d}: ${r.strength}, ${r.year}`}>
                  <span className="rg-yr num">{r.year}</span>
                </span>
              ))}
            </span>
          </div>
        ))}
        <div className="rg-row rg-axis"><span className="rg-label" /><span className="rg-track">{ticks.map((t) => <span key={t} className="rg-tick num" style={{ left: `${x(t)}%` }}>{t}</span>)}</span></div>
      </div>
      <details className="ex-details">
        <summary>Table view</summary>
        <div className="tablewrap">
          <table className="table">
            <thead><tr><th>Year</th><th>Domain</th><th>Strength</th><th>Ended</th></tr></thead>
            <tbody>{[...reg].sort((a, b) => (a.year ?? 0) - (b.year ?? 0)).map((r, i) => (
              <tr key={i}><td className="num">{r.year ?? 'n.d.'}</td><td>{r.domain}</td><td>{r.strength}</td><td className="num">{r.end ?? ''}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}

export function CountryPage() {
  const { iso3 = '' } = useParams()
  const { data: countries, error } = useData<Record<string, Country>>('countries')
  const { data: coverage } = useData<{ countries: CoverageRow[]; by_source_type: SourceTypeRow[] }>('coverage')
  const { data: groups } = useData<Group[]>('groups')
  const { data: bodies } = useData<Body[]>('bodies')
  const c = countries?.[iso3.toUpperCase()]
  const slugOf = useMemo(() => new Map((groups ?? []).map((g) => [g.parent, g.slug])), [groups])
  const bodySlug = useMemo(() => new Map((bodies ?? []).map((b) => [b.name, b.slug])), [bodies])
  const srcTypes = useMemo(() => (coverage?.by_source_type ?? []).filter((r) => r.country_iso3 === iso3.toUpperCase())
    .sort((a, b) => +b.n_sources - +a.n_sources), [coverage, iso3])

  if (!countries) return <Loading error={error} />
  if (!c) return <NotFoundIn what="country page" back={<Link to="/explorer">Back to the Explorer</Link>} />

  const cov = c.coverage
  const deals = [...c.deals].sort((a, b) => a.year - b.year)
  const lawClasses = [...c.lawsuits.reduce((m, l) => m.set(l.m5_class, (m.get(l.m5_class) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1])
  const binding = c.regulation.filter((r) => r.strength === 'Binding').length
  const gl = (n: string) => slugOf.get(n) ? <Link to={`/firm/${slugOf.get(n)}`}>{n}</Link> : <>{n}</>

  return (
    <div className="page ex">
      <section className="section ex-head" aria-labelledby="c-title">
        <span className="kicker"><Link to="/explorer">Explorer</Link> · Country · {c.iso3}</span>
        <h1 id="c-title" className="ct-title">{c.name}</h1>
        <p className="ex-lead">
          {deals.length ? `${deals.length} thesis deal${deals.length === 1 ? '' : 's'} went to ${c.groups.length} funded group${c.groups.length === 1 ? '' : 's'} here (${fmtUsd(deals.reduce((s, d) => s + d.usd_m, 0))}, a lower bound). `
            : 'No thesis deal was booked to this country. '}
          {binding > 0 ? `${binding} binding food-regulation measure${binding === 1 ? '' : 's'} on record` : 'No binding food-regulation measure on record'}
          {c.lawsuits.length ? `, and ${c.lawsuits.length} lawsuit${c.lawsuits.length === 1 ? '' : 's'} against food regulation.` : '.'}
          {cov ? ` Registry coverage: ${cov.depth_tier}.` : ''}
        </p>
        <p className="ex-note">What the registries can show here, the funded groups, the public bodies based here, and the regulation timeline.</p>
        <div className="ex-stats">
          <div className="ex-stat">
            <b>{cov ? cov.n_sources : 'n/a'}</b>
            <span>Sayari data sources for this country{cov && <>; coverage depth: {cov.depth_tier}</>}
              <Provenance grade="B" confidence="high" source={COV_SRC} logId="S001" date={srcTypes[0]?.queried} /></span>
          </div>
          <div className="ex-stat">
            <b className={deals.length ? 'ex-copper' : ''}>{deals.length}</b>
            <YearBars items={deals.map((d) => ({ year: d.year, v: d.usd_m }))} label="Thesis commitments by year, US$m 2024 prices" />
            <span>thesis Tier 1 deals to {c.groups.length} parent group{c.groups.length === 1 ? '' : 's'}
              <Provenance grade="A" confidence="high" source={THESIS_SRC} logId="thesis deals.json" /></span>
          </div>
          <div className="ex-stat">
            <b>{c.lawsuits.length}</b>
            <YearBars items={c.lawsuits.filter((l) => l.filed).map((l) => ({ year: l.filed!, v: 1 }))} label="Lawsuits by year filed" color="var(--ch-sued)" fmt={(v) => `${v} lawsuit${v === 1 ? '' : 's'}`} />
            <span>lawsuits against food regulation in the thesis data
              <Provenance grade="A" confidence="high" source={{ label: 'Thesis litigation data', url: null, type: 'primary' }} logId="S008" /></span>
          </div>
          <div className="ex-stat">
            <b>{c.trade_rows}</b>
            <span>trade rows touching this country (supplier or buyer relationships, not shipments)
              <Provenance grade="B" confidence="medium" source={{ label: 'Sayari, trade records', url: null, type: 'sayari' }} logId="S011" /></span>
          </div>
        </div>
      </section>

      <section className="ex-sec" aria-labelledby="s-cov">
        <SectionHead id="s-cov" kicker="M0" title="What the registries can see">
          Data available to the research for this country. Missing data here means a record cannot be checked, not that nothing exists. <Link to="/coverage">All countries →</Link>
        </SectionHead>
        {!cov ? <p className="ex-empty ex-empty--ns"><span className="ex-mark ex-mark--ns" aria-hidden="true" /> Coverage was not scored for this country.</p> : (
          <>
            <ul className="cov-grid">
              {COV_FIELDS.map(([k, label]) => (
                <li key={k} className={cov[k] === 'Y' ? 'is-y' : 'is-n'}>
                  <span className="cov-mark" aria-hidden="true">{cov[k] === 'Y' ? '✓' : '–'}</span>
                  <span>{label}<small>{YN(cov[k] as string)}{k === 'has_trade' && cov.trade_window ? ` · ${cov.trade_window}` : ''}</small></span>
                </li>
              ))}
            </ul>
            {srcTypes.length > 0 && (
              <div className="tablewrap">
                <table className="table">
                  <thead><tr><th>Source type</th><th className="r">Sources</th><th>Shareholders</th><th>Directors</th><th>Note</th></tr></thead>
                  <tbody>{srcTypes.map((r) => (
                    <tr key={r.source_type}><td>{r.source_type.replace(/,?_/g, ' ')}</td>
                      <td className="r num">{r.n_sources}<Provenance grade="B" confidence="high" source={COV_SRC} date={r.queried} logId="S001" /></td>
                      <td>{YN(r.any_registry_with_shareholders)}</td><td>{YN(r.any_registry_with_directors)}</td><td className="ex-sub">{r.coverage_note}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>

      <section className="ex-sec" aria-labelledby="s-funded">
        <SectionHead id="s-funded" kicker="Thesis money" title="Funded firms and deals">US$m, 2024 prices. Each deal is a thesis Tier 1 commitment.</SectionHead>
        {deals.length === 0 ? <p className="ex-empty">No thesis Tier 1 deal was booked to this country.</p> : (
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Year</th><th>Lender</th><th>Company</th><th>Parent group</th><th className="r">US$m</th></tr></thead>
              <tbody>{deals.map((d) => (
                <tr key={d.id}><td className="num">{d.year}</td><td>{d.lender}</td><td>{d.company}</td><td>{d.parent ? gl(d.parent) : 'n/a'}</td>
                  <td className="r num ex-copper">{d.usd_m.toFixed(1)}<Provenance grade="A" confidence="high" source={{ label: `Thesis data (${d.id})`, url: null, type: 'primary' }} date={d.year} logId="thesis deals.json" /></td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {c.groups.length > 0 && <p className="ex-small muted">Thesis money here is a lower bound: {fmtUsd(deals.reduce((s, d) => s + d.usd_m, 0))} across these deals (one kind of amount: thesis commitments).</p>}
      </section>

      <section className="ex-sec" aria-labelledby="s-bodies">
        <SectionHead id="s-bodies" kicker="M3 · M9" title="Public bodies here that reach funded groups" />
        {c.state_bodies.length === 0 ? <p className="ex-empty"><span className="ex-mark ex-mark--none" aria-hidden="true" /> No public body based here appears in the channel records (for the Tier A groups searched).</p> : (
          <ul className="ex-bodylist">{c.state_bodies.map((n) => <li key={n}>{bodySlug.get(n) ? <Link to={`/body/${bodySlug.get(n)}`}>{n}</Link> : n}</li>)}</ul>
        )}
      </section>

      <section className="ex-sec" aria-labelledby="s-reg">
        <SectionHead id="s-reg" kicker="Thesis" title="Food-regulation timeline">Year each measure was adopted, by domain.</SectionHead>
        {c.regulation.length === 0 ? <p className="ex-empty">No food-regulation measure for this country in the thesis regulation data.</p> : <RegulationTimeline reg={c.regulation} />}
      </section>

      <section className="ex-sec" aria-labelledby="s-law">
        <SectionHead id="s-law" kicker="M5" title="Lawsuits against food regulation" />
        {c.lawsuits.length > 0 && (
          <ul className="ex-classes" aria-label="Lawsuits by link to a funded group">
            {lawClasses.map(([k, n]) => <li key={k}><b className="num">{n}</b> {M5_LABEL[k] ?? k}</li>)}
          </ul>
        )}
        {c.lawsuits.length === 0 ? <p className="ex-empty">No lawsuit in the thesis litigation data was filed here.</p> : (
          <details className="ex-details" open={c.lawsuits.length <= 15}>
          <summary>{c.lawsuits.length > 15 ? `Show all ${c.lawsuits.length} lawsuits` : 'Lawsuits'}</summary>
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Filed</th><th>Plaintiff</th><th>Law challenged</th><th>Link to a funded group</th></tr></thead>
              <tbody>{[...c.lawsuits].sort((a, b) => (a.filed ?? 0) - (b.filed ?? 0)).map((l) => (
                <tr key={l.id}><td className="num">{l.filed ?? 'n.d.'}</td><td>{l.plaintiff}</td><td>{l.law}</td>
                  <td>{M5_LABEL[l.m5_class] ?? l.m5_class}<Provenance grade="A" confidence="high" source={{ label: 'Thesis litigation data', url: null, type: 'primary' }} date={l.filed} logId="S008" /></td></tr>
              ))}</tbody>
            </table>
          </div>
          </details>
        )}
      </section>

      <CiteThis viewTitle={`${c.name}: country page`} />
    </div>
  )
}
