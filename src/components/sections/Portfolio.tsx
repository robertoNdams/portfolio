import { projects } from '../../content/projects'
import { Section, Subhead } from '../ui/Section'
import { ClientExplorer } from './ClientExplorer'
import { ProjectCard } from './ProjectCard'

export function Portfolio() {
  return (
    <Section
      id="portfolio"
      index="PORTFOLIO / PROJECTS & CASE STUDIES"
      title="Selected work, in context."
      intro="Client engagements and independent projects — the challenges, contributions and systems behind the outcomes."
    >
      <Subhead id="case-studies">CLIENT CASE STUDIES</Subhead>
      <ClientExplorer />

      <Subhead id="independent-projects">INDEPENDENT PROJECTS</Subhead>
      <div className="projects">
        {projects.map((project, i) => (
          <ProjectCard project={project} position={i} key={project.id} />
        ))}
      </div>
    </Section>
  )
}
