import { currentActivities } from '../../content/topics'
import { Section } from '../ui/Section'

export function Now() {
  return (
    <Section
      id="now"
      index="NOW / CURRENT ACTIVITIES"
      title="What I’m focused on."
      intro="A snapshot based on the latest role and project information represented in this portfolio."
    >
      <div className="now-grid">
        {currentActivities.map((activity) => (
          <article className="now-card" key={activity.label}>
            <div className="index">{activity.label}</div>
            <h3>{activity.title}</h3>
            <p>{activity.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
