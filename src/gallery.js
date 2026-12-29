import { artworks, exhibitions } from './artworks.js'
import { ImageLoader } from './image-loader.js'
import { CONFIG } from './config.js'
const $ = (id) => document.getElementById(id)
const num = (n) => String(n).padStart(2, '0')
export class Gallery {
  constructor(change) {
    this.loader = new ImageLoader()
    this.change = change
    this.panes = ['A', 'B'].map((k) => ({
      el: $('artPane' + k),
      img: $('artImage' + k),
      label: $('fallback' + k),
    }))
    this.works = artworks
    this.index = this.active = 0
    this.render()
    window.addEventListener('online', () => {
      this.covers()
      if (this.visible && !this.busy) this.paint(this.panes[this.active], this.work)
    })
  }
  get visible() {
    return !$('gallery').hidden
  }
  get open() {
    return $('infoPanel').classList.contains('open')
  }
  get work() {
    return this.works[this.index]
  }
  render() {
    this.cards = exhibitions.map((e) => {
      const works = artworks.filter((a) => a.exhibition === e.id)
      const cover = works.find((a) => a.featured)
      const button = document.createElement('button')
      button.className = 'exhibition-card'
      button.dataset.exhibition = e.id
      for (const [name, value] of Object.entries({
        count: num(works.length) + ' DJELA',
        title: e.title,
        description: e.description,
      })) {
        const span = document.createElement('span')
        span.className = 'exhibition-card-' + name
        span.textContent = value
        button.append(span)
      }
      button.onclick = () => this.select(works, button)
      $('exhibitionGrid').append(button)
      return { button, cover }
    })
    this.covers()
    $('allWorksButton').onclick = () => this.select(artworks, $('allWorksButton'))
  }
  covers() {
    for (const { button, cover } of this.cards) {
      button.style.setProperty(
        '--card-image',
        'url("' + new URL(cover.fallback, document.baseURI).href + '")',
      )
      button.classList.add('demo')
      this.loader.get(cover, true).then((url) => {
        if (url) {
          button.classList.remove('demo')
          button.style.setProperty('--card-image', 'url("' + url + '")')
        }
      })
    }
  }
  stop() {
    this.transition?.abort()
    this.transition = null
    this.busy = false
    for (const pane of this.panes) {
      pane.token = null
      pane.el.className = 'art-pane'
      pane.el.setAttribute('aria-hidden', 'true')
    }
    this.active = this.index = 0
  }
  screen(home) {
    $('homeScreen').hidden = !home
    $('gallery').hidden = $('galleryFooter').hidden = home
    $('app').classList.toggle('home-view', home)
    $('app').classList.remove('compact')
    this.change()
  }
  select(works, button) {
    this.stop()
    this.origin = button
    this.works = works
    this.screen(false)
    this.panes[0].el.classList.add('active')
    this.panes[0].el.setAttribute('aria-hidden', 'false')
    this.paint(this.panes[0], this.work)
    this.meta()
    this.preload()
    $('infoButton').focus({ preventScroll: true })
  }
  home(reset = false) {
    this.info(false)
    this.stop()
    this.works = artworks
    this.screen(true)
    if (reset) {
      $('homeScreen').scrollTop = 0
      this.origin = null
    }
    const focus = this.origin || $('app')
    focus.focus({ preventScroll: true })
  }
  paint(pane, art) {
    const token = Symbol()
    pane.token = token
    pane.label.classList.add('visible')
    pane.label.textContent = 'UČITAVANJE · DEMO ILUSTRACIJA'
    pane.img.src = art.fallback
    pane.img.alt = 'Demo ilustracija za djelo ' + art.title
    this.loader.get(art).then((url) => {
      if (pane.token !== token) return
      if (!url) {
        pane.label.textContent = 'DEMO ILUSTRACIJA · REPRODUKCIJA NEDOSTUPNA'
        return
      }
      pane.img.src = url
      pane.img.alt = art.alt
      pane.label.classList.remove('visible')
    })
  }
  meta() {
    const a = this.work
    const fields = {
      workTitle: a.title,
      workKicker: a.style.toLocaleUpperCase('hr') + ' · ' + a.year,
      workArtist: a.author + ' · ' + a.museum,
      workIndex: num(this.index + 1) + ' / ' + num(this.works.length),
      infoHeading: a.title,
      infoStyle: a.style.toLocaleUpperCase('hr'),
      infoArtist: a.author + ' · ' + a.year,
      infoOriginal: a.original,
      infoDescription: a.description,
      infoVisualDescription: a.visualDescription,
      infoMuseum: a.museum,
    }
    for (const [id, value] of Object.entries(fields)) $(id).textContent = value
    $('infoSource').href = a.source
    document.querySelector('.panel-inner').scrollTop = 0
  }
  preload() {
    const n = this.works.length
    for (const offset of [1, -1, 2, -2]) this.loader.get(this.works[(this.index + offset + n) % n])
  }
  navigate(direction) {
    if (!this.visible || this.busy || this.open) return false
    this.busy = true
    const ctrl = (this.transition = new AbortController())
    const old = this.panes[this.active]
    this.active = 1 - this.active
    const next = this.panes[this.active]
    this.index = (this.index + direction + this.works.length) % this.works.length
    this.paint(next, this.work)
    this.meta()
    const button = $(direction > 0 ? 'nextButton' : 'prevButton')
    button.classList.add('flash')
    old.el.setAttribute('aria-hidden', 'true')
    next.el.setAttribute('aria-hidden', 'false')
    const finish = () => {
      if (ctrl.signal.aborted) return
      ctrl.abort()
      old.el.className = 'art-pane'
      next.el.className = 'art-pane active'
      this.busy = false
      this.transition = null
      this.preload()
    }
    const timer = setTimeout(finish, CONFIG.gallery.transitionLimit)
    ctrl.signal.onabort = () => {
      clearTimeout(timer)
      button.classList.remove('flash')
    }
    next.el.addEventListener(
      'animationend',
      (e) => {
        if (e.target === next.el) finish()
      },
      { signal: ctrl.signal },
    )
    old.el.className = 'art-pane active ' + (direction > 0 ? 'exit-left' : 'exit-right')
    next.el.className = 'art-pane ' + (direction > 0 ? 'enter-right' : 'enter-left')
    return true
  }
  info(open) {
    if (!this.visible || open === this.open) return false
    const panel = $('infoPanel')
    if (open) this.restore = document.activeElement
    panel.inert = !open
    panel.classList.toggle('open', open)
    panel.setAttribute('aria-hidden', String(!open))
    $('infoButton').setAttribute('aria-expanded', String(open))
    for (const el of document.querySelectorAll('header,#gallery,#galleryFooter')) el.inert = open
    if (open) $('closeInfoButton').focus({ preventScroll: true })
    else (this.restore?.closest('button') || $('infoButton')).focus({ preventScroll: true })
    this.change()
    return true
  }
}
