import { EMAIL, links } from '../../content/links'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

export function Connect() {
  return (
    <Section
      id="connect"
      index="CONNECT / CONTACT & SOCIAL"
      title="Let’s connect."
      intro="Open to thoughtful conversations about data platforms, architecture, developer tooling and engineering leadership."
    >
      <div className="connectbox">
        <div>
          <div className="overline">Have something interesting in mind?</div>
          <h2>
            Let's build
            <br />
            something useful.
          </h2>
          <p>For conversations about data, platforms, architecture or engineering teams.</p>
        </div>
        <a className="primary" href={links.email}>
          Start a conversation ↗
        </a>
      </div>
      <div className="connect-meta">
        <a className="connect-social" href={links.email}>
          <div className="index">EMAIL</div>
          <span>{EMAIL}</span>
        </a>
        <ExternalLink className="connect-social" href={links.linkedin}>
          <div className="index">LINKEDIN</div>
          <span>Professional profile</span>
        </ExternalLink>
        <ExternalLink className="connect-social" href={links.github}>
          <div className="index">GITHUB</div>
          <span>Code &amp; projects</span>
        </ExternalLink>
        <ExternalLink className="connect-social" href={links.medium}>
          <div className="index">MEDIUM</div>
          <span>Articles &amp; opinions</span>
        </ExternalLink>
      </div>
      <p className="newsletter-note">
        Newsletter: I’m not running one at the moment. For new writing and updates, follow me on
        Medium.
      </p>
    </Section>
  )
}
