import { CONFIG } from './config.js'
import { local } from './local.js'
const cfg = CONFIG.gallery
function request(url) {
  return new Promise((resolve) => {
    const pic = new Image()
    const timer = setTimeout(() => finish(null), cfg.timeout)
    function finish(value) {
      clearTimeout(timer)
      pic.onload = pic.onerror = null
      if (!value) pic.removeAttribute('src')
      resolve(value)
    }
    pic.onload = () => finish(pic.src)
    pic.onerror = () => finish(null)
    pic.src = url
  })
}
/** Cache the most recently requested images, evict failures immediately. */
export class ImageLoader {
  constructor(load = request) {
    this.cache = new Map()
    this.load = load
  }
  async fetch(art, small) {
    const item = local[art.id]
    if (item) {
      const image = await this.load(small ? item.thumb : item.full)
      if (image) return image
    }
    if (
      globalThis.navigator?.onLine === false ||
      new URLSearchParams(globalThis.location?.search).get('offline') === '1'
    )
      return null
    for (let i = 0; i <= cfg.retries; i++) {
      const result = await this.load(
        small ? art.image.replace('width=1600', 'width=640') : art.image,
      )
      if (result) return result
    }
    return null
  }
  get(art, small = false) {
    const key = art.id + small
    const task = this.cache.get(key) || this.fetch(art, small)
    this.cache.delete(key)
    this.cache.set(key, task)
    if (this.cache.size > cfg.cacheSize) this.cache.delete(this.cache.keys().next().value)
    task.then((value) => {
      if (!value && this.cache.get(key) === task) this.cache.delete(key)
    })
    return task
  }
}
