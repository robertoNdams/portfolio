import portrait from '../../assets/gilles-essoki.webp'
import { ExternalLink } from '../../components/ui/ExternalLink'
import { ordinal } from '../../components/ui/numbered'
import { links } from '../../content/links'
import { type SectionId, sectionIds } from '../../content/types'

interface Props {
  activeSection: SectionId
  onRun: (command: string) => void
}

export function TerminalSidebar({ activeSection, onRun }: Props) {
  return (
    <aside className="terminal-sidebar">
      <div className="sidebar-profile">
        <div className="sidebar-avatar">
          <img alt="" src={portrait} />
        </div>
        <div>
          <strong>Gilles Essoki</strong>
          <span>Tech Lead Data Engineer</span>
        </div>
      </div>
      <div className="sidebar-meta">
        <div>
          <span>LOCATION</span>
          <b>Paris, France</b>
        </div>
        <div>
          <span>FOCUS</span>
          <b>Data · Streaming · Tooling</b>
        </div>
        <div>
          <span>STATUS</span>
          <b>
            <i className="status-dot" /> Open to conversations
          </b>
        </div>
      </div>
      <div className="command-index">
        <div className="command-label">
          COMMAND INDEX <span>01—{ordinal(sectionIds.length - 1)}</span>
        </div>
        {sectionIds.map((id, i) => (
          <button
            type="button"
            className={id === activeSection ? 'active' : undefined}
            onClick={() => onRun(id)}
            key={id}
          >
            <span>{ordinal(i)}</span> {id}
          </button>
        ))}
      </div>
      <div className="sidebar-links">
        <ExternalLink href={links.github}>GITHUB ↗</ExternalLink>
        <ExternalLink href={links.linkedin}>LINKEDIN ↗</ExternalLink>
        <a href={links.email}>EMAIL ↗</a>
      </div>
    </aside>
  )
}
