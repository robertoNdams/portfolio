import { sections } from '../../components/sections'
import { SectionNavigation } from '../../components/ui/SectionLink'
import type { SectionId } from '../../content/types'
import type { View } from './commands'
import { CvNote, Help, SectionDescription, SectionList, WhoAmI } from './responses'

interface Props {
  view: View
  /** Runs a command from a shortcut button. */
  onRun: (command: string) => void
  /** Follows a link to another section. */
  onNavigate: (section: SectionId) => void
}

export function TerminalOutput({ view, onRun, onNavigate }: Props) {
  return (
    <div className="terminal-output">
      <SectionNavigation value={onNavigate}>
        <ViewContent view={view} onRun={onRun} />
      </SectionNavigation>
    </div>
  )
}

function ViewContent({ view, onRun }: Pick<Props, 'view' | 'onRun'>) {
  switch (view.kind) {
    case 'empty':
      return null
    case 'help':
      return <Help onRun={onRun} />
    case 'list':
      return <SectionList />
    case 'whoami':
      return <WhoAmI />
    case 'section': {
      const SectionContent = sections[view.section]
      return (
        <>
          {view.note === 'cv' && <CvNote />}
          {view.note === 'description' && <SectionDescription section={view.section} />}
          <SectionContent />
        </>
      )
    }
  }
}
