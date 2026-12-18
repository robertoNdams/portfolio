import { type LinkName, links } from '../../content/links'
import { type SectionId, sectionIds } from '../../content/types'

/** What the output area shows. */
export type View =
  | { kind: 'empty' | 'help' | 'list' | 'whoami' }
  | { kind: 'section'; section: SectionId; note?: 'description' | 'cv' }

/** What a command does. */
export type Command =
  | { type: 'show'; view: View; path: string }
  | { type: 'clear' }
  | { type: 'toggle-theme' }
  | { type: 'open-link'; link: LinkName }
  | { type: 'download-cv' }
  | { type: 'error'; message: string }

export const utilityCommands = ['help', 'ls', 'whoami', 'cv', 'theme', 'clear']

const aliases = new Map<string, SectionId>([
  ['profile', 'about'],
  ['work', 'portfolio'],
  ['projects', 'portfolio'],
  ['clients', 'portfolio'],
  ['articles', 'writing'],
  ['notes', 'garden'],
  ['toolbox', 'resources'],
  ['contact', 'connect'],
  ['socials', 'connect'],
  ['current', 'now'],
])

const completions = [
  ...sectionIds,
  'help',
  'ls',
  'whoami',
  'projects',
  'clients',
  'cv',
  'clear',
  'theme',
]

const isSectionId = (word: string): word is SectionId =>
  (sectionIds as readonly string[]).includes(word)

const isLinkName = (word: string | undefined): word is LinkName =>
  word !== undefined && Object.hasOwn(links, word)

export const sectionPath = (section: SectionId) => (section === 'home' ? '~' : `~/${section}`)

/** Turns typed text into a command, without running it. */
export function parseCommand(input: string): Command {
  const [name = '', argument] = input.trim().toLowerCase().split(/\s+/)

  switch (name) {
    case 'clear':
      return { type: 'clear' }
    case 'theme':
      return { type: 'toggle-theme' }
    case 'help':
    case '--help':
      return { type: 'show', view: { kind: 'help' }, path: '~/help' }
    case 'ls':
    case 'dir':
      return { type: 'show', view: { kind: 'list' }, path: '~' }
    case 'whoami':
      return { type: 'show', view: { kind: 'whoami' }, path: '~/whoami' }
    case 'cv':
    case 'resume':
      return {
        type: 'show',
        view: { kind: 'section', section: 'resources', note: 'cv' },
        path: sectionPath('resources'),
      }
    case 'open':
      return isLinkName(argument)
        ? { type: 'open-link', link: argument }
        : { type: 'error', message: 'Usage: open github | linkedin | medium | email' }
    case 'download':
      if (argument === 'cv' || argument === 'resume') return { type: 'download-cv' }
  }

  const section = isSectionId(name) ? name : aliases.get(name)
  if (section) {
    return {
      type: 'show',
      view: { kind: 'section', section, note: 'description' },
      path: sectionPath(section),
    }
  }

  return {
    type: 'error',
    message: `command not found: ${name}. Type "help" to list available commands.`,
  }
}

export function completeCommand(input: string): string | undefined {
  const start = input.toLowerCase()
  return completions.find((command) => command.startsWith(start))
}
