import type { ChannelState } from '../../../data/types'

export const STATE_TEXT: Record<ChannelState, string> = {
  found: 'Found', searched_none: 'Searched, not found in the sources searched', not_searched: 'Not searched',
}

/** Three states told apart by shape, not colour alone: filled disc, hollow ring, short dash. */
export function CellMark({ state, color }: { state: ChannelState; color: string }) {
  return (
    <svg className="mx-mark" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      {state === 'found' && <circle cx="9" cy="9" r="7" fill={color} />}
      {state === 'searched_none' && <circle cx="9" cy="9" r="5.5" fill="none" stroke="var(--ink-3)" strokeWidth="1.5" />}
      {state === 'not_searched' && <line x1="5" y1="9" x2="13" y2="9" stroke="var(--ink-3)" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  )
}
