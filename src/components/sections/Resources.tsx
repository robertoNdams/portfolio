import { cv, links } from '../../content/links'
import { toolbox } from '../../content/topics'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

export function Resources() {
  return (
    <Section
      id="resources"
      index="RESOURCES / TOOLBOX & LINKS"
      title="The tools behind the work."
      intro="A practical index of languages, platforms and technologies accumulated across data engineering and platform development."
    >
      <div className="stack">
        {toolbox.map((group) => (
          <div className="stackgroup" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tags">
              {group.tools.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="resource-actions">
        <a className="resource-link" download={cv.fileName} href={cv.href}>
          <b>Download the CV</b>
          <span>A concise two-page overview of experience and skills.</span>
          <i>DOWNLOAD PDF ↓</i>
        </a>
        <ExternalLink className="resource-link" href={links.github}>
          <b>GitHub</b>
          <span>Source code, projects and experiments.</span>
          <i>OPEN PROFILE ↗</i>
        </ExternalLink>
        <ExternalLink className="resource-link" href={links.medium}>
          <b>Medium</b>
          <span>Long-form articles and technical opinions.</span>
          <i>READ ARTICLES ↗</i>
        </ExternalLink>
      </div>
    </Section>
  )
}
