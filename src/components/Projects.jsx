import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useMouseGlow } from '../hooks/useMouseGlow'

const projects = [
  {
    title: 'BeatCode',
    description: 'An interactive platform that teaches coding through music. Students write JavaScript functions to generate melodies, learning programming logic through audio feedback loops.',
    tags: ['React', 'Web Audio API', 'Node.js', 'MongoDB'],
    gradient: 'linear-gradient(135deg, #ff6b35, #b44dff)',
    icon: '🎵',
    category: 'featured',
    link: '#',
    github: '#',
  },
  {
    title: 'ChiTown Eats',
    description: 'A full-stack restaurant discovery app built for Chicago food lovers. Features neighborhood-based filtering, real-time reviews, and an AI recommendation engine.',
    tags: ['Next.js', 'PostgreSQL', 'Tailwind', 'OpenAI API'],
    gradient: 'linear-gradient(135deg, #00d4ff, #0066cc)',
    icon: '🍕',
    category: 'featured',
    link: '#',
    github: '#',
  },
  {
    title: 'Rhythm Tracker',
    description: 'Practice management tool for music students. Track practice time, set goals, record progress. Built during my teaching years, used by 200+ students.',
    tags: ['React', 'Firebase', 'Chart.js', 'PWA'],
    gradient: 'linear-gradient(135deg, #b44dff, #ff6b35)',
    icon: '🥁',
    category: 'fullstack',
    link: '#',
    github: '#',
  },
  {
    title: 'Portfolio CMS',
    description: 'A headless CMS built for creative professionals. Drag-and-drop gallery management, SEO optimization, and blazing-fast static site generation.',
    tags: ['TypeScript', 'Express', 'React', 'AWS S3'],
    gradient: 'linear-gradient(135deg, #339933, #00d4ff)',
    icon: '🖼️',
    category: 'fullstack',
    link: '#',
    github: '#',
  },
  {
    title: 'Concert Connect',
    description: 'Event management platform for local musicians and venues. Real-time booking, calendar sync, and payment processing.',
    tags: ['React', 'Node.js', 'Stripe', 'Socket.io'],
    gradient: 'linear-gradient(135deg, #ff6b35, #ffd700)',
    icon: '🎤',
    category: 'fullstack',
    link: '#',
    github: '#',
  },
  {
    title: 'DevNotes CLI',
    description: 'A terminal-based note-taking tool for developers. Markdown support, git integration, and fuzzy search. Used daily in my own workflow.',
    tags: ['Python', 'Click', 'SQLite', 'Rich'],
    gradient: 'linear-gradient(135deg, #3776ab, #b44dff)',
    icon: '📝',
    category: 'tools',
    link: '#',
    github: '#',
  },
]

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Featured' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'tools', label: 'Tools' },
]

function ProjectCard({ project, index, isInView }) {
  const { position, handleMouseMove } = useMouseGlow()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        opacity: isInView ? 1 : 0,
        transform: isInView
          ? `translateY(0) scale(1)`
          : `translateY(40px) scale(0.95)`,
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      {/* Mouse glow */}
      {isHovered && (
        <div style={{
          position: 'absolute',
          top: position.y - 100,
          left: position.x - 100,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(180,77,255,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }} />
      )}

      {/* Top gradient bar */}
      <div style={{
        height: 100,
        background: project.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 48,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.2)',
        }} />
        <span style={{
          position: 'relative',
          zIndex: 1,
          transform: isHovered ? 'scale(1.2)' : 'scale(1)',
          transition: 'transform var(--transition-spring)',
        }}>{project.icon}</span>
      </div>

      {/* Content */}
      <div style={{ padding: 24, position: 'relative', zIndex: 1 }}>
        <h3 style={{
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 8,
          color: 'var(--text-primary)',
        }}>{project.title}</h3>

        <p style={{
          fontSize: 14,
          lineHeight: 1.7,
          color: 'var(--text-secondary)',
          marginBottom: 16,
        }}>{project.description}</p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          marginBottom: 16,
        }}>
          {project.tags.map((tag, i) => (
            <span key={i} style={{
              padding: '4px 10px',
              borderRadius: 100,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              fontWeight: 500,
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-color)',
            }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <a href={project.link} style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--accent-code)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            textDecoration: 'none',
          }}>
            Live Demo →
          </a>
          <a href={project.github} style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            textDecoration: 'none',
          }}>
            Source Code
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [ref, isInView] = useInView()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" ref={ref} style={{
      padding: '120px 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div className="section-container">
        <div style={{
          textAlign: 'center',
          marginBottom: 48,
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
            {'// projects'}
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-1px',
          }}>
            Things I've <span style={{ color: 'var(--accent-code)' }}>Built</span>
          </h2>
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginBottom: 48,
          flexWrap: 'wrap',
        }}>
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '8px 20px',
                borderRadius: 100,
                border: filter === f.id ? '1px solid var(--accent-blend)' : '1px solid var(--border-color)',
                background: filter === f.id ? 'rgba(180,77,255,0.1)' : 'transparent',
                color: filter === f.id ? 'var(--accent-blend)' : 'var(--text-secondary)',
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: 24,
        }}>
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
