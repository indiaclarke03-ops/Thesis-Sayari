import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ChannelRecord, ChannelState, Group } from '../../data/types'
import { fmtUsd, useData } from '../../data/load'
import { CHANNELS } from '../../lib/channels'
import { useUrlState } from '../../lib/urlState'
import { Provenance } from '../../components/Provenance'
import { CiteThis } from '../../components/CiteThis'
import { Loading, RECORD_CHANNEL, channelStateOf, amountLabel, fmtAmount, unitsText, type StateLink } from './parts/common'
import { CellMark, STATE_TEXT } from './parts/CellMark'
import './explorer.css'

type Ch = (typeof CHANNELS)[number]
interface Tip { x: number; y: number; group: Group; ch: Ch; state: ChannelState }

/** Records per amount type for one group × channel: counts and the largest single value, never a sum across types. */
function buckets(recs: ChannelRecord[]) {
  const m = new Map<string, { type: string; currency: string | null; n: number; max: number | null }>()
  for (const r of recs) {
    const k = `${r.amount_type}|${r.currency ?? ''}`
    const b = m.get(k) ?? { type: r.amount_type, currency: r.currency, n: 0, max: null }
    b.n++
    if (r.amount != null) b.max = b.max == null ? r.amount : Math.max(b.max, r.amount)
    m.set(k, b)
  }
  return [...m.values()].sort((a, b) => b.n - a.n)
}

function TipBox({ tip, recs, state }: { tip: Tip; recs: ChannelRecord[]; state: StateLink[] }) {
  const { group: g, ch } = tip
  const units = g.channel_units?.[ch.key as keyof NonNullable<Group['channel_units']>]
  return (
    <div className="ex-tip" style={{ left: tip.x, top: tip.y }} role="status">
      <span className="ex-tip__key"><i style={{ borderColor: ch.color }} />{ch.label}</span>
      <b>{g.parent}</b>
      <span className="ex-tip__state">{STATE_TEXT[tip.state]}</span>
      {tip.state === 'found' && ch.key === 'thesis_dfi' && (
        <span className="ex-tip__val num">{fmtUsd(g.t1)} <small>thesis DFI commitment, 2024 prices, {g.n_t1} deal{g.n_t1 === 1 ? '' : 's'}</small></span>
      )}
      {tip.state === 'found' && ch.key === 'litigation_link' && g.n_lawsuits_thesis > 0 && (
        <span className="ex-tip__val num">{g.n_lawsuits_thesis} <small>lawsuit{g.n_lawsuits_thesis === 1 ? '' : 's'} linked in the thesis data</small></span>
      )}
      {tip.state === 'found' && state.length > 0 && (
        <ul>{state.map((s, i) => <li key={i}>{s.public_body.split(' (')[0]}: {s.pct != null ? `${s.pct}%` : s.pct_text ?? 'share not disclosed'}</li>)}</ul>
      )}
      {tip.state === 'found' && recs.length > 0 && (
        <ul>
          {buckets(recs).map((b) => (
            <li key={b.type + b.currency}><span className="num">{b.n}</span> record{b.n === 1 ? '' : 's'} · {amountLabel(b.type)}
              {b.max != null && <> · largest <span className="num">{fmtAmount(b.max, b.currency, b.type)}</span></>}</li>
          ))}
        </ul>
      )}
      {units && <span className="ex-tip__sub">Units: {unitsText(units)}</span>}
      {tip.state === 'found' && <span className="ex-tip__sub">Amounts of different kinds are not added.</span>}
    </div>
  )
}

