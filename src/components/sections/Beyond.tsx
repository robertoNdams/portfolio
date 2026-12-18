import { links } from '../../content/links'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

export function Beyond() {
  return (
    <Section
      id="beyond"
      index="BEYOND WORK / LEARNING & COMMUNITY"
      title="Curiosity beyond delivery."
      intro="Learning, technical community and the interests that continue to shape how I approach engineering."
    >
      <div className="introgrid">
        <div>
          <div className="bigstatement">
            Always exploring what comes <span>next.</span>
          </div>
        </div>
        <div className="introtext">
          <p>
            <strong>Certifications</strong>
            <br />
            Implementing Microsoft Azure Infrastructure Solutions
            <br />
            Data Engineering, Big Data, and Machine Learning on GCP
          </p>
          <p>
            <strong>Community &amp; writing</strong>
            <br />
            Stack Overflow reputation: 457
            <br />
            Contributions and topics include GraphFrames, Spark SQL streaming, Cassandra and
            structured streaming.
          </p>
          <p className="introtext-links">
            <ExternalLink className="textlink" href={links.github}>
              GitHub profile <span>↗</span>
            </ExternalLink>{' '}
            <ExternalLink className="textlink" href={links.linkedin}>
              LinkedIn <span>↗</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </Section>
  )
}
