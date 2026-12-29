import { CONFIG } from './config.js'
export class Idle {
  constructor() {
    this.touch()
  }
  touch(now = performance.now()) {
    this.last = now
    this.reset = false
  }
  step(now, ready, present, reading) {
    if (!ready) return 'active'
    if (present && reading) this.touch(now)
    const elapsed = now - this.last
    if (elapsed >= CONFIG.idle.reset && !this.reset) {
      this.reset = true
      return 'reset'
    }
    if (elapsed >= CONFIG.idle.welcome) return 'welcome'
    return elapsed >= CONFIG.idle.hint ? 'hint' : 'active'
  }
}
