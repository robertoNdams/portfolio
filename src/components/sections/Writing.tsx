import { articles } from '../../content/articles'
import { links } from '../../content/links'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

export function Writing() {
  return (
    <Section
      id="writing"
      index="WRITING / ARTICLES & OPINIONS"
      title="Ideas, in writing."
      intro="Ideas on data engineering, software architecture, AI and developer tooling — published on Medium."
    >
      <div className="journal">
        {articles.map((article) => (
          <article className="article" key={article.url}>
            <div className="date">{article.label}</div>
            <h3>{article.title}</h3>
            <p>{article.text}</p>
            <ExternalLink href={article.url}>READ ON MEDIUM ↗</ExternalLink>
          </article>
        ))}
      </div>
      <div className="writing-more">
        <ExternalLink className="textlink" href={links.medium}>
          View all writing on Medium <span>↗</span>
        </ExternalLink>
      </div>
    </Section>
  )
}
