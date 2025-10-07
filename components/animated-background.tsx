"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "@/components/theme-provider"

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      pulseSpeed: number
      pulsePhase: number
      hue: number
      rotationSpeed: number
      rotation: number
    }> = []

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: Math.random() * 4 + 1,
        opacity: Math.random() * 0.6 + 0.4,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        hue: Math.random() * 60 + 240,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        rotation: Math.random() * Math.PI * 2,
      })
    }

    const orbs: Array<{
      x: number
      y: number
      radius: number
      vx: number
      vy: number
      hue: number
      opacity: number
    }> = []

    for (let i = 0; i < 5; i++) {
      orbs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 150 + 100,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        hue: Math.random() * 60 + 240,
        opacity: 0.03,
      })
    }

    let animationFrame = 0

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      animationFrame++

      orbs.forEach((orb) => {
        orb.x += orb.vx
        orb.y += orb.vy

        if (orb.x < -orb.radius) orb.x = canvas.width + orb.radius
        if (orb.x > canvas.width + orb.radius) orb.x = -orb.radius
        if (orb.y < -orb.radius) orb.y = canvas.height + orb.radius
        if (orb.y > canvas.height + orb.radius) orb.y = -orb.radius

        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius)

        if (theme === "dark") {
          gradient.addColorStop(0, `hsla(${orb.hue}, 80%, 60%, ${orb.opacity})`)
          gradient.addColorStop(0.5, `hsla(${orb.hue + 20}, 70%, 50%, ${orb.opacity * 0.5})`)
          gradient.addColorStop(1, "transparent")
        } else {
          gradient.addColorStop(0, `hsla(${orb.hue}, 70%, 50%, ${orb.opacity})`)
          gradient.addColorStop(0.5, `hsla(${orb.hue + 20}, 60%, 40%, ${orb.opacity * 0.5})`)
          gradient.addColorStop(1, "transparent")
        }

        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.rotation += particle.rotationSpeed

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        const pulse = Math.sin(animationFrame * particle.pulseSpeed + particle.pulsePhase) * 0.5 + 0.5
        const sizePulse = particle.size * (1 + pulse * 0.5)

        ctx.save()
        ctx.translate(particle.x, particle.y)
        ctx.rotate(particle.rotation)

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, sizePulse * 4)

        if (theme === "dark") {
          gradient.addColorStop(0, `hsla(${particle.hue}, 80%, 70%, ${particle.opacity * pulse})`)
          gradient.addColorStop(0.3, `hsla(${particle.hue + 20}, 70%, 60%, ${particle.opacity * pulse * 0.6})`)
          gradient.addColorStop(1, "transparent")
        } else {
          gradient.addColorStop(0, `hsla(${particle.hue}, 70%, 50%, ${particle.opacity * pulse})`)
          gradient.addColorStop(0.3, `hsla(${particle.hue + 20}, 60%, 40%, ${particle.opacity * pulse * 0.6})`)
          gradient.addColorStop(1, "transparent")
        }

        ctx.beginPath()
        for (let i = 0; i < 5; i++) {
          const angle = (i * 4 * Math.PI) / 5
          const x = Math.cos(angle) * sizePulse
          const y = Math.sin(angle) * sizePulse
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.restore()
      })

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y)
            const opacity = 0.4 * (1 - distance / 150)
            const avgHue = (p1.hue + p2.hue) / 2

            if (theme === "dark") {
              gradient.addColorStop(0, `hsla(${p1.hue}, 80%, 70%, ${opacity * p1.opacity})`)
              gradient.addColorStop(0.5, `hsla(${avgHue}, 75%, 65%, ${opacity})`)
              gradient.addColorStop(1, `hsla(${p2.hue}, 80%, 70%, ${opacity * p2.opacity})`)
            } else {
              gradient.addColorStop(0, `hsla(${p1.hue}, 70%, 50%, ${opacity * p1.opacity})`)
              gradient.addColorStop(0.5, `hsla(${avgHue}, 65%, 45%, ${opacity})`)
              gradient.addColorStop(1, `hsla(${p2.hue}, 70%, 50%, ${opacity * p2.opacity})`)
            }

            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1.5
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [theme])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-50" />
}
