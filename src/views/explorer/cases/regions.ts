/* World Bank regions for the 100 countries in the M0 coverage scan (used only to filter the coverage heatmap). */
const R: Record<string, string[]> = {
  'Europe & Central Asia': ['TUR', 'POL', 'HRV', 'ALB', 'ARM', 'AUT', 'AZE', 'BEL', 'BIH', 'BLR', 'CHE', 'DEU', 'DNK', 'ESP', 'EST', 'FIN', 'FRA', 'GEO', 'GRC',
    'HUN', 'IRL', 'ITA', 'KAZ', 'KGZ', 'LVA', 'MDA', 'MKD', 'MNE', 'NLD', 'PRT', 'ROU', 'RUS', 'SRB', 'SVK', 'SVN', 'SWE', 'TJK', 'TKM', 'UKR', 'UZB', 'XKX',
    'GBR', 'LUX', 'CYP'],
  'Latin America & Caribbean': ['MEX', 'ARG', 'BLZ', 'BOL', 'BRA', 'CHL', 'COL', 'CRI', 'ECU', 'GTM', 'GUY', 'HTI', 'JAM', 'NIC', 'PER', 'SLV', 'URY'],
  'Sub-Saharan Africa': ['AGO', 'CIV', 'CMR', 'ETH', 'GAB', 'GHA', 'GIN', 'KEN', 'LBR', 'MLI', 'MOZ', 'MWI', 'NGA', 'RWA', 'SEN', 'SLE', 'TZA', 'UGA', 'ZAF', 'ZMB'],
  'Middle East & North Africa': ['EGY', 'IRQ', 'JOR', 'MAR', 'TUN', 'YEM', 'SAU', 'ARE'],
  'South Asia': ['BGD', 'IND', 'LKA', 'NPL', 'PAK'],
  'East Asia & Pacific': ['CHN', 'IDN', 'MNG', 'PNG', 'VNM'],
  'North America': ['USA'],
}
export const REGIONS = Object.keys(R)
export const REGION_OF: Record<string, string> = Object.fromEntries(Object.entries(R).flatMap(([r, isos]) => isos.map((i) => [i, r])))
/** The six home countries scanned in addition to the 94 thesis deal countries. */
export const HOME_COUNTRIES = new Set(['GBR', 'USA', 'SAU', 'ARE', 'LUX', 'CYP'])
