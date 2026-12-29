import { CONFIG } from './config.js'
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export function getDetectionZone(landmarks) {
  if (!landmarks || landmarks.length <= 24) return null
  const [nose, leftShoulder, rightShoulder, leftHip, rightHip] = [
    landmarks[0],
    landmarks[11],
    landmarks[12],
    landmarks[23],
    landmarks[24],
  ]
  if (
    [nose, leftShoulder, rightShoulder, leftHip, rightHip].some(
      (point) =>
        !point ||
        !Number.isFinite(point.x) ||
        !Number.isFinite(point.y) ||
        (point.visibility ?? 1) < 0.35,
    )
  )
    return null
  const shoulderY = (leftShoulder.y + rightShoulder.y) / 2
  const waistY = (leftHip.y + rightHip.y) / 2
  const torsoHeight = waistY - shoulderY
  if (torsoHeight < 0.08) return null
  const top = Math.round(clamp(nose.y - torsoHeight * 0.25, 0, 1) * 1000) / 1000
  const bottom = Math.round(clamp(waistY, 0, 1) * 1000) / 1000
  const height = bottom - top
  if (height < 0.2) return null
  const torsoCenterX = (leftShoulder.x + rightShoulder.x + leftHip.x + rightHip.x) / 4
  // Equal normalized sides preserve the source frame's pixel aspect ratio.
  const left = Math.round(clamp(torsoCenterX - height / 2, 0, 1 - height) * 1000) / 1000
  return { left, top, right: left + height, bottom }
}

export function smoothDetectionZone(previous, next, alpha = 0.4) {
  if (!previous) return next
  return {
    left: previous.left + (next.left - previous.left) * alpha,
    top: previous.top + (next.top - previous.top) * alpha,
    right: previous.right + (next.right - previous.right) * alpha,
    bottom: previous.bottom + (next.bottom - previous.bottom) * alpha,
  }
}

export function mapHandToDetectionZone(hand, zone) {
  if (!hand || !zone) return null
  const mirroredLeft = 1 - zone.right
  const mirroredRight = 1 - zone.left
  if (hand.x < mirroredLeft || hand.x > mirroredRight || hand.y < zone.top || hand.y > zone.bottom)
    return null
  return {
    ...hand,
    x: clamp((hand.x - mirroredLeft) / (mirroredRight - mirroredLeft), 0, 1),
    y: clamp((hand.y - zone.top) / (zone.bottom - zone.top), 0, 1),
    insideZone: true,
    raised: (hand.y - zone.top) / (zone.bottom - zone.top) <= CONFIG.gestures.raisedLimit,
  }
}
