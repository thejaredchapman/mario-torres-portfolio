import { useInView } from '../hooks/useInView'

const timeline = [
  {
    year: '2014',
    title: 'Music Education Begins',
    description: 'Started teaching music — band, orchestra, general music — at schools across the Chicago area. Fell in love with watching students grow.',
    type: 'music',
    icon: '🎼',
  },
  {
    year: '2016',
    title: 'Building Band Programs',
    description: 'Grew school music programs from the ground up. Organized concerts, led rehearsals, mentored hundreds of students. Learned that leadership is about service.',
    type: 'music',
    icon: '🎺',
  },
  {
    year: '2019',
    title: 'The Spark',
    description: 'Discovered coding through building tools for my classroom. Automating grading, creating interactive music exercises. The logical thinking felt natural — like reading sheet music.',
    type: 'transition',
    icon: '⚡',
  },
  {
    year: '2020',
    title: 'Deep Dive into Tech',
    description: 'Committed fully to the transition. Intensive study of JavaScript, Python, React, and modern web development. The pandemic accelerated the shift, but the passion was already there.',
    type: 'code',
    icon: '📚',
  },
  {
    year: '2022',
    title: 'Software Engineering Career',
    description: 'Landed my first engineering role. Applied the same discipline from music practice — consistent daily effort, attention to detail, and the willingness to fail forward.',
    type: 'code',
    icon: '🚀',
  },
  {
    year: 'Now',
    title: 'Building the Future',
    description: 'Combining creativity from music with technical precision. Building full-stack applications, contributing to teams, and mentoring others making their own career transitions.',
    type: 'code',
    icon: '🌟',
  },
]

function TimelineItem({ item, index }) {
  const [ref, isInView] = useInView({ threshold: 0.2 })
  const isLeft = index % 2 === 0

  const typeColors = {
    music: { bg: 'rgba(255,107,53,0.08)', border: 'rgba(255,107,53,0.2)', accent: 'var(--accent-music)' },
    transition: { bg: 'rgba(180,77,255,0.08)', border: 'rgba(180,77,255,0.2)', accent: 'var(--accent-blend)' },
    code: { bg: 'rgba(0,212,255,0.08)', border: 'rgba(0,212,255,0.2)', accent: 'var(--accent-code)' },
  }

  const colors = typeColors[item.type]

  return (
    <div ref={ref} className="timeline-item" style={{
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      gap: 32,
      marginBottom: 0,
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateY(0)' : 'translateY(30px)',
      transition: `all 0.7s ease ${index * 0.1}s`,
    }}>
      {/* Left content */}
      <div style={{
        textAlign: 'right',
        paddingRight: 8,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }} className={isLeft ? 'timeline-content' : 'timeline-year-side'}>
        {isLeft ? (
          <TimelineCard item={item} colors={colors} />
        ) : (
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            color: colors.accent,
            fontWeight: 600,
          }}>{item.year}</div>
        )}
      </div>

      {/* Center line */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: colors.bg,
          border: `2px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          flexShrink: 0,
          zIndex: 2,
          boxShadow: isInView ? `0 0 20px ${colors.border}` : 'none',
          transition: 'box-shadow 0.6s ease',
        }}>
          {item.icon}
        </div>
        <div style={{
          width: 2,
          flex: 1,
          background: `linear-gradient(to bottom, ${colors.border}, var(--border-color))`,
          minHeight: 40,
        }} />
      </div>

      {/* Right content */}
      <div style={{
        textAlign: 'left',
        paddingLeft: 8,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }} className={!isLeft ? 'timeline-content' : 'timeline-year-side'}>
        {!isLeft ? (
          <TimelineCard item={item} colors={colors} />
        ) : (
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            color: colors.accent,
            fontWeight: 600,
          }}>{item.year}</div>
        )}
      </div>
    </div>
  )
}

function TimelineCard({ item, colors }) {
  return (
    <div style={{
      padding: 24,
      borderRadius: 'var(--radius-lg)',
      background: 'var(--bg-card)',
      border: `1px solid ${colors.border}`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: colors.accent,
        opacity: 0.5,
      }} />
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: colors.accent,
        marginBottom: 8,
        fontWeight: 600,
      }}>{item.year}</div>
      <h3 style={{
        fontSize: 20,
        fontWeight: 700,
        marginBottom: 8,
        color: 'var(--text-primary)',
      }}>{item.title}</h3>
      <p style={{
        fontSize: 15,
        lineHeight: 1.7,
        color: 'var(--text-secondary)',
      }}>{item.description}</p>
    </div>
  )
}

export default function Journey() {
  const [ref, isInView] = useInView()

  return (
    <section id="journey" ref={ref} style={{
      padding: '120px 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div className="section-container">
        <div style={{
          textAlign: 'center',
          marginBottom: 64,
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s ease',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--accent-blend)',
            marginBottom: 12,
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}>
            {'// the journey'}
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-1px',
          }}>
            From <span style={{ color: 'var(--accent-music)' }}>Stage</span> to{' '}
            <span style={{ color: 'var(--accent-code)' }}>Terminal</span>
          </h2>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {timeline.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-item {
            grid-template-columns: auto 1fr !important;
            gap: 16px !important;
          }
          .timeline-year-side {
            display: none !important;
          }
          .timeline-content {
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  )
}
