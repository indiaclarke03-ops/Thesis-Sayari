import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { ChannelRecord, Deal, Group, Lawsuit } from './types'

const load = <T>(n: string): T => JSON.parse(readFileSync(new URL(`../../public/data/${n}.json`, import.meta.url), 'utf8'))
const meta = load<any>('meta')
const deals = load<Deal[]>('deals')
const groups = load<Group[]>('groups')
const lit = load<Lawsuit[]>('litigation')
const channels = load<{ records: ChannelRecord[]; matrix: Record<string, string | number>[] }>('channels')

describe('thesis anchors carried unchanged', () => {
  it('core Tier 1 is 6,432.6 over 153 deals and 82 groups', () => {
    expect(Math.round(deals.reduce((s, d) => s + d.t1, 0) * 10) / 10).toBe(6432.6)
    expect(deals).toHaveLength(153)
    expect(groups).toHaveLength(82)
    expect(meta.anchors.core_t1_label).toBe('at least US$6.43bn')
  })
  it('42.8% is paired with 26.8%', () => {
    expect(meta.anchors.coi_share).toBe(0.428)
    expect(meta.anchors.coi_share_cc_bottlers_own).toBe(0.268)
  })
  it('group totals equal the sum of their deals', () => {
    for (const g of groups) {
      const s = deals.filter((d) => d.parent === g.parent).reduce((a, d) => a + d.t1, 0)
      expect(Math.abs(s - g.t1)).toBeLessThan(0.1)
    }
  })
})

describe('M5 link rate', () => {
  it('C1 count and denominator are recomputable from the lawsuit rows', () => {
    const named = lit.filter((l) => l.plaintiff_type === 'Company' && l.m5_class !== 'plaintiff_unknown')
    const c1 = lit.filter((l) => l.m5_class === 'C1_common_control')
    expect(named.length).toBe(meta.m5.named_company_rows)
    expect(c1.length).toBe(meta.m5.c1_common_control)
    expect(c1.every((l) => l.grade === 'A' || l.grade === 'B')).toBe(true)
  })
  it('individual plaintiffs are never named', () => {
    expect(lit.filter((l) => l.plaintiff_type === 'Individuals').every((l) => /not named/.test(l.plaintiff))).toBe(true)
  })
})

describe('channels: counts, never cross-type sums', () => {
  it('matrix cells are channel states or counts only', () => {
    for (const row of channels.matrix)
      for (const [k, v] of Object.entries(row))
        if (!['group', 'slug', 'channel_count'].includes(k) && !k.endsWith('_units')) expect(['found', 'searched_none', 'not_searched']).toContain(v)
  })
  it('channel_count equals the number of found channels', () => {
    for (const g of groups.filter((x) => x.channels))
      expect(Object.values(g.channels!).filter((v) => v === 'found').length).toBe(g.channel_count)
  })
  it('every channel record carries exactly one amount_type', () => {
    expect(channels.records.every((r) => typeof r.amount_type === 'string' && !/[,+]/.test(r.amount_type))).toBe(true)
  })
})
