import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import type { Group, Source } from '../../data/types'
import { useUrlState } from '../../lib/urlState'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, fmtM, src, useTip, ViewToggle } from './common'

interface AtlasRow { group: string; name: string; country: string; kind: string; relation: string; grade: string; confidence: string; source: Source; as_of: string | null }
interface Brand { group: string; brand: string; owner: string; owner_country: string; registry: string; year: string; owner_in_group: string; grade: string; confidence: string; source: Source; retrieved: string | null }
type Countries = Record<string, { name: string }>

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const IN_GROUP: Record<string, string> = { Y: 'held inside the funded group', N: 'held outside the funded group', unclear: 'registrant not checked' }
const inGroup = (v: string) => IN_GROUP[v] ?? (v.startsWith('Y') ? 'held by a 50% joint venture of the group' : v.startsWith('N') ? 'held outside the group since a later sale' : v)

function AtlasGrid({ atlas, countries }: { atlas: AtlasRow[]; countries: Countries }) {
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const groups = useMemo(() => {
    const m = new Map<string, Map<string, AtlasRow[]>>()
    for (const e of atlas) {
      const g = m.get(e.group) ?? new Map<string, AtlasRow[]>()
      const c = g.get(e.country) ?? []; c.push(e); g.set(e.country, c); m.set(e.group, g)
    }
    return [...m.entries()].map(([group, cs]) => ({
      group, n: [...cs.values()].reduce((s, v) => s + v.length, 0),
      countries: [...cs.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])),
    })).sort((a, b) => b.n - a.n)
  }, [atlas])
  const cname = (iso: string) => countries[iso]?.name ?? (iso === 'unk' ? 'country not recorded' : iso)
  return (
    <figure className="st-fig" aria-labelledby="atlas-cap">
      <div className="st-fighead">
        <h3 id="atlas-cap" className="st-h3">{atlas.length} legal entities in {groups.length} funded groups, by country</h3>
        <ViewToggle mode={mode} set={setMode} label="Industry atlas" />
      </div>
      {mode === 'chart' ? (
        <div className="st-atlas" ref={box}>
          {groups.map((g) => (
            <div key={g.group} className="st-atlas__row">
              <span className="st-atlas__name">{g.group}<small className="num">{g.n} entities · {g.countries.length} countr{g.countries.length > 1 ? 'ies' : 'y'}</small></span>
              <span className="st-atlas__clusters">
                {g.countries.map(([iso, es]) => {
                  const hold = es.filter((e) => e.kind === 'holding').length
                  return (
                    <span key={iso} className="st-cluster" aria-label={`${g.group}, ${cname(iso)}: ${es.length} entities, ${hold} holding companies`}
                      {...bind(<><b>{cname(iso)}</b><span className="num">{es.length} entit{es.length > 1 ? 'ies' : 'y'} of {g.group}</span>
                        <span className="st-tip__sub">{es.slice(0, 5).map((e) => e.name).join(' · ')}{es.length > 5 ? ` · and ${es.length - 5} more` : ''}</span></>)}>
                      <span className="st-cluster__dots" aria-hidden="true">
                        {es.map((e, i) => <i key={i} className={e.kind === 'holding' ? 'is-hold' : ''} />)}
                      </span>
                      <span className="st-cluster__iso">{iso === 'unk' ? '?' : iso}</span>
                    </span>
                  )
                })}
              </span>
            </div>
          ))}
          {layer}
        </div>
      ) : (
        <div className="tablewrap st-tall" tabIndex={0} role="region" aria-label="Atlas entities by group and country, table">
          <table className="table">
            <thead><tr><th scope="col">Group</th><th scope="col">Country</th><th scope="col">Entities</th><th scope="col">Of which holding companies</th></tr></thead>
            <tbody>{groups.flatMap((g) => g.countries.map(([iso, es]) => (
              <tr key={g.group + iso}><td>{g.group}</td><td>{cname(iso)}</td><td className="num">{es.length}</td><td className="num">{es.filter((e) => e.kind === 'holding').length}</td></tr>
            )))}</tbody>
          </table>
        </div>
      )}
      <ul className="st-legend" aria-label="Legend">
        <li><span className="st-ent" aria-hidden="true" /> one legal entity (subsidiary, joint venture, associate or parent)</li>
        <li><span className="st-ent is-hold" aria-hidden="true" /> holding company</li>
      </ul>
      <p className="st-cap">Counts of legal entities found in registries and company filings. They are not market share, sales or size, and a group with more entities is not a bigger firm.
        <Provenance grade="B" confidence="high" source={src('research/all_atlas.csv (Sayari registries; annual reports)', 'sayari')} logId="S009 (M2)" extra={{ Note: 'grades per entity in the table on each firm page' }} /></p>
    </figure>
  )
}

