import { useState } from 'react'
import { BackHome } from '../../components/ui/BackHome'
import { type SectionId, sectionIds } from '../../content/types'

interface Props {
  activeSection: SectionId
  light: boolean
  onRun: (command: string) => void
  onToggleTheme: () => void
}

export function TerminalHeader({ activeSection, light, onRun, onToggleTheme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const themeAction = light ? 'Switch to dark theme' : 'Switch to light theme'

  return (
    <header className="terminal-header">
      <div className="terminal-header-inner wrap">
        <BackHome />
        {/* biome-ignore lint/a11y/useValidAnchor: it is a link home, opened inside the terminal */}
        <a
          className="terminal-brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            onRun('home')
          }}
        >
          <span className="brand-path">~/</span> GILLES<span className="brand-accent">.ESSOKI</span>
        </a>
        <div className="terminal-header-meta">
          <span className="status-dot" /> PERSONAL WEBSITE <span className="meta-sep">/</span>{' '}
          PARIS, FR
        </div>
        <div className="terminal-header-actions">
          <button
            type="button"
            className="themebtn"
            aria-label={themeAction}
            title={themeAction}
            onClick={onToggleTheme}
          >
            {light ? '☾' : '☼'} <span>{light ? 'Dark' : 'Light'}</span>
          </button>
          <button
            type="button"
            className="menu"
            aria-label="Toggle commands"
            aria-controls="terminal-links"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            ⌘
          </button>
        </div>
      </div>
      <nav
        aria-label="Terminal shortcuts"
        className={menuOpen ? 'terminal-nav wrap open' : 'terminal-nav wrap'}
        id="terminal-links"
      >
        {sectionIds.map((id) => (
          <button
            type="button"
            className={id === activeSection ? 'term-nav-command active' : 'term-nav-command'}
            onClick={() => onRun(id)}
            key={id}
          >
            {id}
          </button>
        ))}
      </nav>
    </header>
  )
}
