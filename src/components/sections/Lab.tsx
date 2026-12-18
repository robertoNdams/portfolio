import { projects } from '../../content/projects'
import { ExternalLink } from '../ui/ExternalLink'
import { numbered } from '../ui/numbered'
import { Section, Subhead } from '../ui/Section'
import { SystemMap } from './SystemMap'

export function Lab() {
  return (
    <Section
      id="lab"
      index="LAB / EXPERIMENTS & PLAYGROUND"
      title="A place to explore how systems fit together."
      intro="Interactive sketches and technical experiments drawn from the tools and architectures I work with."
    >
      <div className="lab-links">
        {projects.map(({ id, url, lab }, i) => (
          <ExternalLink className="lab-link" href={url} key={id}>
            <div className="index">{numbered(i, lab.label)}</div>
            <h3>{lab.title}</h3>
            <p>{lab.text}</p>
            <span>Explore repository ↗</span>
          </ExternalLink>
        ))}
      </div>

      <Subhead>INTERACTIVE SYSTEM MAP / REAL-TIME DATA FLOW</Subhead>
      <SystemMap />
      <p className="external-note">
        This is an explanatory representation of the technologies and responsibilities listed in the
        CV, not a claim that the original production architecture had exactly this topology.
      </p>
    </Section>
  )
}
