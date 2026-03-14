import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    icon: '⌨️',
    skills: [
      { name: 'JavaScript', level: 92, color: '#f7df1e' },
      { name: 'TypeScript', level: 85, color: '#3178c6' },
      { name: 'Python', level: 80, color: '#3776ab' },
      { name: 'HTML/CSS', level: 95, color: '#e34c26' },
      { name: 'SQL', level: 78, color: '#336791' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React', level: 90, color: '#61dafb' },
      { name: 'Next.js', level: 82, color: '#ffffff' },
      { name: 'Tailwind CSS', level: 88, color: '#06b6d4' },
      { name: 'Redux', level: 75, color: '#764abc' },
      { name: 'Angular', level: 70, color: '#dd0031' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 85, color: '#339933' },
      { name: 'Express', level: 82, color: '#ffffff' },
      { name: 'PostgreSQL', level: 78, color: '#336791' },
      { name: 'MongoDB', level: 75, color: '#47a248' },
      { name: 'REST APIs', level: 88, color: '#ff6b35' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & DevOps',
    icon: '🔧',
    skills: [
      { name: 'Git', level: 90, color: '#f05032' },
      { name: 'Docker', level: 72, color: '#2496ed' },
      { name: 'AWS', level: 68, color: '#ff9900' },
      { name: 'CI/CD', level: 75, color: '#00d4ff' },
      { name: 'Agile/Scrum', level: 85, color: '#b44dff' },
    ],
  },
]

const musicSkills = [
  { name: 'Music Theory', icon: '🎼' },
  { name: 'Curriculum Design', icon: '📋' },
  { name: 'Public Speaking', icon: '🎤' },
  { name: 'Mentorship', icon: '🤝' },
  { name: 'Band Direction', icon: '🎺' },
  { name: 'Piano', icon: '🎹' },
  { name: 'Guitar', icon: '🎸' },
  { name: 'Composition', icon: '🎵' },
]

function SkillBar({ skill, delay, isInView }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 6,
      }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>{skill.name}</span>
        <span style={{
          fontSize: 12,
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
        }}>{skill.level}%</span>
      </div>
      <div style={{
        height: 6,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.05)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          borderRadius: 3,
          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
          width: isInView ? `${skill.level}%` : '0%',
          transition: `width 1s ease ${delay}s`,
          boxShadow: `0 0 10px ${skill.color}44`,
        }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, isInView] = useInView()
  const [activeTab, setActiveTab] = useState('languages')

  const activeCategory = skillCategories.find(c => c.id === activeTab)

  return (
    <section id="skills" ref={ref} style={{
      padding: '120px 24px',
      position: 'relative',
      zIndex: 1,
      background: 'var(--bg-secondary)',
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
            color: 'var(--accent-code)',
            marginBottom: 12,
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}>
            {'// skills & expertise'}
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-1px',
          }}>
            Technical <span style={{ color: 'var(--accent-code)' }}>Repertoire</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          alignItems: 'start',
        }}>
          {/* Left: Tech skills */}
          <div style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 0.7s ease 0.2s',
          }}>
            {/* Tabs */}
            <div style={{
              display: 'flex',
              gap: 4,
              marginBottom: 32,
              background: 'var(--bg-card)',
              padding: 4,
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              flexWrap: 'wrap',
            }}>
              {skillCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: activeTab === cat.id ? 'var(--accent-blend)' : 'transparent',
                    color: activeTab === cat.id ? 'white' : 'var(--text-secondary)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    fontFamily: 'var(--font-sans)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Skill bars */}
            <div style={{
              padding: 28,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
            }}>
              {activeCategory.skills.map((skill, i) => (
                <SkillBar
                  key={`${activeTab}-${skill.name}`}
                  skill={skill}
                  delay={i * 0.1}
                  isInView={isInView}
                />
              ))}
            </div>
          </div>

          {/* Right: Music / soft skills */}
          <div style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 0.7s ease 0.3s',
          }}>
            <h3 style={{
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 24,
              color: 'var(--text-primary)',
            }}>
              <span style={{ color: 'var(--accent-music)' }}>🎵</span> From the Music Room
            </h3>
            <p style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              marginBottom: 24,
            }}>
              Years of music education gave me transferable skills that make me a stronger engineer. Pattern recognition, rapid iteration, collaboration, and the discipline of daily practice.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
            }}>
              {musicSkills.map((skill, i) => (
                <div key={i} style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(15px)',
                  transition: `all 0.5s ease ${0.4 + i * 0.06}s`,
                  cursor: 'default',
                }}>
                  <span style={{ fontSize: 20 }}>{skill.icon}</span>
                  {skill.name}
                </div>
              ))}
            </div>

            {/* Code as music metaphor */}
            <div style={{
              marginTop: 24,
              padding: 20,
              borderRadius: 'var(--radius-md)',
              background: 'rgba(180, 77, 255, 0.05)',
              border: '1px solid rgba(180, 77, 255, 0.15)',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
            }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{'// music === code'}</div>
              <div><span style={{ color: 'var(--accent-music)' }}>practice()</span> {'=> '}<span style={{ color: 'var(--accent-code)' }}>debug()</span></div>
              <div><span style={{ color: 'var(--accent-music)' }}>compose()</span> {'=> '}<span style={{ color: 'var(--accent-code)' }}>architect()</span></div>
              <div><span style={{ color: 'var(--accent-music)' }}>conduct()</span> {'=> '}<span style={{ color: 'var(--accent-code)' }}>leadTeam()</span></div>
              <div><span style={{ color: 'var(--accent-music)' }}>perform()</span> {'=> '}<span style={{ color: 'var(--accent-code)' }}>ship()</span></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills .section-container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
