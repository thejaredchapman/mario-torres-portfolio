import { useState, useRef, useCallback, useEffect } from 'react'

const NOTES = [
  { note: 'C', freq: 261.63, isBlack: false },
  { note: 'C#', freq: 277.18, isBlack: true },
  { note: 'D', freq: 293.66, isBlack: false },
  { note: 'D#', freq: 311.13, isBlack: true },
  { note: 'E', freq: 329.63, isBlack: false },
  { note: 'F', freq: 349.23, isBlack: false },
  { note: 'F#', freq: 369.99, isBlack: true },
  { note: 'G', freq: 392.0, isBlack: false },
  { note: 'G#', freq: 415.3, isBlack: true },
  { note: 'A', freq: 440.0, isBlack: false },
  { note: 'A#', freq: 466.16, isBlack: true },
  { note: 'B', freq: 493.88, isBlack: false },
  { note: 'C2', freq: 523.25, isBlack: false },
]

const KEY_MAP = {
  'a': 0, 'w': 1, 's': 2, 'e': 3, 'd': 4,
  'f': 5, 't': 6, 'g': 7, 'y': 8, 'h': 9,
  'u': 10, 'j': 11, 'k': 12,
}

export default function InteractivePiano() {
  const [activeNotes, setActiveNotes] = useState(new Set())
  const audioCtxRef = useRef(null)
  const oscillatorsRef = useRef({})

  const getAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioCtxRef.current
  }, [])

  const playNote = useCallback((index) => {
    const ctx = getAudioCtx()
    if (oscillatorsRef.current[index]) return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(NOTES[index].freq, ctx.currentTime)

    // Add harmonics with a second oscillator
    const osc2 = ctx.createOscillator()
    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(NOTES[index].freq * 2, ctx.currentTime)
    const gain2 = ctx.createGain()
    gain2.gain.setValueAtTime(0.1, ctx.currentTime)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2000, ctx.currentTime)

    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02)

    osc.connect(filter)
    osc2.connect(gain2)
    gain2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc2.start()

    oscillatorsRef.current[index] = { osc, osc2, gain, gain2 }

    setActiveNotes(prev => new Set([...prev, index]))
  }, [getAudioCtx])

  const stopNote = useCallback((index) => {
    const data = oscillatorsRef.current[index]
    if (!data) return

    const ctx = getAudioCtx()
    data.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3)

    setTimeout(() => {
      try {
        data.osc.stop()
        data.osc2.stop()
      } catch {}
      delete oscillatorsRef.current[index]
    }, 300)

    setActiveNotes(prev => {
      const next = new Set(prev)
      next.delete(index)
      return next
    })
  }, [getAudioCtx])

  useEffect(() => {
    const handleKeyDown = (e) => {
      const index = KEY_MAP[e.key.toLowerCase()]
      if (index !== undefined && !e.repeat) playNote(index)
    }
    const handleKeyUp = (e) => {
      const index = KEY_MAP[e.key.toLowerCase()]
      if (index !== undefined) stopNote(index)
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [playNote, stopNote])

  const whiteKeys = NOTES.map((n, i) => ({ ...n, index: i })).filter(n => !n.isBlack)
  const blackKeys = NOTES.map((n, i) => ({ ...n, index: i })).filter(n => n.isBlack)

  const keyLabels = Object.entries(KEY_MAP).reduce((acc, [key, idx]) => {
    acc[idx] = key.toUpperCase()
    return acc
  }, {})

  return (
    <div style={{
      padding: 32,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
      }}>
        <h3 style={{
          fontSize: 18,
          fontWeight: 700,
          color: 'var(--text-primary)',
        }}>
          🎹 Interactive Piano
        </h3>
        <span style={{
          fontSize: 12,
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
          padding: '4px 12px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 100,
          border: '1px solid var(--border-color)',
        }}>
          Use keyboard: A-K or click
        </span>
      </div>

      <div style={{
        position: 'relative',
        height: 180,
        display: 'flex',
        userSelect: 'none',
      }}>
        {/* White keys */}
        {whiteKeys.map((key, i) => {
          const isActive = activeNotes.has(key.index)
          return (
            <div
              key={key.note}
              onMouseDown={() => playNote(key.index)}
              onMouseUp={() => stopNote(key.index)}
              onMouseLeave={() => stopNote(key.index)}
              onTouchStart={(e) => { e.preventDefault(); playNote(key.index) }}
              onTouchEnd={() => stopNote(key.index)}
              style={{
                flex: 1,
                height: '100%',
                background: isActive
                  ? 'linear-gradient(180deg, #e0ddd0, #d0cdc0)'
                  : 'linear-gradient(180deg, #ffffff, #f0ede0)',
                border: '1px solid #c0bdb0',
                borderRadius: '0 0 6px 6px',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 1,
                transition: 'background 0.05s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: 8,
                boxShadow: isActive
                  ? 'inset 0 2px 8px rgba(0,0,0,0.2)'
                  : '0 4px 8px rgba(0,0,0,0.3)',
              }}
            >
              <span style={{
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                color: '#999',
                fontWeight: 600,
              }}>{keyLabels[key.index]}</span>
            </div>
          )
        })}

        {/* Black keys */}
        {blackKeys.map((key) => {
          const isActive = activeNotes.has(key.index)
          const whiteIndex = whiteKeys.findIndex((w) => w.index > key.index) - 1
          const totalWhite = whiteKeys.length
          const leftPercent = ((whiteIndex + 0.65) / totalWhite) * 100

          return (
            <div
              key={key.note}
              onMouseDown={() => playNote(key.index)}
              onMouseUp={() => stopNote(key.index)}
              onMouseLeave={() => stopNote(key.index)}
              onTouchStart={(e) => { e.preventDefault(); playNote(key.index) }}
              onTouchEnd={() => stopNote(key.index)}
              style={{
                position: 'absolute',
                left: `${leftPercent}%`,
                width: `${(0.55 / totalWhite) * 100}%`,
                height: '60%',
                background: isActive
                  ? 'linear-gradient(180deg, #444, #333)'
                  : 'linear-gradient(180deg, #333, #111)',
                borderRadius: '0 0 4px 4px',
                cursor: 'pointer',
                zIndex: 2,
                transition: 'background 0.05s',
                boxShadow: isActive
                  ? 'inset 0 2px 6px rgba(0,0,0,0.5)'
                  : '0 4px 8px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: 6,
              }}
            >
              <span style={{
                fontSize: 9,
                fontFamily: 'var(--font-mono)',
                color: '#666',
                fontWeight: 600,
              }}>{keyLabels[key.index]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
