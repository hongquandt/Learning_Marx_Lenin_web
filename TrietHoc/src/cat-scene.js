export const sceneWidth = 360
export const sceneHeight = 180
export const head = { x: 139, y: 99 }

const ink = '#71482f'
const ginger = '#e6a46b'
const cream = '#fff0d6'

const art = Object.fromEntries(
  Object.entries({
    cover:
      'M 58 143 Q 117 130 180 149 Q 243 130 309 143 L 318 160 Q 246 154 180 169 Q 115 154 49 160 Z',
    leftPage: 'M 77 134 Q 126 126 180 147 L 180 162 Q 112 147 57 153 Z',
    rightPage: 'M 180 147 Q 241 125 294 134 L 310 153 Q 249 147 180 162 Z',
    paperLines:
      'M 80 143 Q 118 140 161 153 M 75 148 Q 118 144 162 156 M 197 153 Q 245 140 291 143 M 199 156 Q 248 144 297 148',
    body: 'M 132 128 C 128 111 155 92 174 84 C 199 71 230 75 250 85 C 271 96 279 120 265 134 C 257 143 244 147 218 148 L 157 146 Q 135 145 132 128 Z',
    flankStripes:
      'M 198 81 Q 200 88 210 94 Q 212 95 213 92 L 210 78 Z M 223 79 Q 224 88 233 96 Q 235 98 238 94 L 236 82 Z M 248 88 Q 246 98 255 107 Q 258 109 260 106 L 260 97 Z',
    silhouette:
      'M -42 -7 Q -50 -23 -48 -46 Q -48 -51 -41 -49 Q -23 -44 -14 -36 Q 0 -41 17 -36 Q 29 -47 45 -49 Q 51 -50 50 -43 Q 48 -23 43 -9 C 54 5 51 24 37 33 Q 24 42 0 41 Q -24 41 -37 32 Q -56 19 -42 -7 Z',
    innerEars:
      'M -40 -40 Q -27 -39 -21 -31 L -37 -22 Q -41 -29 -40 -40 Z M 40 -40 Q 30 -38 23 -31 L 37 -23 Q 41 -32 40 -40 Z',
    forehead:
      'M -17 -36 Q -15 -28 -11 -24 Q -8 -22 -8 -26 L -9 -38 Z M -4 -39 L -2 -23 Q 0 -20 3 -23 L 6 -39 Z M 11 -38 L 10 -28 Q 11 -25 14 -27 L 19 -36 Z',
    cheekStripes:
      'M -45 -6 Q -33 -3 -33 2 Q -34 5 -48 1 Z M -49 6 Q -37 7 -37 11 Q -38 14 -49 13 Z M 45 -6 Q 34 -3 34 2 Q 35 5 48 1 Z M 48 6 Q 38 7 38 11 Q 39 14 50 13 Z',
    nose: 'M -4 13 Q 0 10 4 13 Q 5 14 0 18 Q -5 14 -4 13 Z',
    mouth: 'M 0 17 V 21 M 0 21 Q -5 27 -10 23 M 0 21 Q 5 27 10 23',
    whiskers: 'M -25 16 L -34 13 M -26 20 L -35 21 M 25 16 L 34 13 M 26 20 L 35 21',
    heart: 'M 0 4 C -14 -6 -6 -14 0 -8 C 6 -14 14 -6 0 4 Z',
  }).map(([name, path]) => [name, new Path2D(path)]),
)

function paint(ctx, path, fill, stroke, width = 1) {
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill(path)
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke(path)
  }
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}

function strokeLine(ctx, color, width, draw) {
  ctx.beginPath()
  draw()
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.stroke()
}

function drawBook(ctx) {
  ellipse(ctx, 186, 159, 129, 15, '#1a39281c')
  paint(ctx, art.cover, '#527d65', '#385745', 1.5)
  paint(ctx, art.leftPage, '#fff1d8', '#b99e79', 1.2)
  paint(ctx, art.rightPage, '#f8e4c6', '#b99e79', 1.2)
  paint(ctx, art.paperLines, null, '#b4936c77')
}

