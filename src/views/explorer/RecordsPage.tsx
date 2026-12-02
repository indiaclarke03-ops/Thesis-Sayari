import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  createColumnHelper, createSortedRowModel, rowSortingFeature, sortFn_alphanumeric, sortFn_basic, tableFeatures, useTable,
} from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'
import type { Group } from '../../data/types'
import { useData } from '../../data/load'
import { channelColor } from '../../lib/channels'
import { useUrlState } from '../../lib/urlState'
import { CiteThis } from '../../components/CiteThis'
import { DATA_CSV_URL, GradeBadge, Loading, amountKind, downloadCsv, fmtAmount, safeUrl, type Rec } from './parts/common'
import './explorer.css'

/** Record kinds → label and colour (channel tokens; ownership ink; flags oxblood; trade/brand neutral). */
export const KIND: Record<string, { label: string; color: string }> = {
  thesis_dfi: { label: 'Thesis DFI money', color: channelColor('thesis_dfi') },
  ownership: { label: 'Ownership', color: 'var(--ownership)' },
  state_or_dfi_equity: { label: 'State or lender equity', color: channelColor('state_equity') },
  state_equity: { label: 'State equity', color: channelColor('state_equity') },
  sovereign_or_public_pension_fund: { label: 'Sovereign or pension fund', color: channelColor('sovereign_or_public_pension_fund') },
  other_dfi_or_eca: { label: 'Other public lender', color: channelColor('other_dfi_or_eca') },
  subsidy_or_tax_incentive: { label: 'Subsidy or tax incentive', color: channelColor('subsidy_or_tax_incentive') },
  procurement: { label: 'Government as customer', color: channelColor('procurement') },
  official: { label: 'Official (PEP)', color: channelColor('state_equity') },
  flag: { label: 'Risk flag', color: 'var(--risk)' },
  litigation: { label: 'Lawsuit', color: channelColor('litigation_link') },
  trade_upstream: { label: 'Trade: supplier', color: 'var(--ink-3)' },
  trade_downstream: { label: 'Trade: buyer', color: 'var(--ink-3)' },
  brand: { label: 'Brand', color: 'var(--ink-3)' },
}
const kindLabel = (k: string) => KIND[k]?.label ?? k.replace(/_/g, ' ')

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
})
const col = createColumnHelper<typeof features, Rec>()

const COLS = [
  { id: 'kind', w: 150 }, { id: 'group', w: 170 }, { id: 'subject', w: 230 }, { id: 'relation', w: 120 }, { id: 'object', w: 210 },
  { id: 'amount', w: 190 }, { id: 'date', w: 120 }, { id: 'country', w: 80 }, { id: 'grade', w: 64 }, { id: 'confidence', w: 96 }, { id: 'source', w: 220 },
]
const TOTAL_W = COLS.reduce((s, c) => s + c.w, 0)
const ROW_H = 52

