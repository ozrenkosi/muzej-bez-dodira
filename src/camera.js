import { CONFIG } from './config.js'
import { createDetector } from './inference.js'
const cfg = CONFIG.camera
function background() {
  const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
  let pending,
    closed = false
  worker.onmessage = ({ data }) =>
    data.error ? pending?.reject(Error(data.error)) : pending?.resolve(data)
  worker.onerror = (e) => pending?.reject(Error(e.message))
  function send(data, transfer = []) {
    return new Promise((resolve, reject) => {
      pending = { resolve, reject }
      worker.postMessage(data, transfer)
    })
  }
  return {
    init: () => send({ init: true }),
    close() {
      closed = true
      worker.terminate()
      pending?.reject(Error('Stopped'))
    },
    async run(video, t, width) {
      const frame = await createImageBitmap(video, {
        resizeWidth: width,
        resizeHeight: Math.round((width * video.videoHeight) / video.videoWidth),
      })
      if (closed) {
        frame.close()
        throw Error('Stopped')
      }
      return send({ frame, t }, [frame])
    },
  }
}
export class CameraTracker {
  constructor(video, frame, status, error) {
    Object.assign(this, { video, frame, status, error, epoch: 0 })
  }
  stop() {
    this.epoch++
    clearTimeout(this.timer)
    clearInterval(this.watchdog)
    cancelAnimationFrame(this.raf)
    this.video.cancelVideoFrameCallback?.(this.callback ?? 0)
    this.stream?.getTracks().forEach((track) => track.stop())
    this.stream = null
    this.video.onerror = null
    this.video.pause()
    this.video.srcObject = null
    this.detector?.close()
    this.detector = null
  }
  fail(message) {
    this.stop()
    this.error(message)
  }
  async start() {
    this.stop()
    const id = this.epoch
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Error('Koristite HTTPS ili localhost.')
      this.status('permission')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: cfg.width },
          height: { ideal: cfg.height },
          frameRate: { ideal: cfg.fps },
        },
        audio: false,
      })
      if (id !== this.epoch) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      this.stream = stream
      const lost = () => {
        if (id === this.epoch) this.fail('Prekinuta je veza s kamerom.')
      }
      stream.getVideoTracks()[0].addEventListener('ended', lost, { once: true })
      this.video.onerror = lost
      this.video.srcObject = stream
      this.status('loading')
      this.timer = setTimeout(() => {
        if (id === this.epoch) this.fail('Isteklo je vrijeme učitavanja modela.')
      }, cfg.modelTimeout)
      await this.video.play()
      if (id !== this.epoch) return
      if (cfg.worker && window.Worker && window.createImageBitmap && window.OffscreenCanvas) {
        try {
          const worker = (this.detector = background())
          await worker.init()
          if (id !== this.epoch) return
        } catch (error) {
          if (id !== this.epoch) return
          console.warn(error)
          this.detector?.close()
          this.detector = null
        }
      }
      if (!this.detector) {
        const detector = await createDetector()
        if (id !== this.epoch) {
          detector.close()
          return
        }
        this.detector = detector
      }
      clearTimeout(this.timer)
      this.status('ready')
      this.lastFrame = performance.now()
      this.watchdog = setInterval(() => {
        if (document.hidden) this.lastFrame = performance.now()
        else if (performance.now() - this.lastFrame > cfg.stall) lost()
      }, 1000)
      const video = this.video
      let lastTime = -1,
        lastRun = -Infinity,
        errors = 0,
        slow = 0,
        width = Math.min(cfg.width, video.videoWidth)
      const schedule = () => {
        if (video.requestVideoFrameCallback) this.callback = video.requestVideoFrameCallback(tick)
        else this.raf = requestAnimationFrame(tick)
      }
      const tick = async () => {
        if (id !== this.epoch) return
        const t = performance.now()
        if (
          video.readyState < 2 ||
          video.currentTime === lastTime ||
          t - lastRun < 1000 / cfg.fps - 2
        ) {
          schedule()
          return
        }
        lastRun = t
        lastTime = video.currentTime
        let result
        try {
          result = await this.detector.run(video, t, width)
          if (id !== this.epoch) return
          errors = 0
        } catch (error) {
          if (id !== this.epoch) return
          console.warn(error)
          if (++errors >= cfg.maxErrors) {
            this.fail('Praćenje je prekinuto.')
            return
          }
          result = { hands: [], sides: [], zone: null, present: false }
        }
        const end = performance.now()
        slow = end - t > 65 ? slow + 1 : 0
        if (slow >= 10 && width > 800) {
          width = Math.max(800, Math.round(width * 0.8))
          slow = 0
        }
        this.lastFrame = end
        try {
          this.frame(result, t)
        } finally {
          if (id === this.epoch) schedule()
        }
      }
      schedule()
    } catch (error) {
      if (id === this.epoch)
        this.fail(
          error.name === 'NotAllowedError' ? 'Pristup kameri nije dopušten.' : error.message,
        )
    }
  }
}
