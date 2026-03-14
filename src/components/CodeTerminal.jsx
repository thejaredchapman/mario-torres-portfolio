import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'

const codeLines = [
  { text: 'const mario = {', delay: 0, indent: 0, color: 'var(--accent-code)' },
  { text: 'name: "Mario Torres Jr.",', delay: 100, indent: 1, color: 'var(--text-primary)' },
  { text: 'location: "Chicago, IL",', delay: 200, indent: 1, color: 'var(--text-primary)' },
  { text: 'role: "Software Engineer",', delay: 300, indent: 1, color: 'var(--text-primary)' },
  { text: 'previousLife: "Music Instructor",', delay: 400, indent: 1, color: 'var(--accent-music)' },
  { text: '', delay: 450, indent: 0 },
  { text: 'skills: {', delay: 500, indent: 1, color: 'var(--accent-blend)' },
  { text: 'music: ["Teaching", "Composition", "Band Direction"],', delay: 600, indent: 2, color: 'var(--accent-music)' },
  { text: 'code: ["React", "Node.js", "Python", "TypeScript"],', delay: 700, indent: 2, color: 'var(--accent-code)' },
  { text: 'soft: ["Leadership", "Communication", "Patience"],', delay: 800, indent: 2, color: 'var(--text-secondary)' },
  { text: '},', delay: 850, indent: 1 },
  { text: '', delay: 900, indent: 0 },
  { text: 'motto: "Every bug is just a wrong note. Keep practicing."', delay: 1000, indent: 1, color: 'var(--accent-blend)' },
  { text: '};', delay: 1100, indent: 0, color: 'var(--accent-code)' },
  { text: '', delay: 1150, indent: 0 },
  { text: 'console.log(mario.motto);', delay: 1200, indent: 0, color: '#22c55e' },
  { text: '// → "Every bug is just a wrong note. Keep practicing."', delay: 1400, indent: 0, color: 'var(--text-muted)' },
]

export default function CodeTerminal() {
  const [ref, isInView] = useInView()
  const [visibleLines, setVisibleLines] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true
      codeLines.forEach((line, i) => {
        setTimeout(() => setVisibleLines(i + 1), line.delay + 200)
      })
    }
  }, [isInView])

  return (
    <div ref={ref} style={{
      maxWidth: 700,
      margin: '0 auto 80px',
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.6s ease',
    }}>
      <div style={{
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-lg)',
      }}>
        {/* Terminal header */}
        <div style={{
          background: 'var(--bg-tertiary)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
          <span style={{
            marginLeft: 12,
            fontSize: 12,
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-muted)',
          }}>mario-torres.js</span>
        </div>

        {/* Code content */}
        <div style={{
          background: 'var(--bg-card)',
          padding: '20px 24px',
          fontFamily: 'var(--font-mono)',
          fontSize: 14,
          lineHeight: 1.8,
          overflowX: 'auto',
        }}>
          {codeLines.slice(0, visibleLines).map((line, i) => (
            <div key={i} style={{
              paddingLeft: line.indent * 20,
              color: line.color || 'var(--text-primary)',
              opacity: 0,
              animation: 'fadeIn 0.3s ease forwards',
              animationDelay: '0s',
              whiteSpace: 'pre',
              minHeight: line.text === '' ? 20 : 'auto',
            }}>
              <span style={{ color: 'var(--text-muted)', opacity: 0.3, marginRight: 16, fontSize: 12 }}>
                {String(i + 1).padStart(2, ' ')}
              </span>
              {line.text}
            </div>
          ))}
          {visibleLines < codeLines.length && (
            <span style={{
              display: 'inline-block',
              width: 8,
              height: 18,
              background: 'var(--accent-blend)',
              animation: 'blink 1s infinite',
              marginLeft: 32,
              verticalAlign: 'middle',
            }} />
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
