import { Fragment } from 'react'
import portrait from '../../assets/gilles-essoki.webp'
import { activities, currentFocus, marqueeTopics } from '../../content/home'
import { cv, links } from '../../content/links'
import { projects } from '../../content/projects'
import { numbered, ordinal } from '../ui/numbered'
import { Section, Subhead } from '../ui/Section'
import { SectionLink } from '../ui/SectionLink'

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AtAGlance />
    </>
  )
}

function Hero() {
  return (
    <div className="wrap hero">
      <div>
        <div className="overline">Tech Lead Data Engineer · Paris, France</div>
        <h1>
          I build the
          <br />
          systems <span>behind</span>
          <br />
          the data.
        </h1>
        <p className="hero-copy">
          I’m Gilles — an engineer working at the intersection of{' '}
          <strong>data platforms, distributed systems and technical leadership.</strong> I turn
          complex data challenges into systems that teams can trust, evolve and build on.
        </p>
        <div className="hero-actions">
          <SectionLink className="primary" section="portfolio">
            Explore the portfolio ↘
          </SectionLink>
          <a className="cvbtn" download={cv.fileName} href={cv.href}>
            ↓ Download CV
          </a>
          <a className="textlink" href={links.email}>
            Get in touch <span>↗</span>
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-frame">
          <img alt="Portrait of Gilles Essoki" src={portrait} />
        </div>
        <div className="portrait-caption">
          <span className="portrait-caption-dot" />
          <span>
            <b>GILLES ESSOKI</b>
            <small>TECH LEAD DATA ENGINEER</small>
          </span>
        </div>
        <div className="portrait-index">
          PARIS
          <br />
          FRANCE
          <br />
          <em>48°51′N</em>
        </div>
      </div>
      <div className="scrollhint">SCROLL TO EXPLORE ↓</div>
    </div>
  )
}

function Marquee() {
  return (
    <div className="marquee">
      {marqueeTopics.map((topic) => (
        <Fragment key={topic}>
          {topic} <span>✳</span>{' '}
        </Fragment>
      ))}
    </div>
  )
}

function AtAGlance() {
  return (
    <Section
      id="home-focus"
      index="HOME / AT A GLANCE"
      title="A little of what I do."
      intro="Data platforms, real-time systems and tools that make engineering work clearer and more dependable."
    >
      <Subhead>WHAT I DO</Subhead>
      <div className="worklist">
        {activities.map((activity, i) => (
          <div className="work" key={activity.label}>
            <div className="workno">{numbered(i, activity.label)}</div>
            <div>
              <h3>{activity.title}</h3>
              <p>{activity.text}</p>
            </div>
            <div className="arrow">↗</div>
          </div>
        ))}
      </div>

      <Subhead>CURRENT FOCUS</Subhead>
      <div className="focus-grid">
        {currentFocus.map((focus, i) => (
          <article className="focus-card" key={focus.title}>
            <div className="index">CURRENT FOCUS / {ordinal(i)}</div>
            <h3>{focus.title}</h3>
            <p>{focus.text}</p>
          </article>
        ))}
      </div>

      <Subhead>FEATURED WORK</Subhead>
      <div className="featured-work">
        {projects.map(({ id, featured }, i) => (
          <SectionLink className="featured-item" section="portfolio" key={id}>
            <span className="index">{numbered(i, featured.label)}</span>
            <b>{featured.title}</b>
            <span>{featured.text}</span>
            <i>↗</i>
          </SectionLink>
        ))}
      </div>
    </Section>
  )
}
