import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Source } from '../../../data/types'
import { AMOUNT_TYPE_LABEL } from '../../../lib/channels'

/* ------------------------------------------------------------------ local data contracts (public/data/*.json) */
export interface Rec {
  kind: string; group: string | null; subject: string; relation: string; object: string
  amount: number | null; amount_type: string | null; currency: string | null; date: string | null; country: string | null
  grade: string; confidence: string; source: string; source_url: string | null
}
export interface BodyLink {
  group: string; group_slug: string | null; channel: string; amount: number | null; currency: string | null; amount_type: string
  date: string | null; grade: string; confidence: string; source: Source; retrieved: string | null
}
export interface Body {
  name: string; slug: string; is_thesis_lender: boolean; kinds: string[]; countries: string[]; n_groups: number; groups: string[]
  per_group_by_unit: Record<string, Record<string, number>>; links: BodyLink[]
}
export interface CoverageRow {
  country_iso3: string; n_sources: number; has_registry_with_shareholders: string; has_pep: string; pep_historic: string; has_trade: string
  trade_window: string; has_ip: string; has_procurement: string; has_asset_declarations: string; depth_tier: string; name: string
}
export interface SourceTypeRow {
  country_iso3: string; source_type: string; n_sources: string; any_registry_with_shareholders: string; any_registry_with_directors: string
  queried: string; coverage_note: string
}
export interface Country {
  iso3: string; name: string; coverage: CoverageRow | null
  deals: { id: string; lender: string; year: number; company: string; parent: string | null; usd_m: number }[]
  groups: string[]; regulation: { domain: string; strength: string; year: number | null; end: number | null }[]
  lawsuits: { id: number; filed: number | null; plaintiff: string; law: string; m5_class: string }[]
  state_bodies: string[]; trade_rows: number
}
export interface Atlas { group: string; name: string; country: string; kind: string; relation: string; pct: number | null; as_of: string | null; grade: string; confidence: string; source: Source; retrieved: string | null }
export interface Brand { group: string; brand: string; owner: string; owner_country: string; registry: string; year: string; owner_in_group: string; grade: string; confidence: string; source: Source; retrieved: string | null }
export interface Flag { entity: string; group: string; flag: string; category: string; definition: string; date: string | null; group_level: boolean; grade: string; confidence: string; source: Source }
export interface Person { name: string; group: string; group_slug: string; entity: string; office: string; office_dates: string; role_at_firm: string; role_dates: string; which_first: string; food_policy_relevant: string; revolving_door: string; grade: string; confidence: string; source: Source; retrieved: string | null }
export interface StateLink { public_body: string; body_country: string; body_type: string; lender_as_shareholder: boolean; target: string; group: string; pct: number | null; pct_text: string | null; as_of: string | null; amount_type: string; grade: string; confidence: string; source: Source; retrieved: string | null }
export interface Trade { direction: string; result: string; group: string; firm: string; counterparty: string | null; counterparty_country: string | null; hs_code: string; product: string; period_from: string | null; period_to: string | null; shipments: number; coverage_note: string; grade: string; confidence: string; source: Source }

/* ------------------------------------------------------------------ helpers */
export const recSource = (r: { source: string; source_url: string | null }): Source => ({
  label: r.source, url: r.source_url && /^https?:\/\//.test(r.source_url) ? r.source_url : null,
  type: /^sayari/i.test(r.source) ? 'sayari' : /^thesis/i.test(r.source) ? 'primary' : 'secondary',
})
export const safeUrl = (u: string | null | undefined) => (u && /^https?:\/\//.test(u) ? u.split(' ')[0] : null)

export const amountLabel = (t: string | null | undefined) => (t ? AMOUNT_TYPE_LABEL[t] ?? t.replace(/_/g, ' ') : 'no amount')

/** Replace amount-type keys inside a free-text units string with their human labels. */
export const unitsText = (s: string) => s.replace(/\b([a-z]+(?:_[a-z]+)+)\b/g, (m) => AMOUNT_TYPE_LABEL[m] ?? m.replace(/_/g, ' '))

const nf = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: Math.abs(n) < 10 ? 2 : 1 })

/** An amount is only ever shown with its own unit. */
export function fmtAmount(amount: number | null, currency: string | null, amountType: string | null, text?: string | null): string {
  if (amount == null) return text || (amountType === 'no_amount_disclosed' ? 'no amount disclosed' : 'no amount')
  const c = (currency ?? '').trim()
  if (amountType === 'ownership_pct_only' || c === '%' || c === 'pct') return `${nf(amount)}%`
  if (amountType === 'shipment_count') return `${nf(amount)} shipment record${amount === 1 ? '' : 's'}`
  if (/^USD m \(2024\)$/.test(c)) return `US$${nf(amount)}m (2024 prices)`
  if (/^USD m$/.test(c)) return `US$${nf(amount)}m`
  if (c === 'USD') return `US$${nf(amount)}`
  return c ? `${nf(amount)} ${c}` : nf(amount)
}

/** "unit key" in bodies.per_group_by_unit is "amount_type|currency". */
export const splitUnitKey = (k: string) => { const [t, c] = k.split('|'); return { type: t, currency: c ?? null } }

export const caseSlug = (file: string | null) => (file ? file.replace(/^\d+_/, '') : null)
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

/** Litigant parents (as displayed) whose C1 common-control link (S008) runs to a funded group under another name.
 *  Only C1 links are mapped: shared-minority (FEMSA, GEPP, Jugos del Valle) and franchise-label bottlers (Bepensa, del Fuerte, Álica)
 *  are never attributed to a funded group. */
