import { CONFIG } from './config.js'
import { HandSelector } from './hand-selector.js'
const cfg = CONFIG.gestures
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
const mean = (points) => ({
  x: points.reduce((s, p) => s + p.x, 0) / points.length,
  y: points.reduce((s, p) => s + p.y, 0) / points.length,
})
const pairs = [
  [8, 6, 5],
  [12, 10, 9],
  [16, 14, 13],
  [20, 18, 17],
]
/** Input landmarks are unmirrored. Cursor coordinates are mirrored exactly once. */
export function extractHand(
  points,
  { width = 1, height = 1, side, score, wasPinching = false } = {},
) {
  if (
    !points ||
    points.length < 21 ||
    points.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))
  )
    return null
  const p = points.map(({ x, y }) => ({ x: x * width, y: y * height }))
  const palm = mean([0, 5, 9, 13, 17].map((i) => points[i]))
  const base = distance(p[5], p[17])
  if (!base) return null
  const extended = pairs.map(
    ([tip, pip, mcp]) =>
      distance(p[tip], p[mcp]) > distance(p[pip], p[mcp]) * cfg.extension &&
      distance(p[tip], p[0]) > distance(p[pip], p[0]) * cfg.wristRatio,
  )
  const fingers = extended.filter(Boolean).length
  const single = extended[0] && fingers === 1
  const horizontal =
    single && Math.abs(p[8].x - p[5].x) > Math.abs(p[8].y - p[5].y) * cfg.pointSlope
  const contact = distance(p[4], p[8]) / base < (wasPinching ? cfg.pinchEnd : cfg.pinchStart)
  const outside = distance(p[8], p[0]) > distance(p[5], p[0]) * 1.12
  const pinch = contact && (outside || fingers >= 2 || wasPinching)
  const direction = p[8].x > p[5].x ? 'point_left' : 'point_right'
  const shape = pinch
    ? 'pinch'
    : horizontal
      ? direction
      : fingers >= 3
        ? 'open'
        : !fingers && !contact
          ? 'fist'
          : 'other'
  const cross = (p[5].x - p[0].x) * (p[17].y - p[0].y) - (p[5].y - p[0].y) * (p[17].x - p[0].x)
  // Use the model label with the signed palm area in image coordinates.
  const facing = !side || score < 0.7 || !cfg.checkPalm || (side === 'Left' ? cross > 0 : cross < 0)
  const xs = points.map((p) => p.x)
  return {
    x: 1 - palm.x,
    y: palm.y,
    raised: palm.y <= cfg.raisedLimit,
    shape,
    fingers,
    boxWidth: Math.max(...xs) - Math.min(...xs),
    side,
    score,
    facing,
  }
}
export function selectHand(hands) {
  return new HandSelector().select(
    (hands || [])
      .map((landmarks) => ({ landmarks, hand: extractHand(landmarks) }))
      .filter((c) => c.hand),
    0,
  )
}
export class GestureEngine {
  constructor(onState, onGesture, options = {}) {
    this.onState = onState
    this.onGesture = onGesture
    this.options = { ...cfg, ...options }
    this.reset()
  }
  reset() {
    this.last = null
    this.cooldown = 0
    this.consumed = null
    this.releaseStart = null
    this.info = false
    this.pair = null
    this.pose = null
    this.seen = false
  }
  lose(t = performance.now()) {
    if (this.last && t - this.last.t <= this.options.grace) return
    if (this.seen) this.onState({ seen: false, shape: 'none' })
    this.seen = false
    this.last = this.pose = this.pair = this.consumed = this.releaseStart = null
  }
  spread(hands, t, open) {
    const o = this.options
    const [a, b] = hands
    if (
      !a ||
      !b ||
      [a, b].some((h) => h.shape !== 'open' || h.facing === false) ||
      Math.abs(a.y - b.y) > o.verticalTolerance
    ) {
      if (this.pair && t - this.pair.last > o.maxFrameGap) this.pair = null
      return
    }
    const d = Math.abs(a.x - b.x)
    if (
      this.pair &&
      (this.pair.open !== open ||
        t - this.pair.start > o.spreadTimeout ||
        t - this.pair.last > o.maxFrameGap)
    )
      this.pair = null
    const starting = open ? d >= o.spreadApartDistance : d <= o.spreadTogetherDistance
    if (!this.pair && starting) this.pair = { open, start: t, d, last: t }
    const p = this.pair
    if (!p) return
    p.last = t
    if (starting && t - p.start >= (open ? o.closeHold : o.spreadHold)) p.armed = true
    if (!starting && !p.armed) {
      this.pair = null
      return
    }
    const finished = open ? d <= o.spreadTogetherDistance : d >= o.spreadApartDistance
    if (p.armed && finished && Math.abs(d - p.d) >= o.spreadDelta && t >= this.cooldown) {
      this.pair = null
      this.info = !open
      this.cooldown = t + o.spreadCooldown
      this.onGesture(open ? 'info-close' : 'info-open', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
    }
  }
  update(hand, t = performance.now(), hands = [hand], context = {}) {
    if (!hand) {
      this.lose(t)
      return
    }
    const o = this.options
    if (this.last && t - this.last.t > o.maxFrameGap) this.lose(t)
    const dt = this.last ? t - this.last.t : 0
    const alpha = this.last ? 1 - Math.exp(-dt / o.smoothing) : 1
    const x = this.last ? this.last.x + (hand.x - this.last.x) * alpha : hand.x
    const y = this.last ? this.last.y + (hand.y - this.last.y) * alpha : hand.y
    this.last = { x, y, t }
    this.seen = true
    const open = context.infoOpen ?? this.info
    const action =
      hand.shape === 'fist'
        ? 'click'
        : hand.raised && context.gallery !== false && !open
          ? { point_left: 'prev', point_right: 'next' }[hand.shape]
          : null
    if (this.consumed) {
      if (action === this.consumed) this.releaseStart = null
      else {
        this.releaseStart ??= t
        if (t - this.releaseStart >= o.release) {
          this.consumed = null
          this.releaseStart = null
        }
      }
    }
    if (!action || this.consumed) this.pose = null
    else if (this.pose?.action !== action)
      this.pose = {
        action,
        start: t,
        raw: hand,
        frames: 0,
        aim: action === 'click' ? context.targetAt?.(x, y) : null,
      }
    const p = this.pose
    if (p) {
      p.frames++
      if (
        action === 'click' &&
        (distance(p.raw, hand) > o.clickRadius ||
          (context.targetAt && (!p.aim?.target || !context.valid?.(p.aim.target))))
      )
        p.cancelled = true
    }
    const locked = action === 'click' && p && !p.cancelled
    const pos = locked && p.aim ? p.aim : { x, y, target: null }
    const progress = p && !p.cancelled ? Math.min(1, (t - p.start) / o.poseDuration) : 0
    this.onState({ ...hand, ...pos, seen: true, progress })
    if (progress === 1 && p.frames >= o.minFrames && t >= this.cooldown) {
      this.pose = null
      this.consumed = action
      this.cooldown = t + o.gestureCooldown
      this.onGesture(action, pos)
    }
    if (context !== false && context.gallery !== false) this.spread(hands, t, open)
    else this.pair = null
  }
}
