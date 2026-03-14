import { useState, useEffect } from 'react'
import AudioVisualizer from './AudioVisualizer'

const titles = [
  'Software Engineer',
  'Former Music Instructor',
  'Full-Stack Developer',
  'Chicago Native',
  'Lifelong Learner',
]

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor(v => !v), 530)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    const current = titles[titleIndex]
    const speed = isDeleting ? 40 : 80

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => setIsDeleting(true), 2000)
      return
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setTitleIndex((titleIndex + 1) % titles.length)
      return
    }

    const timeout = setTimeout(() => {
      setCharIndex(prev => isDeleting ? prev - 1 : prev + 1)
    }, speed)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, titleIndex])

  const displayText = titles[titleIndex].slice(0, charIndex)

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      zIndex: 1,
      padding: '120px 24px 80px',
      textAlign: 'center',
    }}>
      {/* Gradient orbs */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '10%',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      {/* Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 20px',
        borderRadius: 100,
        background: 'rgba(180, 77, 255, 0.08)',
        border: '1px solid rgba(180, 77, 255, 0.2)',
        marginBottom: 32,
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--accent-blend)',
        animation: 'fadeInUp 0.8s ease-out',
      }}>
        <span style={{ fontSize: 10, animation: 'pulse 2s infinite' }}>●</span>
        Available for opportunities
      </div>

      {/* Name */}
      <h1 style={{
        fontSize: 'clamp(48px, 8vw, 96px)',
        fontWeight: 900,
        letterSpacing: '-3px',
        lineHeight: 1.05,
        marginBottom: 16,
        animation: 'fadeInUp 0.8s ease-out 0.1s both',
      }}>
        <span style={{ color: 'var(--text-primary)' }}>Mario</span>{' '}
        <span style={{
          background: 'var(--gradient-blend)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>Torres Jr.</span>
      </h1>

      {/* Typing subtitle */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'clamp(16px, 2.5vw, 24px)',
        color: 'var(--text-secondary)',
        marginBottom: 40,
        height: 36,
        animation: 'fadeInUp 0.8s ease-out 0.2s both',
      }}>
        <span style={{ color: 'var(--accent-code)', opacity: 0.6 }}>{'> '}</span>
        {displayText}
        <span style={{
          color: 'var(--accent-blend)',
          opacity: showCursor ? 1 : 0,
          transition: 'opacity 0.1s',
        }}>|</span>
      </div>

      {/* Music visualizer */}
      <div style={{
        width: '100%',
        maxWidth: 600,
        marginBottom: 48,
        animation: 'fadeInUp 0.8s ease-out 0.3s both',
      }}>
        <AudioVisualizer />
      </div>

      {/* CTA buttons */}
      <div style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
        justifyContent: 'center',
        animation: 'fadeInUp 0.8s ease-out 0.4s both',
      }}>
        <a href="#projects" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '14px 28px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--gradient-blend)',
          color: 'white',
          fontWeight: 600,
          fontSize: 15,
          textDecoration: 'none',
          transition: 'all var(--transition-fast)',
          boxShadow: '0 4px 20px rgba(180, 77, 255, 0.3)',
        }}>
          View My Work <span>→</span>
        </a>
        <a href="#contact" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '14px 28px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-primary)',
          fontWeight: 600,
          fontSize: 15,
          textDecoration: 'none',
          transition: 'all var(--transition-fast)',
        }}>
          Get in Touch
        </a>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        animation: 'bounce 2s infinite',
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>scroll</span>
        <div style={{
          width: 1,
          height: 40,
          background: 'linear-gradient(to bottom, var(--accent-blend), transparent)',
        }} />
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-8px); }
          60% { transform: translateX(-50%) translateY(-4px); }
        }
      `}</style>
    </section>
  )
}
