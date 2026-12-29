import { CONFIG } from './config.js'
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export function getAimPoint(
  x,
  y,
  targets,
  width,
  height,
  radius = 80,
  currentTarget = null,
  rects = null,
) {
  if (width <= 0 || height <= 0) return { x, y, target: null }
  const px = x * width,
    py = y * height
  const candidates = []
  let nearest = null
  for (const target of targets) {
    const rect = rects?.get(target) || target.getBoundingClientRect()
    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      rect.right < 0 ||
      rect.bottom < 0 ||
      rect.left > width ||
      rect.top > height
    )
      continue
    const inset = Math.min(4, rect.width / 2, rect.height / 2)
    const aimX = clamp(px, rect.left + inset, rect.right - inset)
    const aimY = clamp(py, rect.top + inset, rect.bottom - inset)
    const distance = Math.hypot(px - aimX, py - aimY)
    const candidate = { x: aimX / width, y: aimY / height, target, distance }
    candidates.push(candidate)
    if (distance <= radius && (!nearest || distance < nearest.distance)) nearest = candidate
  }
  const current = candidates.find((candidate) => candidate.target === currentTarget)
  if (
    current &&
    current.distance <= radius &&
    (!nearest || current.distance <= nearest.distance + CONFIG.aim.stickiness)
  )
    nearest = current
  return nearest ? { x: nearest.x, y: nearest.y, target: nearest.target } : { x, y, target: null }
}
