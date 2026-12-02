import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import { useUrlState } from '../../lib/urlState'
import { CiteThis } from '../../components/CiteThis'
import { Provenance } from '../../components/Provenance'
import { NetworkGraph, NodeMark } from './net/NetworkGraph'
import {
  EDGE_LABEL, EDGE_LEGEND, NODE_TYPES, NODE_TYPE_SHORT, edgeColor, edgeKey, edgeMeasure, linkSource, nodeHref, splitList,
  type NLink, type NNode, type Network,
} from './net/model'
import './net/network.css'

interface G { slug: string; parent: string; iso3s: string[] }
interface B { slug: string; name: string; countries: string[] }

const ALL_KEYS = EDGE_LEGEND.map((e) => e.key)
/** Calm default: the money, ownership and courtroom story. Trade links (139 of 376) are one click away. */
const DEFAULT_KEYS = ALL_KEYS.filter((k) => k !== 'buys from' && k !== 'ships to')
const sameSet = (a: Set<string>, b: string[]) => a.size === b.length && b.every((k) => a.has(k))
const keyClass = (k: string) => `nw-key${k === 'ships to' ? ' is-ships' : ''}${k === 'buys from' || k === 'ships to' ? ' is-trade' : ''}`

export function NetworkPage() {
  const { data: net, error } = useData<Network>('network')
  const { data: groups } = useData<G[]>('groups')
  const { data: bodies } = useData<B[]>('bodies')
  const [edgesParam, setEdges] = useUrlState('edges')
  const [country, setCountry] = useUrlState('country')
  const [grade, setGrade] = useUrlState('grade')
  const [conf, setConf] = useUrlState('conf')
  const [focus, setFocus] = useUrlState('focus')
  const [view, setView] = useUrlState('view', 'graph')
  const [query, setQuery] = useState('')

  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1100)
  useLayoutEffect(() => {
    if (!wrap.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(wrap.current); return () => ro.disconnect()
  }, [net, view])

  const enabled = useMemo(() => new Set(edgesParam === 'all' ? ALL_KEYS : edgesParam ? splitList(edgesParam) : DEFAULT_KEYS), [edgesParam])
  const toggle = (k: string) => {
    const s = new Set(enabled); if (s.has(k)) s.delete(k); else s.add(k)
    setEdges(sameSet(s, DEFAULT_KEYS) ? '' : sameSet(s, ALL_KEYS) ? 'all' : ALL_KEYS.filter((x) => s.has(x)).join(',') || 'none')
  }

  const byId = useMemo(() => new Map((net?.nodes ?? []).map((n) => [n.id, n])), [net])
  const countryOf = useMemo(() => {
    const m = new Map<string, Set<string>>()
    const gIso = new Map((groups ?? []).map((g) => [g.slug, g.iso3s]))
    const bIso = new Map((bodies ?? []).map((b) => [b.slug, b.countries]))
    for (const n of net?.nodes ?? []) {
      if (n.type === 'group' && n.slug) m.set(n.id, new Set(gIso.get(n.slug) ?? []))
      else if (n.type === 'body' && n.slug) m.set(n.id, new Set(bIso.get(n.slug) ?? []))
      else if (n.type === 'country' && n.iso3) m.set(n.id, new Set([n.iso3]))
    }
    return m
  }, [net, groups, bodies])
  const countries = useMemo(() => {
    const names = new Map<string, string>()
    for (const n of net?.nodes ?? []) if (n.type === 'country' && n.iso3) names.set(n.iso3, n.label)
    const all = new Set<string>(); for (const s of countryOf.values()) for (const c of s) if (/^[A-Z]{3}$/.test(c)) all.add(c)
    return [...all].map((c) => ({ iso3: c, name: names.get(c) ?? c })).sort((a, b) => a.name.localeCompare(b.name))
  }, [net, countryOf])

  const visible = useMemo(() => (net?.links ?? []).filter((l) => {
    if (!enabled.has(edgeKey(l))) return false
    if (grade === 'A' && l.grade !== 'A') return false
    if (conf === 'high' && l.confidence !== 'high') return false
    if (country && !(countryOf.get(l.source)?.has(country) || countryOf.get(l.target)?.has(country))) return false
    return true
  }), [net, enabled, grade, conf, country, countryOf])

  const visibleNodes = useMemo(() => { const s = new Set<string>(); for (const l of visible) { s.add(l.source); s.add(l.target) } return s }, [visible])
  const focusNode = focus ? byId.get(focus) ?? null : null
  const shownLinks = useMemo(() => (focusNode ? visible.filter((l) => l.source === focusNode.id || l.target === focusNode.id) : visible), [visible, focusNode])

  if (error) return <div className="page"><section className="section"><p role="alert">Could not load the network ({error}).</p></section></div>
  if (!net) return <div className="page"><section className="section"><p aria-busy="true">Loading…</p></section></div>

  const onSearch = (v: string) => {
    setQuery(v)
    const hit = net.nodes.find((n) => n.label.toLowerCase() === v.trim().toLowerCase())
    if (hit) { setFocus(hit.id); setQuery('') }
  }
  const typeCounts = new Map<string, number>()
  for (const n of net.nodes) if (visibleNodes.has(n.id)) typeCounts.set(n.type, (typeCounts.get(n.type) ?? 0) + 1)
  const describe = `${visibleNodes.size} of ${net.nodes.length} nodes and ${visible.length} of ${net.links.length} links shown under the current filters.`
  const height = width < 640 ? 540 : 660

  return (
    <div className="page">
      <section className="section nw" aria-labelledby="nw-title">
        <span className="kicker">Network</span>
        <h1 id="nw-title" className="ct-title">Who lends to, owns, subsidises and trades with the funded groups</h1>
        <p className="nw-key-point">Every funded group hangs off one of four development lenders, IFC and EBRD above all. Around them, a smaller set of groups is also reached by state owners, public funds, subsidies, procurement and lawsuits.</p>
        <p className="lede">
          Every line is one sourced relationship; it is not evidence of wrongdoing. A group with few lines may simply be registered where Sayari sees little
          (see <Link to="/coverage">What Sayari can see</Link>). Hover a node to trace its links; trade links are hidden by default.
        </p>

        <div className="controls nw-controls" role="group" aria-label="Filters">
          <div className="seg" role="group" aria-label="View">
            <button type="button" aria-pressed={view === 'graph'} onClick={() => setView('graph')}>Graph</button>
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button>
          </div>
          <label className="nw-field"><span>Find a node</span>
            <input className="input" list="nw-nodes" value={query} placeholder="Group, body or country" onChange={(e) => onSearch(e.target.value)} />
            <datalist id="nw-nodes">{net.nodes.map((n) => <option key={n.id} value={n.label} />)}</datalist>
          </label>
          <label className="nw-field"><span>Country</span>
            <select className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">All countries</option>
              {countries.map((c) => <option key={c.iso3} value={c.iso3}>{c.name}</option>)}
            </select>
          </label>
          <label className="nw-field"><span>Evidence grade</span>
            <select className="input" value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="">A and B</option><option value="A">A only (primary record)</option>
            </select>
          </label>
          <label className="nw-field"><span>Match confidence</span>
            <select className="input" value={conf} onChange={(e) => setConf(e.target.value)}>
              <option value="">High and medium</option><option value="high">High only</option>
            </select>
          </label>
        </div>

        <fieldset className="nw-types">
          <legend>Link types: <button type="button" className="nw-linkbtn" onClick={() => setEdges('')}>core story</button> · <button type="button" className="nw-linkbtn" onClick={() => setEdges('all')}>all, with trade</button> · <button type="button" className="nw-linkbtn" onClick={() => setEdges('none')}>none</button></legend>
          {EDGE_LEGEND.map((e) => {
            const n = net.links.filter((l) => edgeKey(l) === e.key).length
            return (
              <button key={e.key} type="button" className="chip nw-chip" aria-pressed={enabled.has(e.key)} onClick={() => toggle(e.key)}>
                <i className={keyClass(e.key)} style={{ borderColor: edgeColor(e.key) }} />
                {e.label} <span className="num muted">{n}</span>
              </button>
            )
          })}
        </fieldset>

        {focusNode && (
          <p className="nw-focus" role="status">
            Focused on <b>{focusNode.label}</b> ({NODE_TYPE_SHORT[focusNode.type]}) and its {shownLinks.length} direct link{shownLinks.length === 1 ? '' : 's'}
            {!visibleNodes.has(focusNode.id) && ' (hidden by the current filters)'}.{' '}
            {nodeHref(focusNode) && <Link to={nodeHref(focusNode)!}>Open its page</Link>}{' '}
            <button type="button" className="btn" onClick={() => setFocus('')}>Clear focus</button>
          </p>
        )}
        <p className="nw-count muted num" aria-live="polite">{describe}</p>

        <div ref={wrap} className="nw-wrap">
          {view === 'table'
            ? <EdgeTable links={shownLinks} byId={byId} />
            : visible.length === 0
              ? <p className="nw-empty">No links match these filters. Widen the link types, grade or confidence, or clear the country.</p>
              : <NetworkGraph net={net} visibleLinks={visible} focusId={focusNode?.id ?? null} width={width} height={height} describe={describe} />}
        </div>

        <div className="nw-legend">
          <div>
            <h2 className="nw-legend__h">Nodes</h2>
            <ul>
              {NODE_TYPES.map((t) => {
                const sample: NNode = { id: t.key, label: '', type: t.key, t1: 100 }
                return (
                  <li key={t.key}><svg width="22" height="22" aria-hidden="true"><NodeMark n={sample} x={11} y={11} k={t.key === 'group' ? 0.75 : 0.85} /></svg>
                    <span>{t.label} <span className="num muted">{typeCounts.get(t.key) ?? 0}</span></span></li>
                )
              })}
            </ul>
            <p className="muted nw-small">The copper ring marks a group that received thesis DFI money (all 82 did). Circle area grows with its thesis Tier 1 amount.
              Amounts are never added across link types.</p>
          </div>
          <div>
            <h2 className="nw-legend__h">Links</h2>
            <ul>
              {EDGE_LEGEND.map((e) => (
                <li key={e.key}><i className={keyClass(e.key)} style={{ borderColor: edgeColor(e.key) }} /><span>{e.label}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ct-notes">
          <p><b>How to read it.</b> Lenders, public bodies and funds connect to the groups they reach. Groups connect to the countries their trade records name;
            litigating parents connect to the countries where they sued. Positions come from a force layout: closeness means shared links, not geography or size.</p>
          <p><b>What is not here.</b> Private individuals are never shown (they are counted on each firm page). Only links graded A or B, with high or medium match
            confidence, are published. A missing line means not found in the sources searched, not that no link exists.</p>
          <p className="ct-small">Sources: thesis deal data; Sayari (corporate registry, knowledge graph and trade records, cited generically while Sayari detail is withheld);
            lender, stock-exchange, state-aid and procurement disclosures as cited on each link. Method: research log S008, S011, S012.</p>
        </div>
        <CiteThis viewTitle="Network of public money and the funded groups" />
      </section>
    </div>
  )
}

function EdgeTable({ links, byId }: { links: NLink[]; byId: Map<string, NNode> }) {
  const rows = [...links].sort((a, b) => a.type.localeCompare(b.type) || byId.get(a.source)!.label.localeCompare(byId.get(b.source)!.label))
  const cell = (n: NNode) => { const h = nodeHref(n); return h ? <Link to={h}>{n.label}</Link> : n.label }
  if (!rows.length) return <p className="nw-empty">No links match these filters.</p>
  return (
    <div className="tablewrap nw-tablewrap" tabIndex={0} role="region" aria-label="Network links, table">
      <table className="table">
        <caption className="sr-only">Every link in the network under the current filters</caption>
        <thead><tr><th scope="col">From</th><th scope="col">Link</th><th scope="col">To</th><th scope="col">Measure (own unit)</th><th scope="col">Evidence</th></tr></thead>
        <tbody>
          {rows.map((l, i) => {
            const a = byId.get(l.source)!, b = byId.get(l.target)!
            return (
              <tr key={i}>
                <td>{cell(a)}<div className="ct-small">{NODE_TYPE_SHORT[a.type]}</div></td>
                <td><i className={keyClass(edgeKey(l))} style={{ borderColor: edgeColor(edgeKey(l)) }} /> {EDGE_LABEL[l.type] ?? l.type}{edgeKey(l) === 'lends_other' && <div className="ct-small">other public lender</div>}</td>
                <td>{cell(b)}<div className="ct-small">{NODE_TYPE_SHORT[b.type]}</div></td>
                <td className="num">{edgeMeasure(l) ?? '—'}</td>
                <td className="nw-ev"><span className={`badge badge--${l.grade.toLowerCase()}`}>{l.grade}</span> {l.confidence}
                  <Provenance grade={l.grade} confidence={l.confidence} source={linkSource(l)} logId="S011" extra={{ Relation: l.relation }} />
                  <div className="ct-small">{l.source_label}</div></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
