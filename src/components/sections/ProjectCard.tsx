import type { Project } from '../../content/projects'
import { ExternalLink } from '../ui/ExternalLink'
import { numbered } from '../ui/numbered'

interface Props {
  project: Project
  position: number
}

export function ProjectCard({ project, position }: Props) {
  const text = (
    <>
      <div className="projectlabel">{numbered(position, project.label)}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul>
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <div className="projectbottom">
        {project.tagline}{' '}
        <ExternalLink className="projectlink" href={project.url}>
          GITHUB ↗
        </ExternalLink>
      </div>
    </>
  )

  return (
    <article className={project.wide ? 'project wide' : 'project'}>
      {/* A wide card is a two-column grid, so its text needs a wrapper. */}
      {project.wide ? <div>{text}</div> : text}
      <div className="art">
        <div className="orbit" />
        <div className="orbit two" />
        <div className="cube">{project.art.core}</div>
        <span className="tiny t1">{project.art.top}</span>
        <span className="tiny t2">{project.art.bottom}</span>
      </div>
    </article>
  )
}
