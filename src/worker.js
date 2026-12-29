import { createDetector } from './inference.js'
let detector
self.onmessage = async ({ data }) => {
  try {
    if (data.init) {
      detector = await createDetector()
      self.postMessage({ backend: detector.backend })
    } else self.postMessage(detector.run(data.frame, data.t))
  } catch (error) {
    self.postMessage({ error: String(error) })
  } finally {
    data.frame?.close()
  }
}
