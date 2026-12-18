import { useState } from 'react'
import { BackHome } from '../../components/ui/BackHome'
import { links, pages } from '../../content/links'

const navigation = [
  { label: 'Overview', target: 'home-focus' },
  { label: 'About', target: 'about' },
  { label: 'Work', target: 'portfolio' },
  { label: 'Now', target: 'now' },
  { label: 'Connect', target: 'connect' },
]

export function LandscapeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="landscape-header">
      <div className="wrap nav">
        <BackHome />
        <a className="logo" href={pages.landing}>
          GILLES<i>.ESSOKI</i>
        </a>
        <nav
          className={menuOpen ? 'navlinks open' : 'navlinks'}
          id="landscape-links"
          aria-label="Main navigation"
        >
          {navigation.map(({ label, target }) => (
            <a href={`#${target}`} onClick={() => setMenuOpen(false)} key={target}>
              {label}
            </a>
          ))}
        </nav>
        <div className="navright">
          <span className="availability">
            <i className="dot" /> OPEN TO CONVERSATIONS
          </span>
          <a className="contactbtn" href={links.email}>
            Contact ↗
          </a>
          <button
            type="button"
            className="menu"
            aria-label="Open navigation"
            aria-controls="landscape-links"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}
