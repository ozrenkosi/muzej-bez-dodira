import { CONFIG } from './config.js'
import { getAimPoint } from './aim-assist.js'
const selector = 'button:not(:disabled),a[href]'
export class Interaction {
  constructor() {
    this.clear()
    for (const event of ['resize', 'scroll', 'transitionend', 'animationend'])
      window.addEventListener(event, () => this.invalidate(), true)
    document.fonts?.ready.then(() => this.invalidate())
  }
  invalidate() {
    this.rects = null
  }
  clear() {
    this.hover(null)
    this.drag = null
    this.invalidate()
  }
  hover(target) {
    if (this.current === target) return
    this.current?.classList.remove('gesture-hover')
    this.current = target
    target?.classList.add('gesture-hover')
  }
  valid = (target) =>
    Boolean(
      target?.isConnected &&
      !target.closest('[inert],[hidden],[aria-hidden="true"]') &&
      !target.disabled,
    )
  at(x, y) {
    return document.elementFromPoint(
      Math.min(innerWidth - 1, x * innerWidth),
      Math.min(innerHeight - 1, y * innerHeight),
    )
  }
  aim(x, y) {
    const direct = this.at(x, y)?.closest(selector)
    if (this.valid(direct)) return { x, y, target: direct }
    this.rects ??= new Map(
      [...document.querySelectorAll(selector)]
        .filter(this.valid)
        .map((el) => [el, el.getBoundingClientRect()]),
    )
    const aim = getAimPoint(
      x,
      y,
      this.rects.keys(),
      innerWidth,
      innerHeight,
      CONFIG.aim.radius,
      this.current,
      this.rects,
    )
    if (this.valid(aim.target) && aim.target.contains(this.at(aim.x, aim.y))) return aim
    return { x, y, target: null }
  }
  scroll(data) {
    if (data.shape !== 'pinch') {
      this.drag = null
      return
    }
    const el =
      this.drag?.el || this.at(data.x, data.y)?.closest('.panel-inner,#homeScreen,.gesture-guide')
    if (!el || el.closest('[inert],[hidden]')) return
    if (this.drag) el.scrollTop -= (data.y - this.drag.y) * innerHeight
    this.drag = { el, y: data.y }
  }
}
