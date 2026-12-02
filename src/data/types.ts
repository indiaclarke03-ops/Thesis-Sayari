/** Public data contracts (public/data/*.json), produced by pipeline/build_public_data.py. */
export type Grade = 'A' | 'B'
export type Confidence = 'high' | 'medium'
export interface Source { label: string; url: string | null; type: 'sayari' | 'primary' | 'secondary' }
export interface Provenance { grade: Grade; confidence: Confidence; source: Source; retrieved: string | null }

export type AmountType =
  | 'dfi_commitment_thesis' | 'loan_commitment' | 'equity_investment' | 'guarantee' | 'holding_market_value'
  | 'ownership_pct_only' | 'subsidy_award' | 'tax_incentive_value' | 'procurement_obligation' | 'export_credit' | 'no_amount_disclosed'

export type ChannelKey = 'thesis_dfi' | 'dfi_as_shareholder' | 'other_dfi_or_eca' | 'state_equity'
  | 'sovereign_or_public_pension_fund' | 'subsidy_or_tax_incentive' | 'procurement' | 'litigation_link'
export type ChannelState = 'found' | 'searched_none' | 'not_searched'

export interface Group {
  parent: string; slug: string; tier: 'A' | 'B'; t1: number; n_t1: number; iso3s: string[]; lenders: Record<string, number>
  coi_grade: number | null; coi: boolean; n_lawsuits_thesis: number; channel_count: number | null
  channels: Record<ChannelKey, ChannelState> | null; channel_units: Partial<Record<ChannelKey, string>> | null
  offshore_deals: number; retraced_deals: number; atlas_entities: number; atlas_countries: number
  peps_named: number; peps_counted_not_named: number; flags: number; state_links: number; case_file: string | null
}

export interface Deal {
  id: string; lender: string; project_id: string; year: number; iso3: string | null; country: string; company: string
  parent: string | null; t1: number; sc_t1: number; measure: string; source_url: string; group_slug: string | null
  amount_type: 'dfi_commitment_thesis'
  retrace?: Provenance & { controlling_parent: string; borrower_type: string; same_as_thesis: string
    offshore_layer: boolean; offshore_jurisdictions: string[]; parent_hq_offshore_only: boolean }
}

export interface OwnershipEdge extends Provenance {
  deal_id: string | null; group: string | null; hop: number | null; child: string; parent: string
  parent_type: string; pct: number | null; as_of: string | null; jurisdiction: string | null; offshore: boolean
}

export type M5Class = 'C1_common_control' | 'C2_shared_minority' | 'C3_jv_partner' | 'C4_non_tier1_or_historic' | 'label_only'
  | 'none_found' | 'plaintiff_unknown' | 'not_researched' | 'not_in_scope' | string
export interface Lawsuit extends Partial<Provenance> {
  id: number; country: string; plaintiff: string; plaintiff_type: string; defendant: string; case: string; court: string
  filed: number | null; resolved: number | null; law: string; thesis_parent: string | null; m5_class: M5Class
  litigant_parent?: string; litigant_parent_display?: string; funded_entity?: string; path?: string
  funding_years?: string; funding_before_lawsuit?: string
}

export interface ChannelRecord extends Provenance {
  group: string | null; recipient: string; public_body: string; body_country: string; channel: string
  amount: number | null; amount_text: string | null; currency: string | null; amount_type: AmountType
  price_basis: string | null; date: string | null
}
