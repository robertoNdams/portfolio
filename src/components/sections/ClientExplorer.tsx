import { useEffect, useRef, useState } from 'react'
import { type Client, clients } from '../../content/clients'
import { numbered } from '../ui/numbered'

/** Client cards; selecting one opens its details below the grid. */
export function ClientExplorer() {
  const [selected, setSelected] = useState<Client | null>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // On small screens the panel opens below the fold.
    if (selected && window.innerWidth < 700) {
      panel.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [selected])

  return (
    <>
      <div className="clientgrid">
        {clients.map((client, i) => (
          <button
            type="button"
            className="client"
            aria-pressed={client === selected}
            onClick={() => setSelected(client)}
            key={client.id}
          >
            <span className="clientno">{numbered(i, client.sector)}</span>
            <b>{client.name}</b>
            <small>{client.summary}</small>
          </button>
        ))}
      </div>
      <div
        aria-live="polite"
        className={selected ? 'clientdetail open' : 'clientdetail'}
        ref={panel}
      >
        {selected && (
          <>
            <div className="label">CLIENT PROJECT / DETAILS</div>
            <h3>{selected.detail.title}</h3>
            <p>{selected.detail.body}</p>
            <div className="stackline">{selected.detail.stack}</div>
          </>
        )}
      </div>
    </>
  )
}
