const ui = { handHighlight: document.getElementById('handHighlight') }
const handConnections = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [0, 17],
]
export function clearHandHighlight() {
  const context = ui.handHighlight.getContext('2d')
  context.clearRect(0, 0, ui.handHighlight.width, ui.handHighlight.height)
}
export function drawHandHighlight(landmarks, zone) {
  const canvas = ui.handHighlight
  const context = canvas.getContext('2d')
  const width = canvas.clientWidth,
    height = canvas.clientHeight
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  context.clearRect(0, 0, width, height)
  if (zone) {
    context.fillStyle = 'rgba(10,12,10,.48)'
    context.fillRect(0, 0, width, zone.top * height)
    context.fillRect(0, zone.bottom * height, width, (1 - zone.bottom) * height)
    context.fillRect(0, zone.top * height, zone.left * width, (zone.bottom - zone.top) * height)
    context.fillRect(
      zone.right * width,
      zone.top * height,
      (1 - zone.right) * width,
      (zone.bottom - zone.top) * height,
    )
    context.strokeStyle = 'rgba(212,188,137,.95)'
    context.lineWidth = 2
    context.strokeRect(
      zone.left * width,
      zone.top * height,
      (zone.right - zone.left) * width,
      (zone.bottom - zone.top) * height,
    )
  }
  if (!landmarks?.length) return
  context.strokeStyle = 'rgba(151,235,174,.9)'
  context.lineWidth = 2
  context.lineCap = 'round'
  for (const [from, to] of handConnections) {
    context.beginPath()
    context.moveTo(landmarks[from].x * width, landmarks[from].y * height)
    context.lineTo(landmarks[to].x * width, landmarks[to].y * height)
    context.stroke()
  }
  context.fillStyle = '#b9ffca'
  for (const point of landmarks) {
    context.beginPath()
    context.arc(point.x * width, point.y * height, 2.4, 0, Math.PI * 2)
    context.fill()
  }
}
