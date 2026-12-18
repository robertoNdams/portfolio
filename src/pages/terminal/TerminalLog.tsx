interface Props {
  lines: { id: number; kind: 'command' | 'error'; text: string }[]
  cleared: boolean
}

export function TerminalLog({ lines, cleared }: Props) {
  return (
    <div aria-live="polite" className="terminal-log">
      {cleared ? (
        <div className="boot-line muted-line">
          Terminal cleared. Type <code>help</code> to continue.
        </div>
      ) : (
        <>
          <div className="boot-line">
            Welcome to <strong>Gilles Essoki’s personal website</strong>.
          </div>
          <div className="boot-line muted-line">
            A command-line-inspired way to explore my work, ideas and experiments.
          </div>
          <div className="boot-line muted-line">
            Type <code>help</code> to see available commands.
          </div>
        </>
      )}
      {lines.map((line) =>
        line.kind === 'command' ? (
          <div className="log-command" key={line.id}>
            <span className="log-user">gilles@essoki</span>:<span>~</span>${' '}
            <span className="log-cmd">{line.text}</span>
          </div>
        ) : (
          <div className="log-message log-error" key={line.id}>
            {line.text}
          </div>
        ),
      )}
    </div>
  )
}
