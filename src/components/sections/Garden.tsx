import { gardenTopics } from '../../content/topics'
import { Section } from '../ui/Section'

export function Garden() {
  return (
    <Section
      id="garden"
      index="GARDEN / NOTES & KNOWLEDGE"
      title="Ideas that keep growing."
      intro="A living index of themes I return to across projects, research and writing. These are knowledge areas, not a list of unpublished articles."
    >
      <div className="garden-grid">
        {gardenTopics.map((topic) => (
          <article className="garden-card" key={topic.title}>
            <h3>{topic.title}</h3>
            <p>{topic.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
