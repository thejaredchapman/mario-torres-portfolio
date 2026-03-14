import Navbar from './components/Navbar'
import ParticleField from './components/ParticleField'
import Hero from './components/Hero'
import About from './components/About'
import CodeTerminal from './components/CodeTerminal'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function SectionDivider({ variant = 'default' }) {
  const gradients = {
    default: 'var(--gradient-blend)',
    music: 'var(--gradient-music)',
    code: 'var(--gradient-code)',
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{
        width: '100%',
        maxWidth: 1200,
        height: 1,
        background: `linear-gradient(90deg, transparent, var(--border-color) 20%, var(--border-color) 80%, transparent)`,
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 40,
          height: 4,
          borderRadius: 2,
          background: gradients[variant],
        }} />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <ParticleField />
      <Navbar />
      <Hero />
      <SectionDivider variant="music" />
      <About />
      <CodeTerminal />
      <SectionDivider variant="default" />
      <Journey />
      <SectionDivider variant="code" />
      <Skills />
      <SectionDivider variant="default" />
      <Projects />
      <SectionDivider variant="music" />
      <Contact />
      <Footer />
    </>
  )
}