export function MatrixPage() {
  const { data: groups, error } = useData<Group[]>('groups')
  const { data: channels } = useData<{ records: ChannelRecord[] }>('channels')
  const { data: state } = useData<StateLink[]>('state')
  const [tier, setTier] = useUrlState('tier', 'A')
  const [sort, setSort] = useUrlState('sort', 'count')
  const [tip, setTip] = useState<Tip | null>(null)
  const wrap = useRef<HTMLDivElement>(null)

  const rows = useMemo(() => {
    if (!groups) return []
    const r = groups.filter((g) => tier === 'all' || g.tier === 'A')
    const cnt = (g: Group) => g.channel_count ?? -1
    return [...r].sort((a, b) => sort === 'name' ? a.parent.localeCompare(b.parent)
      : sort === 'money' ? b.t1 - a.t1
      : cnt(b) - cnt(a) || b.t1 - a.t1)
  }, [groups, tier, sort])

  const recsBy = useMemo(() => {
    const m = new Map<string, ChannelRecord[]>()
    for (const r of channels?.records ?? []) {
      const k = `${r.group}|${RECORD_CHANNEL[r.channel] ?? r.channel}`
      m.set(k, [...(m.get(k) ?? []), r])
    }
    return m
  }, [channels])

  if (!groups) return <Loading error={error} />

  const cellState = (g: Group, k: string): ChannelState =>
    channelStateOf(g as never, k, state)
  const colFound = (k: string) => rows.filter((g) => cellState(g, k) === 'found').length
  const show = (e: React.SyntheticEvent<HTMLElement>, g: Group, ch: Ch) => {
    const box = wrap.current?.getBoundingClientRect(); const r = e.currentTarget.getBoundingClientRect()
    if (!box) return
    const x = Math.max(4, Math.min(r.left - box.left + r.width / 2 - 145, box.width - 294))
    setTip({ x, y: r.bottom - box.top + 6, group: g, ch, state: cellState(g, ch.key) })
  }
  const nA = groups.filter((g) => g.tier === 'A').length
  const tierA = groups.filter((g) => g.tier === 'A')
  const beyond = tierA.filter((g) => (g.channel_count ?? 0) > 1).length
  const top = [...tierA].sort((x, y) => (y.channel_count ?? 0) - (x.channel_count ?? 0))[0]
  const stateFor = (t: Tip) => {
    if (!state || t.ch.key !== 'dfi_as_shareholder') return []
    return state.filter((s) => s.group === t.group.parent && s.lender_as_shareholder)
  }

  return (
    <div className="page ex">
      <section className="section" aria-labelledby="mx-title">
        <span className="kicker"><Link to="/explorer">Explorer</Link> · Firm × channel matrix</span>
        <h1 id="mx-title" className="ct-title">Which public channels reach each funded group</h1>
        <p className="ex-lead">
          {beyond} of the {nA} Tier A groups are reached by at least one public channel beyond the thesis lenders; {top?.parent} by the most, {top?.channel_count} of 8.
        </p>
        <p className="ex-note">
          Each row is a parent group that received thesis development-bank money; each column is one public channel. A cell records whether
          the research found a record in that channel, searched and found none, or did not search. Summaries are channel counts: amounts of
          different kinds are never added together.
          <Provenance grade="B" confidence="high" source={{ label: 'research/channel_matrix.csv', url: null, type: 'primary' }} logId="S010" />
        </p>

        <div className="controls" role="group" aria-label="Matrix options">
          <span className="seg" role="group" aria-label="Groups shown">
            <button type="button" aria-pressed={tier !== 'all'} onClick={() => setTier('A')}>Tier A ({nA})</button>
            <button type="button" aria-pressed={tier === 'all'} onClick={() => setTier('all')}>Include Tier B ({groups.length})</button>
          </span>
          <label className="check">Sort by
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="count">channel count</option>
              <option value="money">thesis money</option>
              <option value="name">name</option>
            </select>
          </label>
        </div>

        <ul className="mx-legend" aria-label="Legend">
          <li><CellMark state="found" color="var(--ink-2)" /> Found (filled, in the channel colour)</li>
          <li><CellMark state="searched_none" color="" /> Searched, not found in the sources searched</li>
          <li><CellMark state="not_searched" color="" /> Not searched</li>
        </ul>

        <div className="mx-stage" ref={wrap} onMouseLeave={() => setTip(null)}>
          <div className="tablewrap" onScroll={() => setTip(null)}>
            <table className="table mx-table">
              <caption className="sr-only">Firm by channel matrix. Rows are parent groups, columns are channels; the number under each channel counts the groups shown with a record in it.</caption>
              <thead>
                <tr>
                  <th scope="col" className="mx-firm">Parent group</th>
                  {CHANNELS.map((c) => (
                    <th key={c.key} scope="col" className="mx-colhead">
                      <span className="mx-swatch" style={{ background: c.color }} aria-hidden="true" />
                      <span className="mx-colhead__t">{c.label}</span>
                      <span className="mx-colhead__n num" title="Groups shown with a record in this channel">{colFound(c.key)} found</span>
                    </th>
                  ))}
                  <th scope="col" className="mx-count">Channels found</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((g) => (
                  <tr key={g.slug} className={g.tier === 'B' ? 'is-b' : ''}>
                    <th scope="row" className="mx-firm">
                      <Link to={`/firm/${g.slug}`}>{g.parent}</Link>
                      {g.tier === 'B' && <span className="mx-tier">Tier B</span>}
                    </th>
                    {CHANNELS.map((c) => {
                      const s = cellState(g, c.key)
                      return (
                        <td key={c.key} className="mx-cell" tabIndex={0} aria-label={`${g.parent}, ${c.label}: ${STATE_TEXT[s]}`}
                          onMouseEnter={(e) => show(e, g, c)} onFocus={(e) => show(e, g, c)} onBlur={() => setTip(null)}>
                          <CellMark state={s} color={c.color} />
                        </td>
                      )
                    })}
                    <td className="mx-count num">
                      {g.channel_count != null ? <>{g.channel_count}<small> of 8</small></> : <>{CHANNELS.filter((c) => cellState(g, c.key) === 'found').length}<small> of 4 searched</small></>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {tip && <TipBox tip={tip} recs={recsBy.get(`${tip.group.parent}|${tip.ch.key}`) ?? []} state={stateFor(tip)} />}
        </div>

        <div className="ct-notes">
          <p>Tier A groups (the top groups by thesis money, the conflict-of-interest groups and the litigating groups) were searched in every channel.
            Tier B groups were searched for ownership, state links, officials and risk flags only, so their state-equity, fund and lender-as-shareholder cells come from the state-link search and the other channel cells read “not searched”, not “none”.</p>
          <p>Hover or focus a cell to see the unit of each record. Open a group to see every record with its source.</p>
        </div>
        <CiteThis viewTitle="Firm × channel matrix" />
      </section>
    </div>
  )
}
