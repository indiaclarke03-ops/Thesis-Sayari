import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import type { OwnershipEdge } from '../../data/types'
import { useUrlState } from '../../lib/urlState'
import { CiteThis } from '../../components/CiteThis'
import { Provenance } from '../../components/Provenance'
import { RankedSources } from './cases/RankedSources'
import { HOME_COUNTRIES, REGIONS, REGION_OF } from './cases/regions'
import './cases/coverage.css'

interface CoverageRow {
  country_iso3: string; n_sources: number; has_registry_with_shareholders: string; has_pep: string; pep_historic: string; has_trade: string
  trade_window: string; has_ip: string; has_procurement: string; has_asset_declarations: string; depth_tier: string; name: string
}
interface SourceTypeRow {
  country_iso3: string; source_type: string; n_sources: string; any_registry_with_shareholders: string; any_registry_with_directors: string
  queried: string; coverage_note: string
}
interface Coverage { countries: CoverageRow[]; by_source_type: SourceTypeRow[] }

const TYPES: { key: string; label: string }[] = [
  { key: 'company_data', label: 'Company registry' },
  { key: 'pep,_politician_&_public_servant_data', label: 'PEP' },
  { key: 'trade_data', label: 'Trade' },
  { key: 'regulatory_enforcement_data', label: 'Enforcement' },
  { key: 'sanctions_lists', label: 'Sanctions' },
  { key: 'taxpayer_data', label: 'Taxpayer' },
  { key: 'land_&_property_data', label: 'Land & property' },
  { key: 'intellectual_property_data', label: 'IP' },
  { key: 'government_procurement_data', label: 'Procurement' },
  { key: 'litigation_data', label: 'Litigation' },
]
const TIERS = ['deep', 'medium', 'thin', 'none'] as const
const TIER_TEXT: Record<string, string> = {
  deep: 'registry with shareholders + PEP source + trade data',
  medium: 'two of the three',
  thin: 'one of the three',
  none: 'none of the three',
}
/** Six ordered bins, one hue light → dark (ink mixed into paper). */
const BINS = [
  { lo: 0, hi: 0, label: '0', mix: 0 },
  { lo: 1, hi: 1, label: '1', mix: 14 },
  { lo: 2, hi: 2, label: '2', mix: 28 },
  { lo: 3, hi: 5, label: '3–5', mix: 44 },
  { lo: 6, hi: 10, label: '6–10', mix: 64 },
  { lo: 11, hi: Infinity, label: '11+', mix: 86 },
]
const bin = (n: number) => BINS.find((b) => n >= b.lo && n <= b.hi)!
const cellStyle = (n: number) => {
  const b = bin(n)
  return b.mix === 0 ? undefined : { background: `color-mix(in oklab, var(--ink) ${b.mix}%, var(--paper))`, color: b.mix >= 44 ? 'var(--paper)' : 'var(--ink)' }
}
const M0_SOURCE = { label: 'Sayari data-source catalogue (lookup_data_sources), one call per country', url: null, type: 'sayari' as const }
const yn = (v: string) => (v === 'Y' ? 'yes' : 'no')

type Tip = { x: number; y: number; c: CoverageRow; t: string; r: SourceTypeRow | null }

