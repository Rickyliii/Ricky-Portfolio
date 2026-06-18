import { useEffect, useRef } from 'react'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function Galaxy({
  mouseRepulsion = false,
  mouseInteraction = true,
  density = 1.2,
  glowIntensity = 0.32,
  saturation = 18,
  hueShift = 198,
  twinkleIntensity = 0.3,
  rotationSpeed = 0.08,
  repulsionStrength = 2,
  autoCenterRepulsion = 0.06,
  starSpeed = 0.45,
  speed = 1,
}) {
  const canvasRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const interactionEnabled = mouseInteraction && !prefersReducedMotion
    const dpr = clamp(window.devicePixelRatio || 1, 1, 2)
    const pointer = { x: 0, y: 0, active: false }
    const stars = []

    let width = 0
    let height = 0
    let centerX = 0
    let centerY = 0
    let radius = 0

    const createStars = () => {
      stars.length = 0
      const count = Math.max(180, Math.floor((width * height * density) / 5200))

      for (let index = 0; index < count; index += 1) {
        const armOffset = Math.random() * Math.PI * 2
        const orbit = Math.pow(Math.random(), 0.72)
        const distance = orbit * radius
        const drift = (Math.random() - 0.5) * radius * 0.1
        const size = Math.random() * 1.6 + 0.25

        stars.push({
          angle: armOffset + orbit * 8.2,
          distance,
          drift,
          size,
          alpha: Math.random() * 0.7 + 0.18,
          twinkle: Math.random() * Math.PI * 2,
          orbitSpeed: (Math.random() * 0.7 + 0.3) * rotationSpeed * 0.0022,
          depth: Math.random() * 0.9 + 0.1,
        })
      }
    }

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      centerX = width / 2
      centerY = height / 2
      radius = Math.min(width, height) * 0.52

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      createStars()
    }

    const drawVignette = () => {
      const vignette = context.createRadialGradient(
        centerX,
        centerY * 0.9,
        radius * 0.12,
        centerX,
        centerY,
        radius * 1.1,
      )
      vignette.addColorStop(0, 'rgba(7, 18, 24, 0.04)')
      vignette.addColorStop(0.45, 'rgba(6, 15, 20, 0.32)')
      vignette.addColorStop(1, 'rgba(3, 8, 12, 0.9)')

      context.fillStyle = vignette
      context.fillRect(0, 0, width, height)
    }

    const render = (time) => {
      const motion = prefersReducedMotion ? 0.15 : speed
      const currentTime = time * 0.001

      context.clearRect(0, 0, width, height)
      drawVignette()

      const bloom = context.createRadialGradient(
        centerX,
        centerY,
        radius * 0.04,
        centerX,
        centerY,
        radius * 0.62,
      )
      bloom.addColorStop(0, `hsla(${hueShift}, ${saturation + 14}%, 76%, ${0.22 + glowIntensity * 0.4})`)
      bloom.addColorStop(0.55, `hsla(${hueShift + 10}, ${saturation}%, 48%, ${0.08 + glowIntensity * 0.18})`)
      bloom.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = bloom
      context.fillRect(0, 0, width, height)

      for (const star of stars) {
        const baseAngle = star.angle + currentTime * star.orbitSpeed * 1000 * motion
        const spiralAngle = baseAngle + star.distance * 0.018

        let x = centerX + Math.cos(spiralAngle) * (star.distance + star.drift * 0.4)
        let y = centerY + Math.sin(spiralAngle) * (star.distance * 0.62 + star.drift)

        if (interactionEnabled && pointer.active) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const dist = Math.hypot(dx, dy) || 1
          const influence = Math.max(0, 1 - dist / 220) * repulsionStrength * 18

          if (mouseRepulsion) {
            x += (dx / dist) * influence
            y += (dy / dist) * influence
          } else {
            x -= (dx / dist) * influence * 0.18
            y -= (dy / dist) * influence * 0.18
          }
        }

        if (autoCenterRepulsion > 0) {
          const dx = x - centerX
          const dy = y - centerY
          const dist = Math.hypot(dx, dy) || 1
          const push = autoCenterRepulsion * (1 - dist / radius) * 26
          x += (dx / dist) * push
          y += (dy / dist) * push
        }

        const twinkle = 0.76 + Math.sin(currentTime * starSpeed * 3 + star.twinkle) * twinkleIntensity
        const alpha = clamp(star.alpha * twinkle, 0.04, 1)
        const radiusScale = star.size * (0.8 + star.depth * 0.65)

        context.beginPath()
        context.fillStyle = `hsla(${hueShift + star.depth * 18}, ${saturation}%, ${74 + star.depth * 18}%, ${alpha})`
        context.shadowBlur = radiusScale * 12 * (0.6 + glowIntensity)
        context.shadowColor = `hsla(${hueShift + 8}, ${saturation + 8}%, 70%, ${0.3 + glowIntensity * 0.35})`
        context.arc(x, y, radiusScale, 0, Math.PI * 2)
        context.fill()
      }

      context.shadowBlur = 0

      frameRef.current = window.requestAnimationFrame(render)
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

    resize()
    frameRef.current = window.requestAnimationFrame(render)

    window.addEventListener('resize', resize)
    if (interactionEnabled) {
      canvas.addEventListener('pointermove', handleMove)
      canvas.addEventListener('pointerleave', handleLeave)
    }

    return () => {
      window.cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', resize)
      if (interactionEnabled) {
        canvas.removeEventListener('pointermove', handleMove)
        canvas.removeEventListener('pointerleave', handleLeave)
      }
    }
  }, [
    autoCenterRepulsion,
    density,
    glowIntensity,
    hueShift,
    mouseInteraction,
    mouseRepulsion,
    repulsionStrength,
    rotationSpeed,
    saturation,
    speed,
    starSpeed,
    twinkleIntensity,
  ])

  return <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />
}

export default Galaxy
