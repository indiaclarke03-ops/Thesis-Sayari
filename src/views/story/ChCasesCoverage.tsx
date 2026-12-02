import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, src, useTip, ViewToggle } from './common'

/* ---------------------------------------------------------------- 9. case files */
interface CaseFile { slug: string; file: string; markdown: string }
/** Selection rules, as stated in research/cases/README.md (one per case, in order). */
const RULES: Record<string, string> = {
  'coca-cola-system': 'Rule 1: largest money shift after re-tracing ownership',
  'atlantic-grupa': 'Rule 2: most public channels reaching one group (Coca-Cola system already taken)',
  'pepsico-mexico': 'Rule 3: funding and litigation in the same group',
  podravka: 'Rule 4: largest state ownership stake in a funded firm',
  'pran-rfl': 'Rule 5: strongest upstream risk link from a funded plant',
  edita: 'Rule 6: clearest revolving-door case (Podravka already taken)',
}
const strip = (s: string) => s.replace(/\*\*|`/g, '')

export function ChCases() {
  const { data: cases } = useData<CaseFile[]>('cases')
  return (
    <Chapter n={9} kicker="Case files" title={<><Hl>{cases?.length ?? 6} case files</Hl>, each chosen by a rule stated in advance and applied in order.</>}
      deeper={[{ to: '/cases', label: 'All case files' }]}>
      <Prose>
        <p>Six dossiers, chosen in order by six rules. If a rule picks a group an earlier rule already chose, the next-ranked group is used. Units are never added across channels.
          <Provenance grade="A" confidence="high" source={src('research/cases/README.md')} logId="S012 (M11)" /></p>
      </Prose>
      {!cases ? <p aria-busy="true">Loading…</p> : (
        <ol className="st-cases">
          {cases.map((c) => {
            const md = c.markdown.replace(/\s+/g, ' ')
            const title = (/^#\s+(?:Case \d+:\s*)?(.*?)\s*\*\*Thesis view/.exec(md)?.[1] ?? c.slug).trim()
            const [name, ...rest] = title.split(': ')
            const thesis = strip(/\*\*Thesis view:\*\*\s*(.*?)(?:\s#{2}\s|$)/.exec(md)?.[1] ?? '')
            return (
              <li key={c.slug}>
                <Link to={`/case/${c.slug}`} className="card st-case">
                  <span className="kicker">{RULES[c.slug] ?? 'Case file'}</span>
                  <h3>{name}</h3>
                  {rest.length > 0 && <p className="st-case__q">{rest.join(': ')}</p>}
                  <p className="st-case__thesis">{thesis.length > 170 ? thesis.slice(0, 168).replace(/\s\S*$/, '') + '…' : thesis}</p>
                  <span className="st-case__go">Open the dossier →</span>
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </Chapter>
  )
}

/* ---------------------------------------------------------------- 10. coverage */
interface Cov { country_iso3: string; name: string; depth_tier: string; has_registry_with_shareholders: string; pep_historic: string; has_asset_declarations: string; n_sources: number }
const TIERS = [
  { key: 'deep', label: 'Deep', note: 'registry with shareholders, PEP source and trade data', mix: 88 },
  { key: 'medium', label: 'Medium', note: '2 of those 3', mix: 62 },
  { key: 'thin', label: 'Thin', note: '1 of the 3', mix: 38 },
  { key: 'none', label: 'None', note: 'none of the 3', mix: 16 },
]

export function ChCoverage() {
  const { data: cov } = useData<{ countries: Cov[] }>('coverage')
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const cs = cov?.countries ?? []
  const tiers = TIERS.map((t) => ({ ...t, rows: cs.filter((c) => c.depth_tier === t.key) }))
  const noSh = cs.filter((c) => c.has_registry_with_shareholders !== 'Y').length
  const pepH = cs.filter((c) => c.pep_historic === 'Y').length
  const assets = cs.filter((c) => c.has_asset_declarations === 'Y').length
  return (
    <Chapter n={10} kicker="What Sayari can and can’t see" title={<>In <Hl>{cov ? noSh : '…'} of {cov ? cs.length : '…'} countries</Hl> scanned, Sayari has no registry that lists shareholders. What can be seen depends on where a firm is registered.</>}
      deeper={[{ to: '/coverage', label: 'Coverage by country and source type' }, { to: '/method', label: 'Method and limits' }]}>
      <Prose>
        <p>Registry coverage varies enormously. Where no public register carries shareholders, ownership has to come from the lenders’ disclosures or company filings, and an empty result
          means “not visible”, not “not there”. Registry data also has blind spots everywhere: nominee shareholders, missing percentages, and holdings recorded only by country of owner.
          The three former ministers in chapter 5 were not flagged by Sayari’s PEP data; the clearest findings came from pairing the graph with primary documents.</p>
      </Prose>
      <figure className="st-fig" aria-labelledby="cov-cap">
        <div className="st-fighead">
          <h3 id="cov-cap" className="st-h3">{cs.length} countries scanned, by depth of Sayari coverage</h3>
          <ViewToggle mode={mode} set={setMode} label="Coverage tiers" />
        </div>
        {!cov ? <p aria-busy="true">Loading…</p> : mode === 'chart' ? (
          <div ref={box}>
            <div className="st-seg" role="img" aria-label={tiers.map((t) => `${t.label}: ${t.rows.length} countries`).join('; ')}>
              {tiers.map((t) => (
                <span key={t.key} className={`st-seg__part st-seg__part--${t.key}`} style={{ flexGrow: t.rows.length, ['--mix' as string]: `${t.mix}%` }}
                  {...bind(<><b className="num">{t.rows.length} countries</b><span>{t.label}: {t.note}</span><span className="st-tip__sub">{t.rows.slice(0, 8).map((r) => r.name).join(', ')}{t.rows.length > 8 ? '…' : ''}</span></>)}>
                  <span className="num">{t.rows.length}</span>
                </span>
              ))}
            </div>
            <ul className="st-legend" aria-label="Legend">
              {tiers.map((t) => <li key={t.key}><i className="st-key" style={{ background: `color-mix(in oklab, var(--ink) ${t.mix}%, var(--paper))` }} aria-hidden="true" /><b>{t.label}</b>: {t.note}</li>)}
            </ul>
            {layer}
          </div>
        ) : (
          <div className="tablewrap st-tall" tabIndex={0} role="region" aria-label="Coverage tier by country, table">
            <table className="table">
              <thead><tr><th scope="col">Country</th><th scope="col">Tier</th><th scope="col">Sources</th><th scope="col">Registry with shareholders</th><th scope="col">Historic PEP data</th></tr></thead>
              <tbody>{cs.map((c) => <tr key={c.country_iso3}><td><Link to={`/country/${c.country_iso3}`}>{c.name}</Link></td><td>{c.depth_tier}</td><td className="num">{c.n_sources}</td><td>{c.has_registry_with_shareholders}</td><td>{c.pep_historic}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        {cov && (
          <div className="ct-stats st-stats" role="list">
            <div role="listitem"><b>{noSh}<small> of {cs.length}</small></b><span>countries with no registry in Sayari that carries shareholders</span></div>
            <div role="listitem"><b>{pepH}</b><span>countries with historic PEP data</span></div>
            <div role="listitem"><b>{assets}</b><span>countries with asset declarations</span>
              <Provenance grade="A" confidence="high" source={src('research/m0_country_scores.csv (Sayari source catalogue)', 'sayari')} logId="S007 (M0)" extra={{ Note: 'a description of the data' }} /></div>
          </div>
        )}
      </figure>
    </Chapter>
  )
}
