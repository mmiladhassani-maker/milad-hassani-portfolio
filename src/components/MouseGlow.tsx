"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "./ThemeProvider"

export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const rafRef = useRef<number>(0)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const posRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = particlesRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number
    let mx = 0, my = 0
    const pts: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const spawn = () => {
      for (let i = 0; i < 2; i++) {
        pts.push({
          x: mx + (Math.random() - 0.5) * 40,
          y: my + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3 - 0.2,
          life: 1,
          size: Math.random() * 2 + 1,
        })
      }
    }

    let spawnTimer = 0
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      spawnTimer++
      if (spawnTimer % 3 === 0 && mx > 0) spawn()

      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.015
        p.size *= 0.995

        if (p.life <= 0 || p.size < 0.1) {
          pts.splice(i, 1)
          continue
        }

        const isDark = document.documentElement.classList.contains("dark")
        const color = isDark ? "245, 158, 11" : "217, 119, 6"
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color}, ${p.life * 0.5})`
        ctx.fill()
      }

      if (pts.length > 150) pts.splice(0, pts.length - 150)
      animId = requestAnimationFrame(animate)
    }
    animate()

    const handleMouse = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      mouseRef.current = { x: mx, y: my }
    }
    window.addEventListener("mousemove", handleMouse)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouse)
    }
  }, [])

  useEffect(() => {
    const animate = () => {
      const dx = mouseRef.current.x - posRef.current.x
      const dy = mouseRef.current.y - posRef.current.y
      posRef.current.x += dx * 0.1
      posRef.current.y += dy * 0.1

      if (ref.current) {
        const isDark = document.documentElement.classList.contains("dark")
        const bright = isDark ? "rgba(245,158,11,0.12)" : "rgba(217,119,6,0.08)"
        const mid = isDark ? "rgba(245,158,11,0.06)" : "rgba(217,119,6,0.04)"
        ref.current.style.background = `
          radial-gradient(800px circle at ${posRef.current.x}px ${posRef.current.y}px, ${bright}, ${mid}, transparent 50%),
          radial-gradient(400px circle at ${posRef.current.x}px ${posRef.current.y}px, ${bright}, transparent 60%)
        `
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <>
      <div
        ref={ref}
        className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-700"
      />
      <canvas
        ref={particlesRef}
        className="fixed inset-0 z-[1] pointer-events-none"
      />
    </>
  )
}
