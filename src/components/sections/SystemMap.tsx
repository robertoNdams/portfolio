import { type KeyboardEvent, useState } from 'react'
import { type SystemNode, systemEdges, systemNodes } from '../../content/systemMap'
import { numbered } from '../ui/numbered'

const NODE_HEIGHT = 68

/** Diagram of the real-time data flow; selecting a node shows its details beside it. */
export function SystemMap() {
  const [selected, setSelected] = useState<SystemNode>(systemNodes[0])

  return (
    <div className="diagram-layout">
      <div className="diagram">
        {/* biome-ignore lint/a11y/useSemanticElements: an SVG cannot be a fieldset */}
        <svg
          aria-label="Interactive event-driven banking architecture diagram"
          role="group"
          viewBox="0 0 700 330"
        >
          <defs>
            <marker id="arr" markerHeight="8" markerWidth="8" orient="auto" refX="6" refY="3">
              <path d="M0,0 L0,6 L7,3 z" fill="#91b875" />
            </marker>
          </defs>
          {systemEdges.map((edge) => (
            <path className="diagram-edge" d={edge} markerEnd="url(#arr)" key={edge} />
          ))}
          {systemNodes.map((node) => (
            <MapNode
              node={node}
              selected={node === selected}
              onSelect={() => setSelected(node)}
              key={node.id}
            />
          ))}
          <text fill="#879589" fontFamily="DM Mono" fontSize="10" x="22" y="310">
            ILLUSTRATIVE FLOW · COMPONENTS BASED ON CV TECHNOLOGIES
          </text>
        </svg>
        <div className="diagram-hint">TIP: TAB TO A COMPONENT OR CLICK A NODE TO EXPLORE IT.</div>
      </div>
      <aside className="diagram-info">
        <div className="label">{numbered(systemNodes.indexOf(selected), selected.kind)}</div>
        <h3>{selected.title}</h3>
        <p>{selected.description}</p>
        <div className="stackline">{selected.stack}</div>
      </aside>
    </div>
  )
}

interface MapNodeProps {
  node: SystemNode
  selected: boolean
  onSelect: () => void
}

function MapNode({ node, selected, onSelect }: MapNodeProps) {
  const { box, labelX, labelLines } = node

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect()
    }
  }

  return (
    // biome-ignore lint/a11y/useSemanticElements: an SVG group cannot be a <button>
    <g
      className={selected ? 'diagram-node selected' : 'diagram-node'}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      <rect height={NODE_HEIGHT} width={box.width} x={box.x} y={box.y} />
      <text textAnchor="middle" x={labelX} y={box.y + 29}>
        {labelLines[0]}
      </text>
      <text textAnchor="middle" x={labelX} y={box.y + 47}>
        {labelLines[1]}
      </text>
    </g>
  )
}
