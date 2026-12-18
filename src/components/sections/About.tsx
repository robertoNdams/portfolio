import { facts, principles, timeline } from '../../content/about'
import { numbered } from '../ui/numbered'
import { Section, Subhead } from '../ui/Section'

export function About() {
  return (
    <Section
      id="about"
      index="ABOUT / STORY, VALUES & TIMELINE"
      title="The person behind the systems."
      intro="A career shaped by curiosity, hands-on engineering and a belief that good systems should help people do their best work."
    >
      <div className="introgrid">
        <div className="bigstatement">
          Good engineering is not just making things work. It’s making them{' '}
          <span>understandable, adaptable and dependable.</span>
        </div>
        <div className="introtext">
          <p>
            My work spans the full data engineering landscape: from ingestion and transformation to
            orchestration, real-time processing and the infrastructure that runs it all.
          </p>
          <p>
            Along the way, I’ve worked with product teams, platform teams and engineers across
            consulting and in-house environments — helping shape technical direction while staying
            close to the code.
          </p>
          <p>
            I’m especially interested in streaming, open source, distributed systems and new ways to
            improve how analytical workloads are executed.
          </p>
          <div className="facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.value}>
                <b>{fact.value}</b>
                <small>{fact.label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Subhead>VALUES / HOW I APPROACH ENGINEERING</Subhead>
      <div className="principles">
        {principles.map((principle, i) => (
          <div className="principle" key={principle.label}>
            <div className="num">{numbered(i, principle.label)}</div>
            <h3>{principle.title}</h3>
            <p>{principle.text}</p>
          </div>
        ))}
      </div>

      <Subhead>TIMELINE / A FEW CHAPTERS</Subhead>
      {timeline.map((chapter) => (
        <div className="path" key={chapter.period}>
          <time>{chapter.period}</time>
          <div>
            <h3>{chapter.role}</h3>
            <div className="org">{chapter.organization}</div>
            <p>{chapter.text}</p>
          </div>
        </div>
      ))}
    </Section>
  )
}
