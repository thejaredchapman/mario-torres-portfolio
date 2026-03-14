import { useInView } from '../hooks/useInView'

const stats = [
  { label: 'Years Teaching Music', value: '8+', icon: '🎵' },
  { label: 'Students Mentored', value: '500+', icon: '🎓' },
  { label: 'Projects Built', value: '25+', icon: '💻' },
  { label: 'Cups of Coffee', value: '∞', icon: '☕' },
]

export default function About() {
  const [ref, isInView] = useInView()

  return (
    <section id="about" ref={ref} style={{
      padding: '120px 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div className="section-container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 80,
        alignItems: 'center',
      }}>
        {/* Left: visual card */}
        <div style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateX(0)' : 'translateX(-40px)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        }}>
          <div style={{
            position: 'relative',
            padding: 40,
            borderRadius: 'var(--radius-xl)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
          }}>
            {/* Decorative gradient */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: 'var(--gradient-blend)',
            }} />

            <div style={{
              fontSize: 80,
              marginBottom: 24,
              lineHeight: 1,
            }}>
              🎸→💻
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
            }}>
              {stats.map((stat, i) => (
                <div key={i} style={{
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-color)',
                  textAlign: 'center',
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s ease ${0.2 + i * 0.1}s`,
                }}>
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{stat.icon}</div>
                  <div style={{
                    fontSize: 28,
                    fontWeight: 800,
                    background: 'var(--gradient-blend)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>{stat.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: text */}
        <div style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateX(0)' : 'translateX(40px)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--accent-music)',
            marginBottom: 12,
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}>
            {'// about me'}
          </div>

          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: 24,
            letterSpacing: '-1px',
          }}>
            From <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--accent-music)' }}>crescendos</span> to{' '}
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-code)' }}>{'<code />'}</span>
          </h2>

          <p style={{
            fontSize: 17,
            lineHeight: 1.8,
            color: 'var(--text-secondary)',
            marginBottom: 20,
          }}>
            I spent years standing in front of classrooms, teaching students the beauty of music — the discipline of practice, the creativity of composition, and the thrill of performance. Those same skills now fuel my career as a software engineer.
          </p>

          <p style={{
            fontSize: 17,
            lineHeight: 1.8,
            color: 'var(--text-secondary)',
            marginBottom: 20,
          }}>
            Based in <strong style={{ color: 'var(--text-primary)' }}>Chicago</strong>, I bring a musician's ear for patterns, a teacher's patience for debugging, and an unshakable drive to create things that matter. Whether it's a symphony or a system architecture, the process is the same: listen, iterate, and ship something beautiful.
          </p>

          <div style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            marginTop: 24,
          }}>
            {['Problem Solver', 'Team Player', 'Quick Learner', 'Creative Thinker'].map((trait, i) => (
              <span key={i} style={{
                padding: '6px 14px',
                borderRadius: 100,
                fontSize: 13,
                fontWeight: 500,
                background: i % 2 === 0 ? 'rgba(255,107,53,0.1)' : 'rgba(0,212,255,0.1)',
                color: i % 2 === 0 ? 'var(--accent-music)' : 'var(--accent-code)',
                border: `1px solid ${i % 2 === 0 ? 'rgba(255,107,53,0.2)' : 'rgba(0,212,255,0.2)'}`,
              }}>
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .section-container {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
