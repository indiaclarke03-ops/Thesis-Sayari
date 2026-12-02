import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Group } from '../../data/types'
import { useData } from '../../data/load'
import { CHANNELS, channelColor, channelLabel } from '../../lib/channels'
import { Provenance } from '../../components/Provenance'
import { CiteThis } from '../../components/CiteThis'
import { Loading, NotFoundIn, amountKind, lc, SectionHead, amountLabel, fmtAmount, splitUnitKey, type Body, type BodyLink } from './parts/common'
import './explorer.css'

const Chip = ({ k }: { k: string }) => <span className="chip"><i style={{ background: channelColor(k) }} />{channelLabel(k)}</span>
const order = (k: string) => { const i = CHANNELS.findIndex((c) => c.key === k); return i < 0 ? 99 : i }

export function BodyPage() {
  const { slug = '' } = useParams()
  const { data: bodies, error } = useData<Body[]>('bodies')
  const { data: groups } = useData<Group[]>('groups')
  const b = bodies?.find((x) => x.slug === slug)
  const slugOf = useMemo(() => new Map((groups ?? []).map((g) => [g.parent, g.slug])), [groups])

  const rows = useMemo(() => {
    if (!b) return []
    const by = new Map<string, BodyLink[]>()
    for (const l of b.links) by.set(l.group, [...(by.get(l.group) ?? []), l])
    return b.groups.map((name) => {
      const links = by.get(name) ?? []
      const kinds = [...new Set(links.map((l) => l.channel))].sort((x, y) => order(x) - order(y))
      const units = Object.entries(b.per_group_by_unit[name] ?? {}).map(([k, v]) => ({ ...splitUnitKey(k), v }))
      return { name, links, kinds, units }
    }).sort((x, y) => y.links.length - x.links.length || x.name.localeCompare(y.name))
  }, [b])

  if (!bodies) return <Loading error={error} />
  if (!b) return <NotFoundIn what="public body" back={<Link to="/explorer">Back to the Explorer</Link>} />

  const kinds = [...b.kinds].sort((x, y) => order(x) - order(y))
  const unitTypes = [...new Set(rows.flatMap((r) => r.units.map((u) => u.type)))]

  return (
    <div className="page ex">
      <section className="section ex-head" aria-labelledby="body-title">
        <span className="kicker"><Link to="/explorer">Explorer</Link> · Public body</span>
        <h1 id="body-title" className="ct-title">{b.name}</h1>
        <p className="ex-lead">
          {b.name} reaches {b.n_groups} funded parent group{b.n_groups === 1 ? '' : 's'} through {kinds.length === 1 ? 'one channel' : `${kinds.length} channels`}: {kinds.map((k) => lc(channelLabel(k))).join(', ')}.
          {b.is_thesis_lender && ' It is one of the thesis’s four development lenders.'}
          {unitTypes.length > 1 && ` Its amounts come in ${unitTypes.length} different kinds, each shown separately.`}
        </p>
        <p className="ex-note">Amounts of different kinds are never added together. A link is not evidence of wrongdoing.</p>
        <div className="ex-stats">
          <div className="ex-stat">
            <b>{b.n_groups}</b>
            <span>funded parent groups reached
              <Provenance grade={b.links[0]?.grade} confidence={b.links[0]?.confidence} source={{ label: 'public/data/bodies.json (from research CSVs)', url: null, type: 'primary' }} logId="S010" /></span>
          </div>
          <div className="ex-stat">
            <b>{b.links.length}</b>
            <span>records of a link
              <Provenance grade={b.links[0]?.grade} confidence={b.links[0]?.confidence} source={{ label: 'public/data/bodies.json', url: null, type: 'primary' }} logId="S010" /></span>
          </div>
          <div className="ex-stat">
            <b className="ex-stat__small">{b.countries.map((c, i) => <span key={c}>{i > 0 && ' '}{c === 'INT' ? 'multilateral' : <Link to={`/country/${c}`}>{c}</Link>}</span>)}</b>
            <span>home country of the body</span>
          </div>
        </div>
        <p className="ex-kinds"><span className="muted">Channels:</span> {kinds.map((k) => <Chip key={k} k={k} />)}</p>
      </section>

      <section className="ex-sec" aria-labelledby="s-groups">
        <SectionHead id="s-groups" title="Groups reached, and in what units">
          {unitTypes.length > 1 && <>This body’s amounts come in {unitTypes.length} different kinds ({unitTypes.map(amountLabel).join('; ')}). Each is a separate column of meaning; they are not added.</>}
          {' '}A sum appears only within one kind of amount and one currency.
        </SectionHead>
        <div className="tablewrap">
          <table className="table">
            <thead><tr><th>Group</th><th>How (channel)</th><th>Amounts, by kind (summed only within one kind and currency)</th><th className="r">Records</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.name}>
                <td>{slugOf.get(r.name) ? <Link to={`/firm/${slugOf.get(r.name)}`}>{r.name}</Link> : r.name}</td>
                <td><span className="ex-chips">{r.kinds.map((k) => <Chip key={k} k={k} />)}</span></td>
                <td>{r.units.length ? (
                  <ul className="ex-units">{r.units.map((u) => (
                    <li key={u.type + u.currency}><span className="num">{fmtAmount(u.v, u.currency, u.type)}</span> <span className="muted">{amountKind(u.type)}</span>
                      <Provenance grade={r.links[0]?.grade} confidence={r.links[0]?.confidence} source={r.links[0]?.source} date={r.links[0]?.date} logId="S010"
                        extra={{ Unit: `${amountLabel(u.type)} (${u.currency ?? 'n/a'})`, Records: r.links.filter((l) => l.amount_type === u.type && (l.currency ?? '') === (u.currency ?? '')).length }} /></li>
                  ))}</ul>
                ) : <span className="muted">{r.links.some((l) => l.amount_type === 'ownership_pct_only') ? 'ownership share (see records)' : 'no amount disclosed'}</span>}</td>
                <td className="r num">{r.links.length}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <section className="ex-sec" aria-labelledby="s-links">
        <SectionHead id="s-links" title="Every record" />
        <details className="ex-details">
          <summary>Show all {b.links.length} records</summary>
          <div className="tablewrap">
            <table className="table">
              <thead><tr><th>Group</th><th>Channel</th><th className="r">Amount (own unit)</th><th>Kind of amount</th><th>Date</th></tr></thead>
              <tbody>{b.links.map((l, i) => (
                <tr key={i}><td>{l.group_slug ? <Link to={`/firm/${l.group_slug}`}>{l.group}</Link> : l.group}</td><td><Chip k={l.channel} /></td>
                  <td className="r num">{fmtAmount(l.amount, l.currency, l.amount_type)}
                    <Provenance grade={l.grade} confidence={l.confidence} source={l.source} date={l.date} logId="S010" /></td>
                  <td className="ex-sub">{amountLabel(l.amount_type)}</td><td className="ex-sub">{l.date}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </details>
      </section>

      <CiteThis viewTitle={`${b.name}: public body`} />
    </div>
  )
}
