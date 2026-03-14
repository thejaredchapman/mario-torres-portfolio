import { useRef, useEffect, useState, useCallback } from 'react'

export default function AudioVisualizer() {
  const canvasRef = useRef(null)
  const animFrameRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const barsRef = useRef([])

  const initBars = useCallback((count) => {
    const bars = []
    for (let i = 0; i < count; i++) {
      bars.push({
        height: Math.random() * 0.5 + 0.1,
        targetHeight: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.03 + 0.01,
        phase: Math.random() * Math.PI * 2,
        color: i / count,
      })
    }
    return bars
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const barCount = 64
    if (barsRef.current.length === 0) {
      barsRef.current = initBars(barCount)
    }

    let time = 0
    const animate = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      if (isPlaying) time += 0.016

      const barWidth = w / barCount
      const gap = 2

      barsRef.current.forEach((bar, i) => {
        if (isPlaying) {
          bar.targetHeight = (Math.sin(time * 2 + bar.phase) * 0.5 + 0.5) *
            (Math.sin(time * 0.7 + i * 0.1) * 0.3 + 0.7)
          bar.height += (bar.targetHeight - bar.height) * 0.08
        } else {
          bar.height += (0.05 - bar.height) * 0.05
        }

        const barH = bar.height * h * 0.8
        const x = i * barWidth + gap / 2
        const y = h - barH

        const hue = 15 + bar.color * 200
        const sat = 80 + Math.sin(time + i * 0.1) * 20
        const gradient = ctx.createLinearGradient(x, y, x, h)
        gradient.addColorStop(0, `hsla(${hue}, ${sat}%, 60%, 0.9)`)
        gradient.addColorStop(1, `hsla(${hue}, ${sat}%, 40%, 0.3)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.roundRect(x, y, barWidth - gap, barH, [3, 3, 0, 0])
        ctx.fill()

        // Glow on top
        ctx.fillStyle = `hsla(${hue}, 100%, 70%, ${0.5 + bar.height * 0.5})`
        ctx.beginPath()
        ctx.arc(x + (barWidth - gap) / 2, y, 2, 0, Math.PI * 2)
        ctx.fill()
      })

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [isPlaying, initBars])

  return (
    <div style={{ position: 'relative', width: '100%', height: 120 }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-md)' }}
      />
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          background: 'rgba(0,0,0,0.5)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-primary)',
          borderRadius: 'var(--radius-sm)',
          padding: '4px 12px',
          fontSize: 12,
          cursor: 'pointer',
          backdropFilter: 'blur(10px)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {isPlaying ? '⏸ pause' : '▶ play'}
      </button>
    </div>
  )
}
