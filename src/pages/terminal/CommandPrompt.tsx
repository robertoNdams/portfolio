import { type KeyboardEvent, type RefObject, type SubmitEvent, useRef, useState } from 'react'
import { completeCommand } from './commands'

interface Props {
  inputRef: RefObject<HTMLInputElement | null>
  onRun: (command: string) => void
}

export function CommandPrompt({ inputRef, onRun }: Props) {
  const [value, setValue] = useState('')
  const history = useRef<string[]>([])
  /** Position in the history; equal to its length when not browsing it. */
  const historyIndex = useRef(0)

  const submit = (event: SubmitEvent) => {
    event.preventDefault()
    if (!value.trim()) return
    history.current.push(value)
    historyIndex.current = history.current.length
    onRun(value)
    setValue('')
  }

  const browseHistory = (step: -1 | 1) => {
    const last = history.current.length
    historyIndex.current = Math.min(Math.max(historyIndex.current + step, 0), last)
    setValue(history.current[historyIndex.current] ?? '')
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (historyIndex.current > 0) browseHistory(-1)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      browseHistory(1)
    } else if (event.key === 'Tab' && !event.shiftKey) {
      // With nothing left to complete, Tab moves the focus as usual.
      const completed = completeCommand(value)
      if (completed && completed !== value) {
        event.preventDefault()
        setValue(completed)
      }
    }
  }

  return (
    <>
      <form autoComplete="off" className="terminal-prompt" onSubmit={submit}>
        <label htmlFor="commandInput">
          <span>gilles@essoki</span>:<b>~</b>$
        </label>
        <input
          aria-label="Enter a terminal command"
          autoComplete="off"
          id="commandInput"
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type a command…"
          ref={inputRef}
          spellCheck={false}
          type="text"
          value={value}
        />
        <button aria-label="Run command" type="submit">
          ↵
        </button>
      </form>
      <div className="terminal-hint">
        <span>ENTER</span> run command <span>↑ ↓</span> history <span>TAB</span> autocomplete
      </div>
    </>
  )
}
