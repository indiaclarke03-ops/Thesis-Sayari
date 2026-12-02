/* Network data contracts (public/data/network.json) and pure helpers for the /network view. */
import { EDGE_COLOR } from '../../../lib/channels'
import type { Source } from '../../../data/types'

export type NodeType = 'group' | 'lender' | 'body' | 'litigant_parent' | 'country' | 'official'
export interface NNode {
  id: string; label: string; type: NodeType; tier?: string; t1?: number; slug?: string; iso3?: string
  office?: string; office_dates?: string
}
export interface NLink {
  source: string; target: string; type: string; grade: string; confidence: string; source_label: string
  usd_m?: number; channel?: string; n?: number; relation?: string; rows?: number
}
export interface Network { nodes: NNode[]; links: NLink[]; edge_types: string[] }

export const NODE_TYPES: { key: NodeType; label: string }[] = [
  { key: 'group', label: 'Funded parent group (size: thesis Tier 1 US$m)' },
  { key: 'lender', label: 'Thesis development lender' },
  { key: 'body', label: 'Other public body' },
  { key: 'litigant_parent', label: 'Litigating parent outside the 82 groups' },
  { key: 'country', label: 'Country (lawsuits, trade)' },
  { key: 'official', label: 'Named office-holder (PEP, with office and dates)' },
]
export const NODE_TYPE_SHORT: Record<NodeType, string> = {
  group: 'Funded parent group', lender: 'Thesis lender', body: 'Public body', litigant_parent: 'Litigating parent',
  country: 'Country', official: 'Office-holder (PEP)',
}

export const EDGE_LABEL: Record<string, string> = {
  lends: 'lends to', owns: 'owns a stake in', holds: 'holds shares in', subsidises: 'subsidises', 'contracts with': 'awarded contracts to',
  'officer of': 'is an officer of', sued: 'sued a government in', 'buys from': 'imports from', 'ships to': 'exports to',
}
export const EDGE_LEGEND: { key: string; label: string }[] = [
  { key: 'lends', label: 'Lends (thesis DFI money)' },
  { key: 'lends_other', label: 'Lends (other public lender)' },
  { key: 'owns', label: 'Owns (equity)' },
  { key: 'holds', label: 'Holds (sovereign / public pension fund)' },
  { key: 'subsidises', label: 'Subsidises' },
  { key: 'contracts with', label: 'Contracts with (procurement)' },
  { key: 'officer of', label: 'Officer of' },
  { key: 'sued', label: 'Sued (lawsuits against food regulation)' },
  { key: 'buys from', label: 'Imports from (trade records)' },
  { key: 'ships to', label: 'Exports to (trade records)' },
]

/** Copper is reserved for thesis DFI money: "lends" edges from other public lenders take the other-DFI hue. */
export const edgeKey = (l: NLink) => (l.type === 'lends' && l.channel === 'other_dfi_or_eca' ? 'lends_other' : l.type)
export const edgeColor = (k: string) => (k === 'lends_other' ? 'var(--ch-dfi)' : EDGE_COLOR[k] ?? 'var(--ink-3)')
export const isTrade = (t: string) => t === 'buys from' || t === 'ships to'

export const radius = (n: NNode) => {
  switch (n.type) {
    case 'group': return 3.5 + Math.sqrt(n.t1 ?? 0) * 0.6
    case 'lender': return 10
    case 'litigant_parent': return 7
    case 'official': return 4.5
    case 'country': return 5
    default: return 3.5
  }
}

/** One measure per edge, in that edge's own unit. Never summed across edges. */
export function edgeMeasure(l: NLink): string | null {
  if (l.type === 'lends' && !l.channel && l.usd_m != null) return `US$${l.usd_m.toLocaleString('en-US', { maximumFractionDigits: 1 })}m thesis Tier 1 (2024 prices)`
  if (l.type === 'sued' && l.n != null) return `${l.n} lawsuit${l.n === 1 ? '' : 's'}`
  if (isTrade(l.type) && l.rows != null) return `${l.rows} trade-record row${l.rows === 1 ? '' : 's'}`
  return null
}

export const linkSource = (l: NLink): Source => ({
  label: l.source_label, url: null,
  type: /^sayari/i.test(l.source_label) ? 'sayari' : /^thesis|research/i.test(l.source_label) ? 'primary' : l.grade === 'A' ? 'primary' : 'secondary',
})

export function nodeHref(n: NNode): string | null {
  if (n.type === 'group' && n.slug) return `/firm/${n.slug}`
  if ((n.type === 'body' || n.type === 'lender') && n.slug) return `/body/${n.slug}`
  if (n.type === 'country' && n.iso3) return `/country/${n.iso3}`
  if (n.type === 'litigant_parent' && n.id === 'p:pepsico') return '/case/pepsico-mexico'
  return null
}

export const splitList = (s: string) => (s ? s.split(',').filter(Boolean) : [])
