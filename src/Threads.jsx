import { useEffect, useRef } from 'react'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function Threads({
  amplitude = 1.6,
  distance = 1,
  enableMouseInteraction = false,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return undefined
    }

    const dpr = clamp(window.devicePixelRatio || 1, 1, 2)
    const pointer = { x: 0, y: 0, active: false }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId = 0

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    const handleLeave = () => {
      pointer.active = false
    }

    const render = (time) => {
      const t = time * 0.00038
      const amp = 22 * amplitude
      const spacingX = Math.max(48, 68 * distance)
      const spacingY = Math.max(28, 38 * distance)
      const motion = prefersReducedMotion ? 0.2 : 1

      context.clearRect(0, 0, width, height)

      for (let xBase = -spacingX; xBase <= width + spacingX; xBase += spacingX) {
        const normalized = xBase / Math.max(width, 1)
        const hueMix = 168 + normalized * 30

        context.beginPath()

        for (let y = -spacingY; y <= height + spacingY; y += spacingY) {
          let x =
            xBase +
            Math.sin(y * 0.012 + t * 12 * motion + xBase * 0.008) * amp +
            Math.cos(y * 0.004 + t * 4 * motion) * amp * 0.32

          if (enableMouseInteraction && pointer.active) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            const dist = Math.hypot(dx, dy) || 1
            const force = Math.max(0, 1 - dist / 220) * 24
            x += (dx / dist) * force
          }

          if (y <= -spacingY) {
            context.moveTo(x, y)
          } else {
            context.lineTo(x, y)
          }
        }

        context.strokeStyle = `hsla(${hueMix}, 90%, 68%, 0.09)`
        context.lineWidth = 1
        context.stroke()
      }

      for (let yBase = 0; yBase <= height; yBase += Math.max(120, 150 * distance)) {
        context.beginPath()

        for (let x = -40; x <= width + 40; x += 20) {
          const y =
            yBase +
            Math.sin(x * 0.012 + t * 8 * motion + yBase * 0.01) * amp * 0.28

          if (x <= -40) {
            context.moveTo(x, y)
          } else {
            context.lineTo(x, y)
          }
        }

        context.strokeStyle = 'rgba(255, 255, 255, 0.028)'
        context.lineWidth = 1
        context.stroke()
      }

      rafId = window.requestAnimationFrame(render)
    }

    resize()
    rafId = window.requestAnimationFrame(render)
    window.addEventListener('resize', resize)

    if (enableMouseInteraction) {
      window.addEventListener('pointermove', handleMove)
      window.addEventListener('pointerleave', handleLeave)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)

      if (enableMouseInteraction) {
        window.removeEventListener('pointermove', handleMove)
        window.removeEventListener('pointerleave', handleLeave)
      }
    }
  }, [amplitude, distance, enableMouseInteraction])

  return <canvas ref={canvasRef} className="threads-canvas" aria-hidden="true" />
}

export default Threads