export const LITIGANT_ALIAS: Record<string, string> = {
  thecocacolacompany: 'Coca-Cola system', arcacontinental: 'Coca-Cola system', nestle: 'Nestle', nestl: 'Nestle',
}

export const M5_LABEL: Record<string, string> = {
  C1_common_control: 'common control with a funded borrower',
  C2_shared_minority: 'shared minority holder',
  C3_jv_partner: 'joint-venture partner',
  C4_non_tier1_or_historic: 'non-Tier-1 or historic link',
  C5_unconfirmed_below_publication_threshold: 'unconfirmed, below publication threshold',
  label_only: 'name match only',
  none_found: 'no ownership link found in the sources searched',
  plaintiff_unknown: 'plaintiff not identified',
  not_researched: 'not researched',
  not_in_scope: 'not in scope',
}

/** Search scope per module (build prompt §4): Tier B groups were searched only in M1, M3, M4 and M8. */
export type Module = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M8' | 'M9'
export const TIER_B_SCOPE: Module[] = ['M1', 'M3', 'M4', 'M8']
export const searched = (tier: 'A' | 'B', m: Module) => tier === 'A' || TIER_B_SCOPE.includes(m)

export function Empty({ state, what }: { state: 'none' | 'not_searched'; what: string }) {
  return state === 'none'
    ? <p className="ex-empty"><span className="ex-mark ex-mark--none" aria-hidden="true" /> Searched: no {what} found in the sources searched. That is not the same as none.</p>
    : <p className="ex-empty ex-empty--ns"><span className="ex-mark ex-mark--ns" aria-hidden="true" /> Not searched: {what} were researched for Tier A groups only.</p>
}

export function Loading({ error }: { error?: string | null }) {
  return <div className="page"><section className="section"><p className="muted">{error ? `Could not load the data: ${error}` : 'Loading…'}</p></section></div>
}

export function NotFoundIn({ what, back }: { what: string; back: ReactNode }) {
  return <div className="page"><section className="section"><span className="kicker">Not found</span><h1 className="ct-title">There is no {what} at this address.</h1><p>{back}</p></section></div>
}

export function GroupLink({ name, slugOf }: { name: string; slugOf: Map<string, string> }) {
  const s = slugOf.get(name)
  return s ? <Link to={`/firm/${s}`}>{name}</Link> : <>{name}</>
}

export function SectionHead({ id, kicker, title, children }: { id: string; kicker?: string; title: string; children?: ReactNode }) {
  return (
    <header className="ex-sechead">
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 id={id}>{title}</h2>
      {children && <div className="ex-sechead__note">{children}</div>}
    </header>
  )
}

export function GradeBadge({ g }: { g: string | null | undefined }) {
  if (!g) return null
  return <span className={`badge badge--${g.toLowerCase()}`} title={g === 'A' ? 'Grade A: primary record' : 'Grade B: Sayari relationship or reputable secondary source'}>{g}</span>
}

/** Client-side CSV of whatever rows are passed (filtered view). */
export function downloadCsv(filename: string, header: string[], rows: (string | number | null | undefined)[][]) {
  const esc = (v: string | number | null | undefined) => {
    const s = v == null ? '' : String(v)
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const csv = [header, ...rows].map((r) => r.map(esc).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const DATA_CSV_URL = `${import.meta.env.BASE_URL}data/records.csv`

/** channels.json record `channel` → matrix channel key. */
export const RECORD_CHANNEL: Record<string, string> = {
  sovereign_fund: 'sovereign_or_public_pension_fund', public_pension: 'sovereign_or_public_pension_fund', state_equity: 'state_equity',
  dfi_other: 'other_dfi_or_eca', tax_incentive: 'subsidy_or_tax_incentive', subsidy: 'subsidy_or_tax_incentive', procurement: 'procurement',
}

/**
 * Channel state for one group. Tier A: the channel matrix. Tier B groups were not scanned channel by channel, but M3
 * (state links) covered them, so the three ownership-type channels are derived from state.json (found / searched, none).
 */
export function channelStateOf(g: { tier: 'A' | 'B'; parent: string; channels: Record<string, 'found' | 'searched_none' | 'not_searched'> | null },
  key: string, state: StateLink[] | null | undefined): 'found' | 'searched_none' | 'not_searched' {
  if (g.channels) return g.channels[key] ?? 'not_searched'
  if (key === 'thesis_dfi') return 'found'
  const st = (state ?? []).filter((s) => s.group === g.parent)
  const has = (f: (s: StateLink) => boolean) => (st.some(f) ? 'found' : 'searched_none')
  if (key === 'dfi_as_shareholder') return has((s) => s.lender_as_shareholder)
  if (key === 'sovereign_or_public_pension_fund') return has((s) => !s.lender_as_shareholder && /sovereign|pension/.test(s.body_type))
  if (key === 'state_equity') return has((s) => !s.lender_as_shareholder && /soe|state/.test(s.body_type))
  return 'not_searched'
}
export const cleanQuote = (s: string) => s.replace(/^["“”\s]+|["“”\s]+$/g, '')

/** Sentence-case a channel label without lower-casing acronyms (DFI, PEP). */
export const lc = (s: string) => s.replace(/^[A-Z](?=[a-z])/, (m) => m.toLowerCase())
/** Amount-type label without its parenthetical unit (for places where the amount already carries the unit). */
export const amountKind = (t: string | null | undefined) => amountLabel(t).replace(/\s*\(.*\)$/, '')
