import { useRef, useState } from 'react'
import { useData } from '../../data/load'
import { CHANNELS } from '../../lib/channels'
import { Provenance } from '../../components/Provenance'
import { src, useInView, useReducedMotion, useTip, ViewToggle } from './common'

interface MatrixRow { group: string; slug: string; channel_count: number; [k: string]: string | number }
interface Channels { matrix: MatrixRow[] }

/** Chapter 1 teaser: for the Tier A groups searched, which public channels were found. Counts of channels only, never money. */
export function ChannelTeaser() {
  const { data } = useData<Channels>('channels')
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  const reduced = useReducedMotion()
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  if (!data) return <div className="st-teaser" ref={ref} aria-busy="true" />
  const rows = [...data.matrix].sort((a, b) => b.channel_count - a.channel_count || a.group.localeCompare(b.group))
  const lit = reduced || seen
  return (
    <div className="st-teaser" ref={ref}>
      <div className="st-teaser__head">
        <p>
          The same {rows.length} groups, searched channel by channel. Each dot is one group; a filled dot means a record was found in that channel.
          <Provenance grade="A" confidence="high" source={src('research/channel_matrix.csv (groups / channels.matrix)')} logId="S010"
            extra={{ Unit: 'channel count (no amounts added)' }} />
        </p>
        <ViewToggle mode={mode} set={setMode} label="Channels found" />
      </div>
      {mode === 'chart' ? (
        <div className={`st-teaser__grid${lit ? ' is-lit' : ''}`} ref={box} role="img"
          aria-label={`Channels found for ${rows.length} groups. ` + CHANNELS.map((c) => `${c.label}: ${rows.filter((r) => r[c.key] === 'found').length} of ${rows.length}`).join('; ')}>
          {CHANNELS.map((c, ci) => {
            const n = rows.filter((r) => r[c.key] === 'found').length
            return (
              <div key={c.key} className="st-teaser__row" style={{ transitionDelay: `${ci * 140}ms` }}>
                <span className="st-teaser__label"><i style={{ background: c.color }} aria-hidden="true" />{c.label}</span>
                <span className="st-teaser__dots">
                  {rows.map((r) => {
                    const found = r[c.key] === 'found'
                    return (
                      <span key={r.slug} role="img" className={`st-dot${found ? ' is-found' : ''}`} style={{ ['--c' as string]: c.color, transitionDelay: `${ci * 140}ms` }}
                        {...bind(<><b>{r.group}</b><span>{c.label}: {found ? 'record found' : 'searched, none found'}</span><span className="st-tip__sub">{r.channel_count} of 8 channels found for this group</span></>)}
                        aria-label={`${r.group}, ${c.label}: ${found ? 'found' : 'searched, none found'}`} />
                    )
                  })}
                </span>
                <span className="st-teaser__n num">{n}<small> of {rows.length}</small></span>
              </div>
            )
          })}
          {layer}
        </div>
      ) : (
        <div className="tablewrap st-teaser__table" tabIndex={0} role="region" aria-label="Channels found by group, table">
          <table className="table">
            <thead><tr><th scope="col">Group</th>{CHANNELS.map((c) => <th key={c.key} scope="col">{c.label}</th>)}<th scope="col">Channels</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.slug}><td>{r.group}</td>{CHANNELS.map((c) => <td key={c.key}>{r[c.key] === 'found' ? 'found' : 'searched, none'}</td>)}<td className="num">{r.channel_count}</td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <ul className="st-legend st-legend--navy" aria-label="Legend">
        <li><span className="st-dot is-found" style={{ ['--c' as string]: 'var(--on-navy)' }} aria-hidden="true" /> record found in this channel</li>
        <li><span className="st-dot" aria-hidden="true" /> searched, none found (not the same as “none”)</li>
        <li>Groups ordered by number of channels found. Each channel keeps its own unit; nothing is added across them.</li>
      </ul>
    </div>
  )
}