function BrandLookup({ brands, groups }: { brands: Brand[]; groups: Group[] }) {
  const [q, setQ] = useUrlState('brand')
  const byParent = useMemo(() => new Map(groups.map((g) => [g.parent, g])), [groups])
  const hits = q.trim().length >= 2 ? brands.filter((b) => norm(b.brand).includes(norm(q.trim()))).slice(0, 6) : []
  const examples = ['Cedevita', 'Bambi', 'Piala', 'Frooto', 'Pepsi']
  return (
    <div className="st-lookup">
      <h3 className="st-h3" id="brand-q-label">Type a brand, see who owns the trademark, and whether that group received public money</h3>
      <input className="input st-lookup__input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Cedevita"
        aria-labelledby="brand-q-label" aria-describedby="brand-q-hint" autoComplete="off" />
      <p id="brand-q-hint" className="st-cap">{brands.length} trademarks from the IMPI, US and other trademark records available in Sayari. Try:{' '}
        {examples.map((e) => <button key={e} type="button" className="st-linkbtn" onClick={() => setQ(e)}>{e}</button>)}</p>
      <div aria-live="polite">
        {q.trim().length >= 2 && hits.length === 0 && <p className="st-empty">No brand matching “{q}” in the trademark records searched. That is not proof that no such mark exists.</p>}
        {hits.length > 0 && (
          <ul className="st-brands">
            {hits.map((b, i) => {
              const g = byParent.get(b.group)
              return (
                <li key={b.brand + i} className="card">
                  <h4>{b.brand}</h4>
                  <dl>
                    <dt>Trademark owner</dt><dd>{b.owner} <span className="muted">({b.owner_country}{b.year ? `, ${b.year}` : ''})</span>
                      <Provenance grade={b.grade} confidence={b.confidence} source={b.source} date={b.year} extra={{ Registry: b.registry }} logId="S009 (M2)" /></dd>
                    <dt>Within the group?</dt><dd>{inGroup(b.owner_in_group)}</dd>
                    <dt>Group</dt><dd>{g ? <Link to={`/firm/${g.slug}`}>{g.parent}</Link> : b.group}</dd>
                    {g && <><dt>Public money</dt><dd>
                      Yes: thesis DFI commitments of <span className="num">{fmtM(g.t1)}</span> across {g.n_t1} Tier 1 deal{g.n_t1 > 1 ? 's' : ''} ({Object.keys(g.lenders).join(', ')})
                      {g.channel_count ? <>; {g.channel_count} of 8 public channels found</> : null}
                      <Provenance grade="A" confidence="high" source={src('Thesis deals.json; research/channel_matrix.csv')} extra={{ Unit: 'US$m, 2024 prices (thesis)' }} />
                    </dd></>}
                  </dl>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

export function ChAtlas() {
  const { data: atlas } = useData<AtlasRow[]>('atlas')
  const { data: brands } = useData<Brand[]>('brands')
  const { data: groups } = useData<Group[]>('groups')
  const { data: countries } = useData<Countries>('countries')
  const nC = atlas ? new Set(atlas.map((e) => e.country).filter((c) => c !== 'unk')).size : null
  const nG = atlas ? new Set(atlas.map((e) => e.group)).size : null
  return (
    <Chapter n={3} kicker="The industry atlas" title={<>Behind {nG ?? '…'} funded groups sit <Hl c="var(--ownership)">{atlas?.length ?? '…'} legal entities</Hl> in {nC ?? '…'} countries, and the brands are often held elsewhere.</>}
      deeper={[{ to: '/network', label: 'Network of groups and entities' }, { to: '/explorer', label: 'Firm dossiers' }]}>
      <Prose>
        <p>The thesis sees one borrower per deal. Registries and filings show the groups those borrowers belong to: operating companies, holding companies and joint ventures.
          Brands people recognise are often held outside the funded company. Ülker’s best-known trademarks sit with Yıldız Holding rather than the borrower; CMI’s Pollo Campero marks
          are held in Luxembourg; Naturasol’s marks are held by one shareholder, counted here and not named.</p>
      </Prose>
      {atlas && countries ? <AtlasGrid atlas={atlas} countries={countries} /> : <p aria-busy="true">Loading…</p>}
      {brands && groups && <BrandLookup brands={brands} groups={groups} />}
    </Chapter>
  )
}
