import { Gallery } from './gallery.js'
import { Interaction } from './interaction.js'
import { CameraTracker } from './camera.js'
import { Effects } from './effects.js'
import { GestureEngine, extractHand } from './gesture.js'
import { HandSelector } from './hand-selector.js'
import { mapHandToDetectionZone } from './detection-zone.js'
import { drawHandHighlight, clearHandHighlight } from './preview.js'
import { Idle } from './idle.js'
const $ = (id) => document.getElementById(id)
const cursor = $('trackingCursor'),
  app = $('app'),
  overlay = $('idleOverlay')
const effects = new Effects($('fxCanvas'), cursor)
const interaction = new Interaction()
const selector = new HandSelector()
const idle = new Idle()
const gallery = new Gallery(() => {
  interaction.clear()
  $('guideButton').hidden = !gallery.visible
})
let mode = 'demo',
  present = false,
  noticeTimer,
  feedbackTimer,
  previousFocus
const pinches = new Map()
let uncertainSince = null
const sensor = (text) => {
  if ($('sensorStatus').textContent !== text) $('sensorStatus').textContent = text
}
function notice(text) {
  $('appNotice').textContent = text
  $('appNotice').classList.add('show')
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => $('appNotice').classList.remove('show'), 5500)
}
function feedback(text, icon, position = {}, direction = 'info') {
  $('feedbackText').textContent = text
  $('feedbackIcon').textContent = icon
  $('feedbackMessage').classList.add('show')
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => $('feedbackMessage').classList.remove('show'), 850)
  effects.pulse(position.x, position.y, direction)
}
function navigate(d, pos) {
  if (!gallery.navigate(d)) return
  app.classList.add('compact')
  feedback(
    d > 0 ? 'Sljedeće djelo' : 'Prethodno djelo',
    d > 0 ? '→' : '←',
    pos,
    d > 0 ? 'next' : 'prev',
  )
}
function info(open, pos) {
  if (gallery.info(open))
    feedback(open ? 'Informacije otvorene' : 'Informacije zatvorene', '✓', pos)
}
function action(type, pos) {
  if (mode !== 'ready' || overlay.classList.contains('show')) return
  if (type === 'next' || type === 'prev') navigate(type === 'next' ? 1 : -1, pos)
  else if (type === 'click') {
    if (interaction.valid(pos.target) && pos.target.contains(interaction.at(pos.x, pos.y))) {
      feedback('Odabrano', '✓', pos)
      pos.target.click()
    }
  } else info(type === 'info-open', pos)
}
const labels = {
  open: 'Pokazivač',
  fist: 'Odabir',
  pinch: 'Pomicanje',
  point_left: 'Lijevo',
  point_right: 'Desno',
  other: 'Otvorite dlan',
}
function handUI(data) {
  cursor.classList.toggle('visible', data.seen)
  if (!data.seen) {
    uncertainSince = null
    interaction.clear()
    return
  }
  wake()
  if (data.shape === 'other') {
    uncertainSince ??= performance.now()
    if (performance.now() - uncertainSince > 2200) app.classList.remove('compact')
  } else uncertainSince = null
  let aim = data
  if (data.shape === 'open') aim = interaction.aim(data.x, data.y)
  interaction.hover(aim.target || null)
  effects.point(aim.x, aim.y)
  cursor.classList.toggle('fist', data.shape === 'fist')
  cursor.style.setProperty('--progress', data.progress)
  $('cursorLabel').textContent = data.progress
    ? Math.round(data.progress * 100) + ' %'
    : labels[data.shape]
  interaction.scroll(data)
  sensor(
    data.shape === 'other' && data.boxWidth < 0.075
      ? 'Približite se ili osvijetlite ruku'
      : labels[data.shape],
  )
}
const engine = new GestureEngine(handUI, action)
function frame({ zone, hands, sides, present: body }, t) {
  present = body
  const candidates = hands
    .map((landmarks, i) => {
      const meta = sides[i] || {}
      const key = meta.side || i
      const raw = extractHand(landmarks, {
        width: video.videoWidth,
        height: video.videoHeight,
        ...meta,
        wasPinching: t - (pinches.get(key) ?? -Infinity) < 180,
      })
      if (raw?.shape === 'pinch') pinches.set(key, t)
      else pinches.delete(key)
      return { landmarks, hand: mapHandToDetectionZone(raw, zone) }
    })
    .filter((c) => c.hand)
  const active = selector.select(candidates, t)
  if (active?.switched) {
    interaction.clear()
    engine.reset()
  }
  drawHandHighlight(active?.landmarks, zone)
  if (!active)
    sensor(
      !zone
        ? 'Stanite tako da se vide glava i struk'
        : hands.length
          ? 'Pomaknite dlan unutar okvira'
          : 'Podignite otvoreni dlan',
    )
  engine.update(
    active?.hand,
    t,
    candidates.map((c) => c.hand),
    {
      gallery: gallery.visible,
      infoOpen: gallery.open,
      targetAt: (x, y) => interaction.aim(x, y),
      valid: interaction.valid,
    },
  )
}
function wake() {
  idle.touch()
  dismissIdle()
}
function dismissIdle() {
  app.classList.remove('hint')
  if (!overlay.classList.contains('show')) return
  overlay.classList.remove('show')
  overlay.setAttribute('aria-hidden', 'true')
  $('app')
    .querySelectorAll('[data-idle]')
    .forEach((el) => {
      el.inert = false
      delete el.dataset.idle
    })
  if (previousFocus && !previousFocus.closest('[hidden],[inert]'))
    previousFocus.focus({ preventScroll: true })
  interaction.clear()
}
function checkIdle() {
  const stage = idle.step(performance.now(), mode === 'ready', present, gallery.open)
  app.classList.toggle('hint', stage === 'hint')
  if (stage === 'active' || stage === 'hint') {
    if (overlay.classList.contains('show')) dismissIdle()
    return
  }
  if (stage === 'reset') {
    dismissIdle()
    gallery.home(true)
    engine.reset()
    selector.reset()
    pinches.clear()
  }
  if (overlay.classList.contains('show')) return
  previousFocus = document.activeElement
  for (const el of app.querySelectorAll('header,#gallery,#homeScreen,#infoPanel')) {
    if (!el.inert) {
      el.inert = true
      el.dataset.idle = ''
    }
  }
  overlay.classList.add('show')
  overlay.setAttribute('aria-hidden', 'false')
  overlay.focus()
  interaction.clear()
}
function status(next) {
  mode = next
  present = false
  wake()
  engine.reset()
  selector.reset()
  pinches.clear()
  interaction.clear()
  cursor.classList.remove('visible')
  clearHandHighlight()
  $('modeButton').hidden = next !== 'demo'
  $('cameraPreview').classList.toggle('visible', next === 'ready')
  if (next === 'ready')
    $('cameraPreview').style.aspectRatio = video.videoWidth + '/' + video.videoHeight
  sensor(
    {
      permission: 'Dopustite pristup kameri',
      loading: 'Učitavam modele',
      ready: 'Podignite dlan',
      demo: 'Demo · tipke ← → i I',
    }[next],
  )
}
const video = $('cameraVideo')
video.addEventListener('resize', () => {
  if (video.videoHeight)
    $('cameraPreview').style.aspectRatio = video.videoWidth + '/' + video.videoHeight
})
const tracker = new CameraTracker(video, frame, status, (message) => {
  status('demo')
  notice(message + ' Možete koristiti miš ili tipkovnicu.')
})
$('modeButton').onclick = () => tracker.start()
$('prevButton').onclick = () => navigate(-1)
$('nextButton').onclick = () => navigate(1)
$('collectionsButton').onclick = () => gallery.home()
$('infoButton').onclick = () => info(true)
$('continueButton').onclick = $('closeInfoButton').onclick = () => info(false)
$('guideButton').onclick = () => {
  app.classList.toggle('compact')
  interaction.invalidate()
}
$('fullscreenButton').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    notice('Za cijeli zaslon pritisnite gumb mišem ili tipkovnicom.')
  }
}
overlay.onclick = wake
for (const event of ['pointerdown', 'wheel'])
  window.addEventListener(event, wake, { passive: true })
window.addEventListener('keydown', (e) => {
  const sleeping = overlay.classList.contains('show')
  wake()
  if (sleeping) {
    e.preventDefault()
    return
  }
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
  if (!gallery.visible) return
  if (e.key === 'Escape') {
    if (gallery.open) info(false)
    else gallery.home()
    return
  }
  if (e.key.toLowerCase() === 'i') {
    info(!gallery.open)
    return
  }
  if (gallery.open && e.key === 'Tab') {
    const first = $('closeInfoButton'),
      last = $('continueButton')
    if (e.shiftKey && document.activeElement === first) {
      last.focus()
      e.preventDefault()
    } else if (!e.shiftKey && document.activeElement === last) {
      first.focus()
      e.preventDefault()
    }
  }
  if (!gallery.open && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    navigate(e.key === 'ArrowRight' ? 1 : -1)
  }
})
setInterval(checkIdle, 1000)
let restore = false
window.addEventListener('pagehide', () => {
  restore = mode !== 'demo'
  tracker.stop()
  status('demo')
})
window.addEventListener('pageshow', (e) => {
  if (e.persisted && restore) tracker.start()
})
if (new URLSearchParams(location.search).has('demo')) status('demo')
else tracker.start()
