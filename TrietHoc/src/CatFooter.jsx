import { useEffect, useRef, useState } from 'react'
import { drawScene, head, sceneHeight, sceneWidth } from './cat-scene'
import './cat-footer.css'

const reactionDuration = 1550
const heartDuration = 1000

export default function CatFooter() {
  const canvasRef = useRef(null)
  const interaction = useRef(null)
  const [petting, setPetting] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scene = { lean: 0, joy: 0, attention: 0, particles: [] }
    let frame = null
    let reactionTimer
    let lastPet = -Infinity
    let lastFrame = 0
    let lean = 0
    let looking = false
    let happy = false

    function animate(now) {
      frame = null
      const smoothing = motion.matches ? 1 : 1 - Math.exp(-(now - lastFrame) / 80)
      lastFrame = now
      scene.lean += ((motion.matches ? 0 : lean) - scene.lean) * smoothing
      scene.joy += (Number(happy) - scene.joy) * smoothing
      scene.attention += (Number(looking) - scene.attention) * smoothing
      scene.particles = motion.matches
        ? []
        : scene.particles.filter(({ time }) => now - time < heartDuration)
      drawScene(ctx, scene, now)

      if (
        scene.particles.length ||
        (Math.abs(scene.lean - lean) > 0.01 && !motion.matches) ||
        Math.abs(scene.joy - Number(happy)) > 0.01 ||
        Math.abs(scene.attention - Number(looking)) > 0.01
      ) {
        frame = requestAnimationFrame(animate)
      }
    }

    function render() {
      if (frame !== null) return
      lastFrame = performance.now()
      frame = requestAnimationFrame(animate)
    }

    function pet(x = head.x, y = head.y - 27) {
      const now = performance.now()
      if (now - lastPet < 190) return
      lastPet = now
      happy = true
      setPetting(true)
      clearTimeout(reactionTimer)
      reactionTimer = setTimeout(() => {
        happy = false
        setPetting(false)
        render()
      }, reactionDuration)

      if (!motion.matches) {
        scene.particles = scene.particles.slice(-6)
        scene.particles.push(
          { time: now, x: x - 7, y: y - 6, vx: -21, vy: -48, tilt: -0.25 },
          { time: now, x: x + 9, y: y + 4, vx: 19, vy: -62, tilt: 0.25 },
        )
      }
      render()
    }

    interaction.current = {
      move(event) {
        const rect = canvas.getBoundingClientRect()
        const x = ((event.clientX - rect.left) / rect.width) * sceneWidth
        const y = ((event.clientY - rect.top) / rect.height) * sceneHeight
        looking = true
        lean = Math.max(-1, Math.min(1, (x - head.x) / 54))
        if (Math.abs(x - head.x) <= 49 && y >= head.y - 48 && y <= head.y + 16) {
          pet(x, y)
        }
        render()
      },
      leave() {
        looking = false
        lean = 0
        render()
      },
      pet,
    }

    function resize() {
      const { width, height } = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(devicePixelRatio || 1, 3)
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      ctx.setTransform(canvas.width / sceneWidth, 0, 0, canvas.height / sceneHeight, 0, 0)
      drawScene(ctx, scene, performance.now())
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    motion.addEventListener('change', render)

    return () => {
      interaction.current = null
      observer.disconnect()
      motion.removeEventListener('change', render)
      if (frame !== null) cancelAnimationFrame(frame)
      clearTimeout(reactionTimer)
    }
  }, [])

  return (
    <footer className="catFooter" aria-labelledby="cat-footer-title">
      <div className="catIntro">
        <h2 id="cat-footer-title">Góc nghỉ cùng Mướp</h2>
        <p id="cat-footer-tip">Rê chuột qua đầu Mướp hoặc chạm vào mèo để xoa đầu.</p>
      </div>
      <div className="catCorner">
        <button
          className="catStage"
          type="button"
          aria-label="Xoa đầu mèo Mướp"
          aria-describedby="cat-footer-tip"
          onPointerEnter={(event) => {
            if (event.pointerType !== 'touch') interaction.current?.move(event)
          }}
          onPointerMove={(event) => interaction.current?.move(event)}
          onPointerLeave={() => interaction.current?.leave()}
          onPointerCancel={() => interaction.current?.leave()}
          onClick={() => interaction.current?.pet()}
        >
          <canvas ref={canvasRef} width={sceneWidth} height={sceneHeight} aria-hidden="true" />
        </button>
        <span className="catReaction" role="status">
          {petting ? 'Rừ rừ… ♡' : ''}
        </span>
      </div>
    </footer>
  )
}