function drawTail(ctx, sway) {
  function trace() {
    ctx.moveTo(248, 128)
    ctx.bezierCurveTo(276, 138, 308, 125, 302 + sway, 109 - sway * 0.6)
    ctx.quadraticCurveTo(298 + sway, 99 - sway, 288 + sway, 104 - sway)
  }
  strokeLine(ctx, ink, 22, trace)
  strokeLine(ctx, '#cd844e', 19, trace)
  strokeLine(ctx, '#e6a46baa', 10, trace)
}

function drawEyes(ctx, attention, joy) {
  for (const x of [-18, 18]) {
    if (attention > 0.35 && joy < 0.32) {
      ellipse(ctx, x, 4, 3.6, 4.8, '#422f24')
      ellipse(ctx, x + 0.95, 2.7, 0.9, 1.1, '#fff5e6')
    } else {
      strokeLine(ctx, ink, 2, () => {
        ctx.moveTo(x - 5, 5)
        ctx.quadraticCurveTo(x, joy > 0.3 ? -2 : 9, x + 5, 5)
      })
    }
  }
}

function drawHead(ctx, { lean, joy, attention }) {
  ctx.save()
  ctx.translate(head.x + lean * 3, head.y + joy * 3)
  ctx.rotate(lean * 0.09)
  const fur = ctx.createLinearGradient(0, -44, 0, 36)
  fur.addColorStop(0, '#f2bd84')
  fur.addColorStop(1, ginger)
  paint(ctx, art.silhouette, fur, ink, 1.7)
  paint(ctx, art.innerEars, '#d58478')
  paint(ctx, art.forehead, '#bf773e')
  paint(ctx, art.cheekStripes, '#c27b43')
  ellipse(ctx, 0, 21, 24, 14, cream)
  if (joy > 0.1) {
    const blush = 'rgba(217, 112, 109, ' + joy * 0.65 + ')'
    ellipse(ctx, -29, 14, 7, 4.3, blush)
    ellipse(ctx, 29, 14, 7, 4.3, blush)
  }
  drawEyes(ctx, attention, joy)
  paint(ctx, art.nose, '#b96460')
  paint(ctx, art.mouth, null, ink, 1.45)
  paint(ctx, art.whiskers, null, '#845537', 1)
  ctx.restore()
}

function drawPaw(ctx, x, y) {
  ellipse(ctx, x, y, 17, 8, ink)
  ellipse(ctx, x, y - 0.5, 15.7, 6.9, '#f5cea4')
  strokeLine(ctx, '#bb8b66', 1, () => {
    ctx.moveTo(x - 5, y + 6)
    ctx.lineTo(x - 5, y + 2)
    ctx.moveTo(x + 1, y + 6.5)
    ctx.lineTo(x + 1, y + 2.5)
  })
}

function drawHearts(ctx, particles, now) {
  for (const { time, x, y, vx, vy, tilt } of particles) {
    const t = (now - time) / 1000
    ctx.save()
    ctx.globalAlpha = Math.max(0, 1 - t)
    ctx.translate(x + vx * t, y + vy * t + 15 * t ** 2)
    ctx.rotate(tilt + t * 0.2)
    paint(ctx, art.heart, '#d3676f')
    ctx.restore()
  }
}

export function drawScene(ctx, { lean, joy, attention, particles }, now) {
  ctx.clearRect(0, 0, sceneWidth, sceneHeight)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  drawBook(ctx)
  drawTail(ctx, lean * 3 + joy * 5)
  const fur = ctx.createLinearGradient(174, 76, 206, 146)
  fur.addColorStop(0, '#edb378')
  fur.addColorStop(1, '#d4874c')
  paint(ctx, art.body, fur, ink, 1.7)
  paint(ctx, art.flankStripes, '#be713a')
  drawHead(ctx, { lean, joy, attention })
  drawPaw(ctx, 119, 139)
  drawPaw(ctx, 153, 140)
  drawHearts(ctx, particles, now)
}
