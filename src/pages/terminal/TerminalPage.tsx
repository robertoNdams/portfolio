import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from '../../components/ui/ExternalLink'
import { links } from '../../content/links'
import { CommandPrompt } from './CommandPrompt'
import { TerminalHeader } from './TerminalHeader'
import { TerminalLog } from './TerminalLog'
import { TerminalOutput } from './TerminalOutput'
import { TerminalSidebar } from './TerminalSidebar'
import { useTerminal } from './useTerminal'

const DEFAULT_DOMAIN = 'robertondams.github.io'

export function TerminalPage() {
  const [light, setLight] = useState(false)
  const toggleTheme = () => setLight((isLight) => !isLight)
  const terminal = useTerminal({ onToggleTheme: toggleTheme })
  const commandInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.body.classList.toggle('light', light)
  }, [light])

  useEffect(() => {
    commandInput.current?.focus({ preventScroll: true })
  }, [])

  const runShortcut = (command: string) => {
    terminal.run(command)
    commandInput.current?.focus()
  }

  const year = new Date().getFullYear()
  const { hostname } = window.location
  const domain = hostname && hostname !== 'localhost' ? hostname : DEFAULT_DOMAIN

  return (
    <>
      <TerminalHeader
        activeSection={terminal.activeSection}
        light={light}
        onRun={runShortcut}
        onToggleTheme={toggleTheme}
      />
      <main className="wrap" id="terminalApp">
        <div className="terminal-intro">
          <div className="terminal-eyebrow">
            <span className="prompt-mark">$</span> INTERACTIVE PERSONAL WEBSITE
          </div>
          <h1>
            Explore my work.
            <br />
            <span>One command at a time.</span>
          </h1>
          <p>
            Data platforms, distributed systems, developer tooling and the people behind them. Type
            a command or choose a shortcut to navigate.
          </p>
        </div>
        <div className="terminal-layout">
          <TerminalSidebar activeSection={terminal.activeSection} onRun={runShortcut} />
          <section aria-label="Interactive website terminal" className="terminal-window">
            <div className="terminal-window-bar">
              <div className="window-lights">
                <i />
                <i />
                <i />
              </div>
              <div className="window-title">
                gilles@essoki: <span>{terminal.path}</span>
              </div>
              <div className="window-tag">zsh · portfolio</div>
            </div>
            <div className="terminal-screen">
              <TerminalLog lines={terminal.log} cleared={terminal.cleared} />
              <TerminalOutput view={terminal.view} onRun={runShortcut} onNavigate={terminal.run} />
              <CommandPrompt inputRef={commandInput} onRun={terminal.run} />
            </div>
          </section>
        </div>
        <div className="terminal-bottomline">
          <span>SESSION: PERSONAL PORTFOLIO</span>
          <span>© {year} GILLES ESSOKI</span>
        </div>
      </main>
      <footer className="wrap">
        <span>
          © {year} GILLES ESSOKI <span className="footer-divider">/</span> PERSONAL WEBSITE
        </span>
        <span className="footer-domain">
          SITE <strong>{domain}</strong>
        </span>
        <div className="footlinks">
          <a href={links.email}>EMAIL</a>
          <ExternalLink href={links.linkedin}>LINKEDIN</ExternalLink>
          <ExternalLink href={links.github}>GITHUB</ExternalLink>
          <a href="#terminalApp">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  )
}
