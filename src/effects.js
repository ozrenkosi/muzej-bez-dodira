export class Effects {
  constructor(canvas, cursor) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.cursor = cursor
    this.particles = []
    this.running = false
    this.resize()
    window.addEventListener('resize', () => this.resize())
  }
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.w = innerWidth
    this.h = innerHeight
    this.canvas.width = Math.round(this.w * dpr)
    this.canvas.height = Math.round(this.h * dpr)
    this.canvas.style.width = this.w + 'px'
    this.canvas.style.height = this.h + 'px'
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  point(x, y) {
    this.cursor.style.left = x * 100 + '%'
    this.cursor.style.top = y * 100 + '%'
  }
  pulse(x = 0.5, y = 0.5, direction = 'info') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!this.running) {
      this.running = true
      this.prev = null
      requestAnimationFrame(this.draw)
    }
    const px = x * this.w,
      py = y * this.h
    this.particles.push({ kind: 'ring', x: px, y: py, life: 0, max: 650 })
    if (direction === 'next' || direction === 'prev') {
      const sign = direction === 'next' ? -1 : 1
      for (let i = 0; i < 22; i++)
        this.particles.push({
          kind: 'line',
          x: px + (Math.random() - 0.5) * 70,
          y: py + (Math.random() - 0.5) * 95,
          vx: sign * (100 + Math.random() * 260),
          vy: (Math.random() - 0.5) * 100,
          life: 0,
          max: 450 + Math.random() * 350,
        })
    }
  }
  draw = (t) => {
    if (!this.running) return
    const delta = this.prev ? Math.min(t - this.prev, 50) : 16
    this.prev = t
    this.ctx.clearRect(0, 0, this.w, this.h)
    this.particles = this.particles.filter((p) => p.life < p.max)
    for (const p of this.particles) {
      p.life += delta
      const n = Math.min(p.life / p.max, 1),
        alpha = (1 - n) * 0.75
      if (p.kind === 'ring') {
        this.ctx.beginPath()
        this.ctx.arc(p.x, p.y, 24 + 140 * n, 0, 2 * Math.PI)
        this.ctx.strokeStyle = `rgba(232,203,149,${alpha})`
        this.ctx.lineWidth = 2.4 * (1 - n) + 0.3
        this.ctx.stroke()
      } else {
        this.ctx.beginPath()
        this.ctx.moveTo(p.x + p.vx * n, p.y + p.vy * n)
        this.ctx.lineTo(p.x + p.vx * n - (p.vx > 0 ? 34 : -34) * (1 - n), p.y + p.vy * n)
        this.ctx.lineWidth = 2.5 * (1 - n)
        this.ctx.strokeStyle = `rgba(229,204,158,${alpha})`
        this.ctx.stroke()
      }
    }
    if (this.particles.length) requestAnimationFrame(this.draw)
    else this.running = false
  }
}
