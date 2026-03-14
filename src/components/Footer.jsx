export default function Footer() {
  return (
    <footer style={{
      padding: '40px 24px',
      textAlign: 'center',
      borderTop: '1px solid var(--border-color)',
      position: 'relative',
      zIndex: 1,
    }}>
      <div className="section-container">
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--text-muted)',
          lineHeight: 2,
        }}>
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: 'var(--accent-music)' }}>{'♪'}</span>
            {' '}Designed & built by <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Mario Torres Jr.</span>{' '}
            <span style={{ color: 'var(--accent-code)' }}>{'</>'}</span>
          </div>
          <div>
            Made with{' '}
            <span style={{ color: 'var(--accent-music)' }}>music</span>,{' '}
            <span style={{ color: 'var(--accent-code)' }}>code</span>,{' '}
            and a whole lot of{' '}
            <span style={{ color: 'var(--accent-blend)' }}>coffee</span>{' '}
            in Chicago, IL
          </div>
          <div style={{ marginTop: 8, opacity: 0.5 }}>
            &copy; {new Date().getFullYear()} Mario Torres Jr. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
