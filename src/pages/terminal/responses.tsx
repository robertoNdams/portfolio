import { articles } from '../../content/articles'
import { clients } from '../../content/clients'
import { projects } from '../../content/projects'
import { type SectionId, sectionIds } from '../../content/types'
import { utilityCommands } from './commands'

const descriptions: Record<SectionId, string> = {
  home: 'Opening the homepage and current focus.',
  about: 'Loading story, values and professional timeline.',
  portfolio: 'Loading client case studies and independent projects.',
  writing: 'Loading articles and opinions.',
  lab: 'Opening experiments and interactive technical playgrounds.',
  garden: 'Opening the living knowledge index.',
  resources: 'Loading tools, technologies and useful links.',
  now: 'Loading current activities and areas of focus.',
  beyond: 'Loading learning, certifications and community contributions.',
  connect: 'Opening contact details and social links.',
}

export function SectionDescription({ section }: { section: SectionId }) {
  return (
    <div className="command-response">
      <span className="command-description">{descriptions[section]}</span>
    </div>
  )
}

export function CvNote() {
  return (
    <div className="command-response">
      <strong>CV / RESUME</strong>
      <br />
      <span className="command-description">
        The two-page PDF is available in the Resources section. Use the Download CV link below, or
        type <code>download cv</code>.
      </span>
    </div>
  )
}

export function WhoAmI() {
  return (
    <div className="command-response">
      <strong>GILLES ESSOKI</strong>
      <br />
      Tech Lead Data Engineer · Paris, France
      <br />
      <br />
      Working across data platforms, distributed systems, real-time processing and developer
      tooling.
      <br />
      <span className="command-description">
        Type <code>about</code> for the full story.
      </span>
    </div>
  )
}

export function SectionList() {
  return (
    <div className="command-response">
      <strong>./</strong>
      <br />
      {sectionIds.map((id) => (
        <div key={id}>
          drwxr-xr-x&nbsp; <span className="directory">{id}/</span>
        </div>
      ))}
      <br />
      <span className="command-description">
        {sectionIds.length} sections · {projects.length} independent projects · {clients.length}{' '}
        client engagements · {articles.length} Medium articles
      </span>
    </div>
  )
}

interface HelpProps {
  onRun: (command: string) => void
}

export function Help({ onRun }: HelpProps) {
  return (
    <div className="command-response">
      <strong>AVAILABLE COMMANDS</strong>
      <br />
      <span className="command-description">Navigate the portfolio by entering a command.</span>
      <CommandChips commands={sectionIds} onRun={onRun} />
      <br />
      <strong>UTILITY</strong>
      <CommandChips commands={utilityCommands} onRun={onRun} />
      <span className="command-description">
        Aliases: <code>work</code> → portfolio · <code>articles</code> → writing ·{' '}
        <code>contact</code> → connect · <code>projects</code> → portfolio.
      </span>
      <br />
      <br />
      <span className="command-description">
        External links: <code>open github</code>, <code>open linkedin</code>,{' '}
        <code>open medium</code>, <code>open email</code>.
      </span>
    </div>
  )
}

function CommandChips({ commands, onRun }: HelpProps & { commands: readonly string[] }) {
  return (
    <div className="command-chip-row">
      {commands.map((command) => (
        <button type="button" className="command-chip" onClick={() => onRun(command)} key={command}>
          {command}
        </button>
      ))}
    </div>
  )
}
