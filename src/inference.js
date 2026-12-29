import { CONFIG } from './config.js'
import { getDetectionZone, smoothDetectionZone } from './detection-zone.js'
const visionBase =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3'
const wasmBase = `${visionBase}/wasm`
const models = {
  hand: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
  pose: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
}
const cfg = CONFIG.camera
/** Shared by the worker and the compatibility path on the main thread. */
export async function createDetector() {
  const { FilesetResolver, HandLandmarker, PoseLandmarker } =
    await import(`${visionBase}/vision_bundle.mjs`)
  const worker = typeof document === 'undefined'
  const fileset = await FilesetResolver.forVisionTasks(wasmBase, worker)
  const delegates = []
  const canvas = worker ? new OffscreenCanvas(2, 2) : document.createElement('canvas')
  const gl = canvas.getContext('webgl2')
  const ext = gl?.getExtension('WEBGL_debug_renderer_info')
  const software =
    ext && /swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  async function create(Task, model, options) {
    for (const delegate of software ? ['CPU'] : ['GPU', 'CPU']) {
      try {
        // Vision clears ModuleFactory after each task. ES modules execute only on first import.
        if (worker)
          globalThis.ModuleFactory = (
            await import(`${wasmBase}/vision_wasm_module_internal.js`)
          ).default
        const task = await Task.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: models[model], delegate },
          runningMode: 'VIDEO',
          minTrackingConfidence: 0.45,
          ...options,
        })
        delegates.push(delegate)
        return task
      } catch (error) {
        if (delegate === 'CPU') throw error
      }
    }
  }
  const hand = await create(HandLandmarker, 'hand', {
    numHands: 2,
    minHandDetectionConfidence: 0.45,
    minHandPresenceConfidence: 0.45,
  })
  let pose
  try {
    pose = await create(PoseLandmarker, 'pose', {
      numPoses: 1,
      minPoseDetectionConfidence: 0.45,
      minPosePresenceConfidence: 0.45,
    })
  } catch (error) {
    hand.close()
    throw error
  }
  let zone = null,
    lastPose = -Infinity,
    seen = -Infinity,
    stable = false
  return {
    backend: delegates.join('/'),
    close() {
      hand.close()
      pose.close()
    },
    run(frame, t) {
      if (t - lastPose >= (stable ? cfg.stableInterval : cfg.poseInterval)) {
        lastPose = t
        const next = getDetectionZone(pose.detectForVideo(frame, t).landmarks[0])
        stable = !!(
          zone &&
          next &&
          Math.hypot(next.left - zone.left, next.top - zone.top, next.bottom - zone.bottom) < 0.025
        )
        if (next) {
          zone = smoothDetectionZone(zone, next)
          seen = t
        }
      }
      if (t - seen > cfg.zoneTimeout) zone = null
      const hands = zone ? hand.detectForVideo(frame, t) : null
      return {
        zone,
        present: t - seen < cfg.zoneTimeout,
        hands: hands?.landmarks || [],
        sides:
          hands?.handedness?.map((h) => ({ side: h[0]?.categoryName, score: h[0]?.score })) || [],
      }
    },
  }
}