export function CoveragePage() {
  const { data: cov, error } = useData<Coverage>('coverage')
  const { data: ownership } = useData<OwnershipEdge[]>('ownership')
  const [view, setView] = useUrlState('view', 'heatmap')
  const [sort, setSort] = useUrlState('sort', 'tier')
  const [region, setRegion] = useUrlState('region')
  const [tier, setTier] = useUrlState('tier')
  const [tip, setTip] = useState<Tip | null>(null)
  const box = useRef<HTMLDivElement>(null)

  const cell = useMemo(() => {
    const m = new Map<string, SourceTypeRow>()
    for (const r of cov?.by_source_type ?? []) m.set(`${r.country_iso3}|${r.source_type}`, r)
    return m
  }, [cov])
  const rows = useMemo(() => {
    const rs = (cov?.countries ?? []).filter((c) => (!region || REGION_OF[c.country_iso3] === region) && (!tier || c.depth_tier === tier))
    const ti = (t: string) => TIERS.indexOf(t as (typeof TIERS)[number])
    return [...rs].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name)
      : sort === 'sources' ? b.n_sources - a.n_sources || a.name.localeCompare(b.name)
      : ti(a.depth_tier) - ti(b.depth_tier) || b.n_sources - a.n_sources || a.name.localeCompare(b.name))
  }, [cov, region, tier, sort])

  if (error) return <div className="page"><section className="section"><p role="alert">Could not load the coverage scan ({error}).</p></section></div>
  if (!cov) return <div className="page"><section className="section"><p aria-busy="true">Loading…</p></section></div>

  const all = cov.countries
  const thesis = all.filter((c) => !HOME_COUNTRIES.has(c.country_iso3))
  const tierCount = (t: string, set: CoverageRow[]) => set.filter((c) => c.depth_tier === t).length
  const zero = all.filter((c) => c.n_sources === 0)
  const one = all.filter((c) => c.n_sources === 1)
  const noSh = thesis.filter((c) => c.has_registry_with_shareholders === 'N')
  const noPep = all.filter((c) => c.has_pep === 'N')
  const hist = all.filter((c) => c.pep_historic === 'Y')
  const noTrade = all.filter((c) => c.has_trade === 'N')
  const assets = all.filter((c) => c.has_asset_declarations === 'Y')
  const own = ownership ?? []
  const noPct = own.filter((e) => e.pct == null).length
  const priv = own.filter((e) => e.parent_type === 'person_private').length
  const queried = cov.by_source_type[0]?.queried ?? '2026-12-02'
  const P = ({ extra }: { extra?: Record<string, string | number> }) => <Provenance grade="B" confidence="high" source={M0_SOURCE} date={queried} logId="M0 (research/modules/M0_summary.md)" extra={extra} />

  const at = (e: React.MouseEvent) => {
    const r = box.current!.getBoundingClientRect()
    return { x: Math.min(e.clientX - r.left + 14, r.width - 320), y: e.clientY - r.top + 14 }
  }
  const names = (cs: CoverageRow[]) => cs.map((c) => c.name).join(', ')

  return (
    <div className="page">
      <section className="section cv" aria-labelledby="cv-title">
        <span className="kicker">M0 · Coverage</span>
        <h1 id="cv-title" className="ct-title">What Sayari can and can’t see</h1>
        <p className="cs-key">Registry depth varies hugely: Sayari carries 147 country-specific sources for the United States and 36 for China, most countries have fewer than ten, and seven have none at all.</p>
        <p className="lede">
          Every finding on this site depends on which registries exist and which of them Sayari carries. That varies enormously by country.
          Before any firm was researched, Sayari’s source catalogue was read for all 94 thesis deal countries and 6 home countries.
          A count of findings across countries partly measures registry depth, not conduct: an empty result in Bangladesh or Kenya means “not visible”, not “not there”.
        </p>

        <RankedSources rows={all} />

        <div className="ct-stats cv-tiers" role="list">
          {TIERS.map((t) => (
            <div role="listitem" key={t} className={`cv-tier cv-tier--${t}`}>
              <b className="num">{tierCount(t, thesis)}<small> of {thesis.length}{tierCount(t, all) - tierCount(t, thesis) ? ` + ${tierCount(t, all) - tierCount(t, thesis)} home` : ''}</small></b>
              <span><strong className="cv-tier__name">{t[0].toUpperCase() + t.slice(1)}</strong>: {TIER_TEXT[t]}</span>
              <P extra={{ Tier: t }} />
            </div>
          ))}
        </div>
        <p className="ct-small">Thesis deal countries, with the six home countries (GBR, USA, LUX, CYP, SAU, ARE) shown separately. The tier is a blunt three-flag count:
          it does not weigh scope (listed companies only, founders only, five-month trade windows) or third-party resellers.</p>

        <div className="controls" role="group" aria-label="Filters">
          <div className="seg" role="group" aria-label="View">
            <button type="button" aria-pressed={view === 'heatmap'} onClick={() => setView('heatmap')}>Heatmap</button>
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button>
          </div>
          <label className="cv-field"><span>Sort</span>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="tier">Depth tier</option><option value="name">Country name</option><option value="sources">Number of sources</option>
            </select></label>
          <label className="cv-field"><span>Region</span>
            <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="">All regions</option>{REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select></label>
          <label className="cv-field"><span>Tier</span>
            <select className="input" value={tier} onChange={(e) => setTier(e.target.value)}>
              <option value="">All tiers</option>{TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select></label>
          <span className="muted cv-n num" aria-live="polite">{rows.length} of {all.length} countries</span>
        </div>

        <div className="cv-legend" aria-label="Legend">
          <span className="cv-legend__t">Country-specific sources of each type</span>
          <ol>{BINS.map((b) => <li key={b.label}><i className={b.mix === 0 ? 'is-zero' : ''} style={b.mix ? { background: `color-mix(in oklab, var(--ink) ${b.mix}%, var(--paper))` } : undefined} />{b.label}</li>)}</ol>
          <P />
        </div>

        <div className="cv-stage" ref={box} onMouseLeave={() => setTip(null)}>
          {rows.length === 0 ? <p className="nw-empty cv-empty">No country matches these filters.</p> : view === 'table' ? (
            <div className="tablewrap cv-tablewrap" tabIndex={0} role="region" aria-label="Coverage by country, table">
              <table className="table">
                <caption className="sr-only">Sayari coverage flags by country</caption>
                <thead><tr><th scope="col">Country</th><th scope="col">Tier</th><th scope="col">Sources</th><th scope="col">Registry with shareholders</th><th scope="col">PEP (historic)</th>
                  <th scope="col">Trade window</th><th scope="col">IP</th><th scope="col">Procurement</th><th scope="col">Asset declarations</th></tr></thead>
                <tbody>{rows.map((c) => (
                  <tr key={c.country_iso3}>
                    <th scope="row"><Link to={`/country/${c.country_iso3}`}>{c.name}</Link>{HOME_COUNTRIES.has(c.country_iso3) && <div className="ct-small">home country</div>}</th>
                    <td><span className={`cv-chip cv-chip--${c.depth_tier}`}>{c.depth_tier}</span></td>
                    <td className="num">{c.n_sources}<P extra={{ Country: c.name }} /></td>
                    <td>{yn(c.has_registry_with_shareholders)}</td>
                    <td>{yn(c.has_pep)}{c.has_pep === 'Y' && ` (${c.pep_historic === 'Y' ? 'historic too' : 'current only'})`}</td>
                    <td>{c.has_trade === 'Y' ? c.trade_window || 'yes' : 'none'}</td>
                    <td>{yn(c.has_ip)}</td><td>{yn(c.has_procurement)}</td><td>{yn(c.has_asset_declarations)}</td>
                  </tr>))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="tablewrap cv-heatwrap" tabIndex={0} role="region" aria-label="Coverage heatmap: country by source type">
              <table className="cv-heat">
                <caption className="sr-only">Number of country-specific Sayari sources, by country and source type. Each cell shows its count.</caption>
                <thead><tr>
                  <th scope="col" className="cv-heat__c">Country</th><th scope="col" className="cv-heat__tier">Tier</th><th scope="col" className="cv-heat__tot">All</th>
                  {TYPES.map((t) => <th scope="col" key={t.key} className="cv-heat__h"><span>{t.label}</span></th>)}
                </tr></thead>
                <tbody>{rows.map((c) => (
                  <tr key={c.country_iso3}>
                    <th scope="row" className="cv-heat__c"><Link to={`/country/${c.country_iso3}`}>{c.name}</Link></th>
                    <td className="cv-heat__tier"><span className={`cv-chip cv-chip--${c.depth_tier}`}>{c.depth_tier}</span></td>
                    <td className="cv-heat__tot num">{c.n_sources}</td>
                    {TYPES.map((t) => {
                      const r = cell.get(`${c.country_iso3}|${t.key}`) ?? null
                      const n = r ? Number(r.n_sources) || 0 : 0
                      return (
                        <td key={t.key} className={`cv-cell num${n === 0 ? ' is-zero' : ''}`} style={cellStyle(n)}
                            onMouseMove={(e) => setTip({ ...at(e), c, t: t.label, r })} onMouseLeave={() => setTip(null)}>
                          {n}
                        </td>
                      )
                    })}
                  </tr>))}
                </tbody>
              </table>
            </div>
          )}
          {tip && (
            <div className="nw-tip cv-tip" style={{ left: tip.x, top: tip.y }} role="status">
              <span className="ct-tip__money num">{tip.r ? Number(tip.r.n_sources) || 0 : 0} <small>{tip.t.toLowerCase()} source{(tip.r && Number(tip.r.n_sources) === 1) ? '' : 's'}</small></span>
              <b>{tip.c.name}</b>
              <span className="ct-tip__sub">Depth tier: {tip.c.depth_tier} · {tip.c.n_sources} country-specific sources in all</span>
              {tip.r && tip.t === 'Company registry' && <span>Shareholders: {yn(tip.r.any_registry_with_shareholders)} · directors: {yn(tip.r.any_registry_with_directors)}</span>}
              {tip.r?.coverage_note && <span className="cv-tip__note">{tip.r.coverage_note.length > 260 ? tip.r.coverage_note.slice(0, 259) + '…' : tip.r.coverage_note}</span>}
              <span className="ct-tip__prov">Sayari source catalogue, queried {tip.r?.queried ?? queried}</span>
            </div>
          )}
        </div>
        <p className="ct-small">Counts are Sayari’s <em>country-specific</em> sources only. Its multi-country datasets (global sanctions lists, adverse media, risk intelligence,
          other countries’ trade records naming these firms, offshore registries) are not counted, and they still reach firms in “none”-tier countries. A zero here means no domestic source, not no data.
          The United States’ 147 sources are inflated by state registries that give officers and agents, not shareholders.</p>

        <h2 className="cs-h2">The limits of registry data</h2>
        <div className="cv-limits">
          <div className="card">
            <h3>Countries with no public register in Sayari</h3>
            <p><b className="num">{zero.length}</b> countries return no country-specific source at all: {names(zero)}<P />. Another <b className="num">{one.length}</b> have exactly one<P />.
              China has 36. Where nothing domestic exists, ownership has to come from foreign-registered affiliates, trade counterparties or non-Sayari documents (grade B at best).</p>
          </div>
          <div className="card">
            <h3>Shareholders missing or partial</h3>
            <p><b className="num">{noSh.length}</b> of {thesis.length} thesis countries have no registry that carries shareholders<P />, including Bangladesh, Viet Nam, Kenya, Ghana, Ethiopia and,
              inside the EU, Finland and Greece (directors only). Where shareholder data exists it is often partial: gazette notices that record owners at formation, founders only,
              listed companies only, or third-party resellers. Romania’s gazette covers 2001–2008; Brazil’s data covers six states; Colombia’s five cities.</p>
          </div>
          <div className="card">
            <h3>Missing percentages</h3>
            <p>Of the {own.length} ownership links published on this site, <b className="num">{noPct}</b> carry no percentage
              <Provenance grade="B" confidence="high" source={{ label: 'public/data/ownership.json (this site)', url: null, type: 'sayari' }} logId="S011" />: the record shows that a company owns
              another, not how much. Such links are drawn without a share label and are never read as control on their own.</p>
          </div>
          <div className="card">
            <h3>Nominees and private holders</h3>
            <p>A registry names the legal holder of a share. That holder can be a nominee, a trustee or a holding company in another jurisdiction, and the record does not say
              who stands behind it. <b className="num">{priv}</b> published ownership links end at private individuals
              <Provenance grade="B" confidence="high" source={{ label: 'public/data/ownership.json (this site)', url: null, type: 'sayari' }} logId="S007" />; they are counted, never named.
              Offshore layers are flagged where the records show one.</p>
          </div>
          <div className="card">
            <h3>Office-holders</h3>
            <p>PEP sources are almost all legislature lists. <b className="num">{noPep.length}</b> countries have no PEP source at all<P />; only <b className="num">{hist.length}</b> cover
              former office-holders<P />, and only <b className="num">{assets.length}</b> carry asset or interest declarations ({names(assets)})<P />. Revolving-door links are therefore under-detected almost everywhere.</p>
          </div>
          <div className="card">
            <h3>Trade records</h3>
            <p><b className="num">{noTrade.length}</b> countries have no trade data<P />, among them Switzerland, South Africa, Egypt, Serbia, Saudi Arabia and the UAE.
              Most windows start in 2022–2023 and many are sea-borne only, so trade rows describe recent flows, not flows at the time of most thesis deals (2010–2025).</p>
          </div>
        </div>
        <p className="ct-small">Source: research/modules/M0_summary.md, research/m0_country_scores.csv and research/coverage_sources.csv; Sayari source catalogue queried {queried}.
          Shareholder and director flags are judged from Sayari’s one-paragraph source descriptions, not from sampled records. See also the <Link to="/method">method</Link>.</p>
        <CiteThis viewTitle="What Sayari can and can’t see" />
      </section>
    </div>
  )
}
