import { useMemo, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { ChannelRecord, Deal, Group, Lawsuit, OwnershipEdge } from '../../data/types'
import { fmtUsd, useData } from '../../data/load'
import { CHANNELS } from '../../lib/channels'
import { Provenance } from '../../components/Provenance'
import { CiteThis } from '../../components/CiteThis'
import {
  Empty, lc, LITIGANT_ALIAS, channelStateOf, cleanQuote, Loading, M5_LABEL, NotFoundIn, RECORD_CHANNEL, SectionHead, amountLabel, caseSlug, fmtAmount, norm,
  safeUrl, searched, unitsText, type Atlas, type Brand, type Flag, type Module, type Person, type StateLink, type Trade,
} from './parts/common'
import { CellMark, STATE_TEXT } from './parts/CellMark'
import { YearBars } from './parts/YearBars'
import './explorer.css'

const THESIS_SRC = { label: 'Thesis data (frozen 18 Nov 2026)', url: null, type: 'primary' as const }
const COI_TEXT: Record<number, string> = {
  0: 'no conflict-of-interest evidence found in the thesis sources',
  1: 'weak or indirect evidence of a conflict of interest',
  2: 'documented opposition to a food-policy measure, directly or through an industry association',
  3: 'went to court against a food regulation',
}

/* ------------------------------------------------------------------ ownership chain */
type UEdge = OwnershipEdge & { deals: string[] }
function OwnershipTree({ edges }: { edges: OwnershipEdge[] }) {
  // The same chain is often recorded once per deal: de-duplicate before drawing.
  const byChild = useMemo(() => {
    const u = new Map<string, UEdge>()
    for (const e of edges) {
      const k = `${e.child}|${e.parent}|${e.pct ?? ''}`
      const prev = u.get(k)
      if (prev) { if (e.deal_id && !prev.deals.includes(e.deal_id)) prev.deals.push(e.deal_id) }
      else u.set(k, { ...e, deals: e.deal_id ? [e.deal_id] : [] })
    }
    const m = new Map<string, UEdge[]>()
    for (const e of u.values()) m.set(e.child, [...(m.get(e.child) ?? []), e])
    for (const l of m.values()) l.sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1))
    return m
  }, [edges])
  const parents = new Set([...byChild.values()].flat().map((e) => e.parent))
  const roots = [...byChild.keys()].filter((c) => !parents.has(c))
  const rootList = roots.length ? roots : [...byChild.keys()].slice(0, 1)

  const render = (name: string, seen: Set<string>, depth: number): ReactNode => {
    const list = byChild.get(name)
    if (!list || seen.has(name) || depth > 7) return null
    const next = new Set(seen).add(name)
    return (
      <ul className="own-list">
        {list.map((e) => (
          <li key={e.parent + e.pct}>
            <div className={`own-edge${e.offshore ? ' is-off' : ''}${e.parent_type === 'person_private' ? ' is-person' : ''}`}>
              <span className="own-pct num">{e.pct != null ? `${e.pct}%` : 'share n/d'}</span>
              <span className="own-name">{e.parent}</span>
              <span className="own-meta">
                {e.jurisdiction && <Link to={`/country/${e.jurisdiction}`} className="own-iso">{e.jurisdiction}</Link>}
                {e.offshore && <span className="own-flag">offshore layer</span>}
                {e.parent_type === 'person_private' && <span className="own-note">counted, not named</span>}
                {e.parent_type === 'state_body' && <span className="own-note">state body</span>}
                {e.as_of && !/not given/i.test(e.as_of) && <span className="own-date">as of {e.as_of}</span>}
                <Provenance grade={e.grade} confidence={e.confidence} source={e.source} date={e.as_of} logId="S004"
                  extra={{ Hop: e.hop, Deals: e.deals.join(', ') || 'group-level' }} />
              </span>
            </div>
            {render(e.parent, next, depth + 1)}
          </li>
        ))}
      </ul>
    )
  }
  return (
    <div className="own">
      {rootList.map((r) => (
        <div key={r} className="own-root">
          <div className="own-borrower"><span className="kicker">Funded entity</span><b>{r}</b></div>
          {render(r, new Set(), 0)}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ page */
export function FirmPage() {
  const { slug = '' } = useParams()
  const { data: groups, error } = useData<Group[]>('groups')
  const { data: deals } = useData<Deal[]>('deals')
  const { data: ownership } = useData<OwnershipEdge[]>('ownership')
  const { data: atlas } = useData<Atlas[]>('atlas')
  const { data: brands } = useData<Brand[]>('brands')
  const { data: channels } = useData<{ records: ChannelRecord[] }>('channels')
  const { data: state } = useData<StateLink[]>('state')
  const { data: flags } = useData<Flag[]>('flags')
  const { data: people } = useData<Person[]>('people')
  const { data: litigation } = useData<Lawsuit[]>('litigation')
  const { data: trade } = useData<Trade[]>('trade')
  const { data: meta } = useData<any>('meta')

  const g = groups?.find((x) => x.slug === slug)
  const P = g?.parent ?? ''
  const d = useMemo(() => (deals ?? []).filter((x) => x.group_slug === slug).sort((a, b) => a.year - b.year), [deals, slug])
  const own = useMemo(() => (ownership ?? []).filter((x) => x.group === P), [ownership, P])
  const at = useMemo(() => (atlas ?? []).filter((x) => x.group === P), [atlas, P])
  const br = useMemo(() => (brands ?? []).filter((x) => x.group === P), [brands, P])
  const ch = useMemo(() => (channels?.records ?? []).filter((x) => x.group === P), [channels, P])
  const st = useMemo(() => (state ?? []).filter((x) => x.group === P), [state, P])
  const fl = useMemo(() => (flags ?? []).filter((x) => x.group === P), [flags, P])
  const pp = useMemo(() => (people ?? []).filter((x) => x.group_slug === slug), [people, slug])
  const tr = useMemo(() => (trade ?? []).filter((x) => x.group === P), [trade, P])
  const law = useMemo(() => (litigation ?? []).filter((l) => {
    if (l.thesis_parent && l.thesis_parent === P) return true
    const lp = l.litigant_parent_display
    return !!lp && l.m5_class === 'C1_common_control' && (norm(lp) === norm(P) || LITIGANT_ALIAS[norm(lp)] === P)
  }).sort((a, b) => (a.filed ?? 0) - (b.filed ?? 0)), [litigation, P])

  if (!groups) return <Loading error={error} />
  if (!g) return <NotFoundIn what="firm dossier" back={<Link to="/explorer">Back to the Explorer</Link>} />

  const tier = g.tier
  const empty = (m: Module, what: string) => <Empty state={searched(tier, m) ? 'none' : 'not_searched'} what={what} />
  const atlasByCountry = [...at.reduce((m, a) => m.set(a.country, [...(m.get(a.country) ?? []), a]), new Map<string, Atlas[]>())]
    .sort((a, b) => b[1].length - a[1].length)
  const chByType = [...ch.reduce((m, r) => m.set(r.amount_type, [...(m.get(r.amount_type) ?? []), r]), new Map<string, ChannelRecord[]>())]
    .sort((a, b) => b[1].length - a[1].length)
  const flagHits = fl.filter((f) => f.category !== 'none')
  const flagNone = fl.filter((f) => f.category === 'none')
  const tradeUp = tr.filter((t) => t.direction === 'upstream' && t.result === 'record')
  const tradeDown = tr.filter((t) => t.direction === 'downstream' && t.result === 'record')
  const tradeNone = tr.filter((t) => t.result !== 'record')
  const cs = caseSlug(g.case_file)
  const pct = (x: number) => `${(x * 100).toFixed(1)}%`
  const others = CHANNELS.filter((c) => c.key !== 'thesis_dfi' && channelStateOf(g as never, c.key, state) === 'found')
  const lenders = Object.keys(g.lenders)
  const yrs = d.length ? (d[0].year === d[d.length - 1].year ? `${d[0].year}` : `${d[0].year}–${d[d.length - 1].year}`) : ''
  const lead = `${g.parent} received at least ${fmtUsd(g.t1)} in thesis development-bank commitments (${lenders.join(', ')}; ${g.n_t1} deal${g.n_t1 === 1 ? '' : 's'}${yrs ? `, ${yrs}` : ''}). `
    + (g.channels
      ? (others.length ? `Records show ${others.length} other public channel${others.length === 1 ? '' : 's'} reaching the group${others.length <= 2 ? ` (${others.map((c) => lc(c.label)).join(', ')})` : ''}`
        : 'No other public channel was found in the sources searched')
      : (others.length ? `State-link records show ${others.length} other public channel${others.length === 1 ? '' : 's'} (${others.map((c) => lc(c.label)).join(', ')}); the remaining channels were not searched for this Tier B group`
        : 'No state or fund shareholding was found in the sources searched; the remaining channels were not searched for this Tier B group'))
    + (law.length ? `, and ${law.length} lawsuit${law.length === 1 ? '' : 's'} against food regulation linked to it.` : '.')
  const chState = (k: string) => channelStateOf(g as never, k, state)

  return (
    <div className="page ex">
      <section className="section ex-head" aria-labelledby="firm-title">
        <span className="kicker"><Link to="/explorer">Explorer</Link> · Firm dossier · Tier {tier}</span>
        <h1 id="firm-title" className="ct-title">{g.parent}</h1>
        <p className="ex-lead">{lead}</p>
        <p className="ex-note">
          Everything below is a record of a relationship, with its source; a link is not evidence of wrongdoing.
          {tier === 'B' && ' Tier B groups were researched for ownership, state links, officials and risk flags only; each section says where a module was not searched.'}
        </p>

        <div className="ex-stats">
          <div className="ex-stat ex-stat--thesis">
            <b>{fmtUsd(g.t1)}</b>
            <YearBars items={d.map((x) => ({ year: x.year, v: x.t1 }))} label="Thesis commitments by year, US$m 2024 prices" />
            <span>thesis DFI commitments by year, 2024 prices, {g.n_t1} deal{g.n_t1 === 1 ? '' : 's'}; a lower bound
              <Provenance grade="A" confidence="high" source={THESIS_SRC} logId="thesis firms.json"
                extra={{ Lenders: Object.entries(g.lenders).map(([k, v]) => `${k} ${fmtUsd(v)}`).join(' · ') }} /></span>
          </div>
          <div className="ex-stat">
            <b>{g.channel_count != null ? <>{g.channel_count}<small> of 8</small></> : <>{others.length + 1}<small> of 4 searched</small></>}</b>
            <span className="ex-strip" aria-hidden="true">{CHANNELS.map((c) => <span key={c.key} title={`${c.label}: ${STATE_TEXT[chState(c.key)]}`}><CellMark state={chState(c.key)} color={c.color} /></span>)}</span>
            <span>public channels with a record (a count, not a sum){g.channel_count == null && '; Tier B: thesis money and the three shareholding channels only'}
              <Provenance grade="B" confidence="high" source={{ label: 'research/channel_matrix.csv', url: null, type: 'primary' }} logId="S010" /></span>
          </div>
          <div className="ex-stat">
            <b>{g.coi_grade ?? 'n/a'}<small> of 3</small></b>
            <span>thesis conflict-of-interest grade
              <Provenance grade="A" confidence="high" source={THESIS_SRC} logId="thesis firms.json" /></span>
          </div>
          <div className="ex-stat">
            <b className="ex-stat__small">{g.iso3s.length ? g.iso3s.map((c, i) => <span key={c}>{i > 0 && ' '}<Link to={`/country/${c}`}>{c}</Link></span>) : 'regional'}</b>
            <span>countries of the funded deals
              <Provenance grade="A" confidence="high" source={THESIS_SRC} logId="thesis deals.json" /></span>
          </div>
        </div>
        {cs && <p className="ex-casefile">There is a long-form case file on this group: <Link to={`/case/${cs}`}>read the case file →</Link></p>}
        <nav className="ex-toc" aria-label="On this page">
          {[['deals', 'Deals'], ['ownership', 'Ownership'], ['atlas', 'Subsidiaries'], ['brands', 'Brands'], ['channels', 'Public channels'],
            ['officials', 'Officials'], ['flags', 'Risk flags'], ['lawsuits', 'Lawsuits'], ['trade', 'Trade'], ['coi', 'Thesis grade']].map(([id, t]) => (
            <a key={id} href={`#/firm/${slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(`s-${id}`)?.scrollIntoView({ block: 'start' }) }}>{t}</a>
          ))}
        </nav>
      </section>

      {/* ---------------------------------------------------------- deals */}
      <section className="ex-sec" aria-labelledby="s-deals">
        <SectionHead id="s-deals" kicker="Thesis money" title="Development-bank deals">
          Thesis Tier 1 deals (US$m, 2024 prices). The retrace columns show who controls the borrower, from corporate-registry records.
        </SectionHead>
        {d.length === 0 ? <p className="ex-empty">No thesis Tier 1 deal rows are attached to this group.</p> : (
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Lender</th><th>Year</th><th>Company (as in the thesis)</th><th className="r">US$m</th><th>Retraced controlling parent</th><th>Borrower type</th><th>Offshore layer</th></tr></thead>
              <tbody>
                {d.map((x) => (
                  <tr key={x.id}>
                    <td>{x.lender}</td>
                    <td className="num">{x.year}</td>
                    <td>{x.company}<div className="ex-sub">{x.iso3 ? <Link to={`/country/${x.iso3}`}>{x.country}</Link> : x.country}</div></td>
                    <td className="r num ex-copper">{x.t1.toFixed(1)}
                      <Provenance grade="A" confidence="high" source={{ label: `Thesis data (${x.id})`, url: safeUrl(x.source_url), type: 'primary' }} date={x.year} logId="thesis deals.json" extra={{ Measure: x.measure }} /></td>
                    {x.retrace ? (
                      <>
                        <td>{x.retrace.controlling_parent}<Provenance grade={x.retrace.grade} confidence={x.retrace.confidence} source={x.retrace.source} logId="S004" extra={{ 'Same as thesis parent': x.retrace.same_as_thesis }} /></td>
                        <td>{x.retrace.borrower_type.replace(/_/g, ' ')}</td>
                        <td>{x.retrace.offshore_layer ? <span className="own-flag">yes: {x.retrace.offshore_jurisdictions.join(', ')}</span> : 'no'}</td>
                      </>
                    ) : <td colSpan={3} className="muted">not retraced</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------- ownership */}
      <section className="ex-sec" aria-labelledby="s-ownership">
        <SectionHead id="s-ownership" kicker="M1" title="Ownership chain">
          From the funded entity up to its owners, hop by hop, with the share held and the date of the record. Private individuals appear only as counts.
          {' '}<span className="own-flag">offshore layer</span> marks a holding jurisdiction in the chain.
        </SectionHead>
        {own.length ? <OwnershipTree edges={own} /> : empty('M1', 'ownership records')}
      </section>

      {/* ---------------------------------------------------------- atlas */}
      <section className="ex-sec" aria-labelledby="s-atlas">
        <SectionHead id="s-atlas" kicker="M2" title="Subsidiaries by country">
          {at.length > 0 && <>{at.length} entities in {atlasByCountry.length} countries.<Provenance grade="B" confidence="high" source={{ label: 'research/all_atlas_entities.csv', url: null, type: 'primary' }} logId="S005" /></>}
        </SectionHead>
        {at.length === 0 ? empty('M2', 'subsidiary records') : (
          <div className="atl">
            {atlasByCountry.map(([c, list]) => (
              <details key={c} className="atl-c" open={atlasByCountry.length <= 4}>
                <summary>{c} <span className="num muted">{list.length}</span></summary>
                <p className="muted" style={{ margin: '.2rem 0' }}><Link to={`/country/${c}`}>Country page: {c} →</Link></p>
                <ul>
                  {list.map((a, i) => (
                    <li key={i}>{a.name} <span className="muted">· {a.relation.replace(/_/g, ' ')}{a.kind ? `, ${a.kind.replace(/_/g, ' ')}` : ''}{a.pct != null ? `, ${a.pct}%` : ''}</span>
                      <Provenance grade={a.grade} confidence={a.confidence} source={a.source} date={a.as_of} logId="S005" /></li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------- brands */}
      <section className="ex-sec" aria-labelledby="s-brands">
        <SectionHead id="s-brands" kicker="M2" title="Brands and trademark owners" />
        {br.length === 0 ? empty('M2', 'brand records') : (
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Brand</th><th>Trademark owner</th><th>Owner in this group?</th><th>Registry</th><th>Year</th></tr></thead>
              <tbody>{br.map((b, i) => (
                <tr key={i}><td><b>{b.brand}</b></td><td>{b.owner} <span className="muted">({b.owner_country})</span>
                  <Provenance grade={b.grade} confidence={b.confidence} source={b.source} date={b.year} logId="S005" /></td>
                  <td>{b.owner_in_group === 'Y' ? 'yes' : b.owner_in_group === 'N' ? 'no (another owner)' : b.owner_in_group}</td>
                  <td className="ex-sub">{b.registry}</td><td className="num">{b.year}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------- channels */}
      <section className="ex-sec" aria-labelledby="s-channels">
        <SectionHead id="s-channels" kicker="M3 · M9" title="Every public channel">
          Each record is shown in its own unit. Records are grouped by kind of amount, and no total is given across kinds.
        </SectionHead>
        <ul className="ex-chstate" aria-label="Channel search results">
          {CHANNELS.map((c) => {
            const s = chState(c.key)
            const u = g.channel_units?.[c.key as keyof NonNullable<Group['channel_units']>]
            return (
              <li key={c.key}><CellMark state={s} color={c.color} /><span><b>{c.label}</b><small>{STATE_TEXT[s]}{u ? ` · ${unitsText(u)}` : ''}</small></span></li>
            )
          })}
        </ul>
        {st.length > 0 && (
          <>
            <h3 className="ex-h3">State and lender shareholdings <span className="muted">· {amountLabel('ownership_pct_only')}</span></h3>
            <div className="tablewrap">
              <table className="table">
                <thead><tr><th>Public body</th><th>Holds</th><th>Share</th><th>As of</th><th>Note</th></tr></thead>
                <tbody>{st.map((s, i) => (
                  <tr key={i}><td>{s.public_body} <span className="muted">({s.body_country})</span></td><td>{s.target}</td>
                    <td className="num">{s.pct != null ? `${s.pct}%` : s.pct_text ?? 'not disclosed'}
                      <Provenance grade={s.grade} confidence={s.confidence} source={s.source} date={s.as_of} logId="S006" extra={{ Unit: amountLabel(s.amount_type) }} /></td>
                    <td className="ex-sub">{s.as_of}</td><td className="ex-sub">{s.lender_as_shareholder ? 'lender also a shareholder' : s.body_type.replace(/_/g, ' ')}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </>
        )}
        {chByType.map(([type, list]) => (
          <div key={type} className="ex-unit">
            <h3 className="ex-h3">{amountLabel(type)} <span className="muted num">· {list.length} record{list.length === 1 ? '' : 's'}</span></h3>
            <div className="tablewrap">
              <table className="table">
                <thead><tr><th>Public body</th><th>Channel</th><th>Recipient</th><th className="r">Amount (own unit)</th><th>Date</th></tr></thead>
                <tbody>{list.map((r, i) => {
                  const c = CHANNELS.find((x) => x.key === (RECORD_CHANNEL[r.channel] ?? r.channel))
                  return (
                    <tr key={i}><td>{r.public_body} <span className="muted">({r.body_country})</span></td>
                      <td><span className="chip"><i style={{ background: c?.color ?? 'var(--ink-3)' }} />{c?.label ?? r.channel}</span></td>
                      <td className="ex-sub">{r.recipient}</td>
                      <td className="r num">{fmtAmount(r.amount, r.currency, r.amount_type, r.amount_text)}
                        <Provenance grade={r.grade} confidence={r.confidence} source={r.source} date={r.date} logId="S010" extra={{ Unit: amountLabel(r.amount_type), 'Price basis': r.price_basis }} /></td>
                      <td className="ex-sub">{r.date}</td></tr>
                  )
                })}</tbody>
              </table>
            </div>
          </div>
        ))}
        {chByType.length === 0 && st.length === 0 && (g.channels
          ? <Empty state="none" what="channel records beyond the thesis money" />
          : <Empty state="not_searched" what="channel records" />)}
      </section>

      {/* ---------------------------------------------------------- officials */}
      <section className="ex-sec" aria-labelledby="s-officials">
        <SectionHead id="s-officials" kicker="M4" title="Officials and the firm">
          Former public office-holders who hold or held a role at a group entity. A link to a politically exposed person is not evidence of wrongdoing.
        </SectionHead>
        {pp.map((p) => (
          <div key={p.name} className="card ex-pep">
            <h3>{p.name}<Provenance grade={p.grade} confidence={p.confidence} source={p.source} logId="S007" extra={{ 'Which came first': p.which_first }} /></h3>
            <dl className="ex-dl">
              <dt>Office</dt><dd>{p.office}</dd>
              <dt>Office dates</dt><dd>{p.office_dates}</dd>
              <dt>At the firm</dt><dd>{p.role_at_firm} · {p.entity}</dd>
              <dt>Role dates</dt><dd>{p.role_dates}</dd>
            </dl>
          </div>
        ))}
        {g.peps_counted_not_named > 0 && (
          <p className="ex-count-note"><b className="num">{g.peps_counted_not_named}</b> officer{g.peps_counted_not_named === 1 ? '' : 's'} flagged as PEPs, counted, not named
            <Provenance grade="B" confidence="medium" source={{ label: 'Sayari, PEP data', url: null, type: 'sayari' }} logId="S007" /></p>
        )}
        {pp.length === 0 && g.peps_counted_not_named === 0 && empty('M4', 'officials with a public office')}
      </section>

      {/* ---------------------------------------------------------- flags */}
      <section className="ex-sec" aria-labelledby="s-flags">
        <SectionHead id="s-flags" kicker="M8" title="Risk flags">
          Flags as the screening source assigns them, with its own definition. A flag describes a record or a context, not conduct.
        </SectionHead>
        {flagHits.length > 0 && (
          <ul className="ex-flags">
            {flagHits.map((f, i) => (
              <li key={i}>
                <span className="ex-flag">{f.category.replace(/_/g, ' ')}</span>
                <span><b>{f.entity}</b>{f.group_level && <span className="muted"> · group-level flag</span>}
                  <Provenance grade={f.grade} confidence={f.confidence} source={f.source} date={f.date} logId="S009" extra={{ Flag: f.flag }} />
                  {f.definition && <small>Definition: “{cleanQuote(f.definition)}”</small>}</span>
              </li>
            ))}
          </ul>
        )}
        {flagNone.length > 0 && (
          <p className="ex-empty"><span className="ex-mark ex-mark--none" aria-hidden="true" /> Screened and not found in the sources searched: {flagNone.map((f) => f.flag.replace(/[_;]/g, ' ')).join('; ')}
            <Provenance grade={flagNone[0].grade} confidence={flagNone[0].confidence} source={flagNone[0].source} logId="S009" /></p>
        )}
        {fl.length === 0 && (tier === 'A' ? <Empty state="none" what="risk flags" />
          : <p className="ex-empty ex-empty--ns"><span className="ex-mark ex-mark--ns" aria-hidden="true" /> No screening record for this group in the public data. Tier B groups were in scope for risk screening, but the public data holds no row for this one.</p>)}
      </section>

      {/* ---------------------------------------------------------- lawsuits */}
      <section className="ex-sec" aria-labelledby="s-lawsuits">
        <SectionHead id="s-lawsuits" kicker="M5" title="Lawsuits against food regulation">
          Cases from the thesis litigation data in which this group, or a company it controls or shares owners with, was a plaintiff.
        </SectionHead>
        {law.length === 0 ? <p className="ex-empty"><span className="ex-mark ex-mark--none" aria-hidden="true" /> No lawsuit in the thesis litigation data (239 cases) is linked to this group.</p> : (
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Filed</th><th>Country</th><th>Plaintiff</th><th>Law challenged</th><th>Link to the group</th><th>Case</th></tr></thead>
              <tbody>{law.map((l) => (
                <tr key={l.id}><td className="num">{l.filed ?? 'n.d.'}</td><td>{l.country}</td><td>{l.plaintiff}</td><td>{l.law}</td>
                  <td>{M5_LABEL[l.m5_class] ?? l.m5_class}<Provenance grade={l.grade ?? 'A'} confidence={l.confidence ?? 'high'} source={l.source ?? { label: 'Thesis litigation data', url: null, type: 'primary' }} date={l.filed} logId="S008" extra={{ Path: l.path }} /></td>
                  <td className="ex-sub">{l.case} · {l.court}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------- trade */}
      <section className="ex-sec" aria-labelledby="s-trade">
        <SectionHead id="s-trade" kicker="M6 · M7" title="Trade records">Counts of trade rows (supplier or buyer relationships), not shipment volumes.</SectionHead>
        {tr.length === 0 ? empty('M6', 'trade records') : (
          <>
            <p className="ex-count-note">
              <b className="num">{tradeUp.length}</b> upstream supplier rows · <b className="num">{tradeDown.length}</b> downstream buyer rows
              {tradeNone.length > 0 && <> · <b className="num">{tradeNone.length}</b> searches with no record in the sources searched</>}
              <Provenance grade="B" confidence="medium" source={{ label: 'Sayari, trade records', url: null, type: 'sayari' }} logId="S011" extra={{ Coverage: tr[0].coverage_note }} />
            </p>
            <p className="ex-links"><Link to={`/records?group=${encodeURIComponent(P)}&kind=trade_upstream`}>Upstream rows in the records table →</Link>
              <Link to={`/records?group=${encodeURIComponent(P)}&kind=trade_downstream`}>Downstream rows →</Link></p>
          </>
        )}
      </section>

      {/* ---------------------------------------------------------- coi */}
      <section className="ex-sec" aria-labelledby="s-coi">
        <SectionHead id="s-coi" kicker="Thesis" title="Conflict-of-interest grade" />
        <p className="ex-coi"><b className="num">{g.coi_grade ?? 'n/a'}</b> of 3: {COI_TEXT[g.coi_grade ?? 0]}.
          <Provenance grade="A" confidence="high" source={THESIS_SRC} logId="thesis firms.json" /></p>
        {meta?.anchors && (
          <p className="muted ex-small">Across the portfolio the thesis counts {pct(meta.anchors.coi_share)} of the money going to groups graded as having a conflict of interest,
            or {pct(meta.anchors.coi_share_cc_bottlers_own)} when Coca-Cola bottlers are graded on their own conduct.</p>
        )}
        <p className="ex-links"><Link to={`/records?group=${encodeURIComponent(P)}`}>Every record for this group in the records table →</Link></p>
      </section>

      <CiteThis viewTitle={`${g.parent}: firm dossier`} />
    </div>
  )
}
