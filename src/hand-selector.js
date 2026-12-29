import { CONFIG } from './config.js'
export class HandSelector {
  reset() {
    this.last = null
  }
  select(candidates, t) {
    const previous = this.last
    const cost = ({ hand: h }) =>
      previous
        ? Math.hypot(previous.x - h.x, previous.y - h.y) +
          (h.side && previous.side && h.side !== previous.side ? 0.35 : 0) -
          0.025 * (h.score || 0)
        : (h.raised ? 0 : 1) + Math.abs(h.x - 0.5) * 0.1 - 0.05 * (h.score || 0)
    const best = [...candidates].sort((a, b) => cost(a) - cost(b))[0]
    if (previous && (!best || cost(best) > 0.33)) {
      if (t - previous.t < CONFIG.gestures.handSwitch) return null
      this.reset()
      if (best) best.switched = true
    }
    if (best) this.last = { ...best.hand, t }
    return best || null
  }
}