export function RecordsPage() {
  const { data, error } = useData<Rec[]>('records')
  const { data: groups } = useData<Group[]>('groups')
  const [kind, setKind] = useUrlState('kind')
  const [group, setGroup] = useUrlState('group')
  const [grade, setGrade] = useUrlState('grade')
  const [conf, setConf] = useUrlState('confidence')
  const [q, setQ] = useUrlState('q')
  const slugOf = useMemo(() => new Map((groups ?? []).map((g) => [g.parent, g.slug])), [groups])

  const kinds = useMemo(() => [...new Set((data ?? []).map((r) => r.kind))], [data])
  const groupNames = useMemo(() => [...new Set((data ?? []).map((r) => r.group).filter((g): g is string => !!g))].sort((a, b) => a.localeCompare(b)), [data])

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return (data ?? []).filter((r) => (!kind || r.kind === kind) && (!group || r.group === group) && (!grade || r.grade === grade)
      && (!conf || r.confidence === conf)
      && (!needle || [r.subject, r.object, r.relation, r.group, r.source, r.country, r.date].some((v) => v?.toLowerCase().includes(needle))))
  }, [data, kind, group, grade, conf, q])

  const columns = useMemo(() => col.columns([
    col.accessor('kind', { header: 'Kind', sortFn: 'alphanumeric', cell: (i) => <span className="rec-kind"><i style={{ background: KIND[i.getValue()]?.color ?? 'var(--ink-3)' }} />{kindLabel(i.getValue())}</span> }),
    col.accessor((r) => r.group ?? '', { id: 'group', header: 'Group', sortFn: 'alphanumeric',
      cell: (i) => { const v = i.getValue(); const s = slugOf.get(v); return s ? <Link to={`/firm/${s}`}>{v}</Link> : v } }),
    col.accessor('subject', { header: 'Subject', sortFn: 'alphanumeric' }),
    col.accessor('relation', { header: 'Relation', sortFn: 'alphanumeric' }),
    col.accessor('object', { header: 'Object', sortFn: 'alphanumeric' }),
    col.accessor((r) => r.amount ?? -Infinity, { id: 'amount', header: 'Amount (own unit)', sortFn: 'basic',
      cell: (i) => { const r = i.row.original; return r.amount_type
        ? <span className="rec-amt"><span className="num">{fmtAmount(r.amount, r.currency, r.amount_type)}</span><small>{amountKind(r.amount_type)}</small></span>
        : <span className="muted">n/a</span> } }),
    col.accessor((r) => r.date ?? '', { id: 'date', header: 'Date', sortFn: 'alphanumeric' }),
    col.accessor((r) => r.country ?? '', { id: 'country', header: 'Country', sortFn: 'alphanumeric',
      cell: (i) => i.getValue() && /^[A-Z]{3}$/.test(i.getValue()) ? <Link to={`/country/${i.getValue()}`}>{i.getValue()}</Link> : i.getValue() }),
    col.accessor('grade', { header: 'Grade', sortFn: 'alphanumeric', cell: (i) => <GradeBadge g={i.getValue()} /> }),
    col.accessor('confidence', { header: 'Confidence', sortFn: 'alphanumeric' }),
    col.accessor('source', { header: 'Source', sortFn: 'alphanumeric',
      cell: (i) => { const u = safeUrl(i.row.original.source_url); return u ? <a href={u} target="_blank" rel="noreferrer">{i.getValue()}</a> : i.getValue() } }),
  ]), [slugOf])

  const table = useTable({ features, columns, data: filtered })
  const rows = table.getRowModel().rows
  const scroller = useRef<HTMLDivElement>(null)
  const virt = useVirtualizer({ count: rows.length, getScrollElement: () => scroller.current, estimateSize: () => ROW_H, overscan: 12 })
  const items = virt.getVirtualItems()
  const padTop = items[0]?.start ?? 0
  const padBottom = items.length ? virt.getTotalSize() - items[items.length - 1].end : 0

  if (!data) return <Loading error={error} />

  const csv = () => downloadCsv('both-hands-records-filtered.csv',
    ['kind', 'group', 'subject', 'relation', 'object', 'amount', 'amount_type', 'currency', 'date', 'country', 'grade', 'confidence', 'source', 'source_url'],
    rows.map(({ original: r }) => [r.kind, r.group, r.subject, r.relation, r.object, r.amount, r.amount_type, r.currency, r.date, r.country, r.grade, r.confidence, r.source, r.source_url]))
  const anyFilter = kind || group || grade || conf || q
  const clear = () => { setKind(''); setGroup(''); setGrade(''); setConf(''); setQ('') }

  return (
    <div className="page ex">
      <section className="section" aria-labelledby="rec-title">
        <span className="kicker"><Link to="/explorer">Explorer</Link> · Records</span>
        <h1 id="rec-title" className="ct-title">Every record, with its source</h1>
        <p className="ex-lead">Every relationship behind the site: {data.length.toLocaleString('en-US')} records, each with its unit, grade, confidence and source.</p>
        <p className="ex-note">
          One relationship per row. An amount is always shown with its own unit and kind;
          rows of different kinds are never added. Grade A is a primary record from its official publisher; grade B is a Sayari relationship or a reputable secondary source.
        </p>

        <div className="controls rec-controls" role="search" aria-label="Filter records">
          <label className="rec-f"><span>Search</span>
            <input className="input" type="search" value={q} placeholder="Name, body, source…" onChange={(e) => setQ(e.target.value)} /></label>
          <label className="rec-f"><span>Kind</span>
            <select className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="">All kinds</option>{kinds.map((k) => <option key={k} value={k}>{kindLabel(k)}</option>)}
            </select></label>
          <label className="rec-f"><span>Group</span>
            <select className="input" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="">All groups</option>{groupNames.map((g) => <option key={g} value={g}>{g}</option>)}
            </select></label>
          <label className="rec-f"><span>Grade</span>
            <select className="input" value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="">A and B</option><option value="A">A</option><option value="B">B</option>
            </select></label>
          <label className="rec-f"><span>Confidence</span>
            <select className="input" value={conf} onChange={(e) => setConf(e.target.value)}>
              <option value="">All</option><option value="high">high</option><option value="medium">medium</option>
            </select></label>
          {anyFilter && <button type="button" className="btn" onClick={clear}>Clear filters</button>}
        </div>

        <div className="rec-bar">
          <span className="num" role="status"><b>{rows.length.toLocaleString('en-US')}</b> of {data.length.toLocaleString('en-US')} records</span>
          <span className="rec-dl">
            <button type="button" className="btn" onClick={csv} disabled={!rows.length}>Download CSV (filtered rows)</button>
            <a className="btn" href={DATA_CSV_URL} download>Full data: records.csv</a>
          </span>
        </div>

        <div className="rec-scroll" ref={scroller} tabIndex={0} aria-label="Records table, scrollable">
          <table className="table rec-table" style={{ width: TOTAL_W }} aria-rowcount={rows.length + 1}>
            <colgroup>{COLS.map((c) => <col key={c.id} style={{ width: c.w }} />)}</colgroup>
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => {
                    const s = h.column.getIsSorted()
                    return (
                      <th key={h.id} scope="col" aria-sort={s === 'asc' ? 'ascending' : s === 'desc' ? 'descending' : 'none'}>
                        <button type="button" className="rec-sort" onClick={h.column.getToggleSortingHandler()}>
                          <table.FlexRender header={h} /><span aria-hidden="true" className="rec-sort__i">{s === 'asc' ? '▲' : s === 'desc' ? '▼' : ''}</span>
                        </button>
                      </th>
                    )
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {padTop > 0 && <tr aria-hidden="true"><td colSpan={COLS.length} style={{ height: padTop, padding: 0, border: 0 }} /></tr>}
              {items.map((vi) => {
                const row = rows[vi.index]
                return (
                  <tr key={row.id} style={{ height: ROW_H }} aria-rowindex={vi.index + 2}>
                    {row.getAllCells().map((c) => <td key={c.id}><div className="rec-cell"><table.FlexRender cell={c} /></div></td>)}
                  </tr>
                )
              })}
              {padBottom > 0 && <tr aria-hidden="true"><td colSpan={COLS.length} style={{ height: padBottom, padding: 0, border: 0 }} /></tr>}
            </tbody>
          </table>
          {rows.length === 0 && <p className="ex-empty rec-none">No record matches these filters.</p>}
        </div>
        <p className="ex-small muted">Private individuals appear only as counts. Sayari record identifiers are withheld in this build; sources are cited generically.</p>
        <CiteThis viewTitle="Records table" />
      </section>
    </div>
  )
}
