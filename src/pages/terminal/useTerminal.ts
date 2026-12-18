import { useReducer } from 'react'
import { cv, links } from '../../content/links'
import type { SectionId } from '../../content/types'
import { type Command, parseCommand, sectionPath, type View } from './commands'

const MAX_LOG_LINES = 18

interface LogLine {
  id: number
  kind: 'command' | 'error'
  text: string
}

interface TerminalState {
  view: View
  path: string
  /** Section highlighted in the menus: the last one opened, even after `help` or `ls`. */
  activeSection: SectionId
  log: LogLine[]
  cleared: boolean
  nextLineId: number
}

const initialState: TerminalState = {
  view: { kind: 'section', section: 'home' },
  path: sectionPath('home'),
  activeSection: 'home',
  log: [],
  cleared: false,
  nextLineId: 0,
}

function addLine(state: TerminalState, kind: LogLine['kind'], text: string): TerminalState {
  const line = { id: state.nextLineId, kind, text }
  return {
    ...state,
    log: [...state.log, line].slice(-MAX_LOG_LINES),
    nextLineId: state.nextLineId + 1,
  }
}

function reducer(
  state: TerminalState,
  { input, command }: { input: string; command: Command },
): TerminalState {
  const next = addLine(state, 'command', input)

  switch (command.type) {
    case 'clear':
      return { ...next, log: [], cleared: true, view: { kind: 'empty' }, path: '~' }
    case 'error':
      return addLine(next, 'error', command.message)
    case 'show':
      return {
        ...next,
        view: command.view,
        path: command.path,
        activeSection: command.view.kind === 'section' ? command.view.section : state.activeSection,
      }
    default:
      return next
  }
}

function downloadCv() {
  const anchor = document.createElement('a')
  anchor.href = cv.href
  anchor.download = cv.fileName
  anchor.click()
}

export function useTerminal({ onToggleTheme }: { onToggleTheme: () => void }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const run = (typed: string) => {
    const input = typed.trim()
    if (!input) return

    const command = parseCommand(input)
    dispatch({ input, command })

    switch (command.type) {
      case 'toggle-theme':
        onToggleTheme()
        break
      case 'open-link':
        window.open(links[command.link], command.link === 'email' ? '_self' : '_blank', 'noopener')
        break
      case 'download-cv':
        downloadCv()
        break
    }
  }

  return { ...state, run }
}
