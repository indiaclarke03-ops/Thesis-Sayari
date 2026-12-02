/** Fixed channel colours (validated; see src/styles/tokens.css and research log S012). Never cycle hues. */
export const CHANNELS = [
  { key: 'thesis_dfi', label: 'Thesis DFI money', edge: 'lends', color: 'var(--ch-thesis)' },
  { key: 'litigation_link', label: 'Lawsuit against food regulation', edge: 'sued', color: 'var(--ch-sued)' },
  { key: 'sovereign_or_public_pension_fund', label: 'Sovereign or public pension fund', edge: 'holds', color: 'var(--ch-fund)' },
  { key: 'state_equity', label: 'State equity', edge: 'owns', color: 'var(--ch-state)' },
  { key: 'subsidy_or_tax_incentive', label: 'Subsidy or tax incentive', edge: 'subsidises', color: 'var(--ch-subsidy)' },
  { key: 'procurement', label: 'Government as customer', edge: 'contracts with', color: 'var(--ch-procure)' },
  { key: 'other_dfi_or_eca', label: 'Other public lender', edge: 'lends', color: 'var(--ch-dfi)' },
  { key: 'dfi_as_shareholder', label: 'Lender as shareholder', edge: 'owns', color: 'var(--ch-owner)' },
] as const
export type ChannelKey = (typeof CHANNELS)[number]['key']
export const channelColor = (k: string) => CHANNELS.find((c) => c.key === k)?.color ?? 'var(--ink-3)'
export const channelLabel = (k: string) => CHANNELS.find((c) => c.key === k)?.label ?? k.replace(/_/g, ' ')

/** Network edge types → colour. Ownership is ink; trade edges are neutral. */
export const EDGE_COLOR: Record<string, string> = {
  lends: 'var(--ch-thesis)', owns: 'var(--ownership)', holds: 'var(--ch-fund)', subsidises: 'var(--ch-subsidy)',
  'contracts with': 'var(--ch-procure)', 'officer of': 'var(--ch-state)', sued: 'var(--ch-sued)', 'buys from': 'var(--ink-3)', 'ships to': 'var(--ink-3)',
}

/** Amount types are never added together. Human labels for each unit. */
export const AMOUNT_TYPE_LABEL: Record<string, string> = {
  dfi_commitment_thesis: 'thesis DFI commitment (US$m, 2024 prices)', loan_commitment: 'loan commitment', equity_investment: 'equity investment',
  guarantee: 'guarantee', holding_market_value: 'holding market value', ownership_pct_only: 'ownership %', subsidy_award: 'subsidy award',
  tax_incentive_value: 'tax incentive value', procurement_obligation: 'procurement obligation', export_credit: 'export credit',
  no_amount_disclosed: 'no amount disclosed', shipment_count: 'shipment records',
}
