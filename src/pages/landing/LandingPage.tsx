import portrait from '../../assets/gilles-essoki.webp'
import { ExternalLink } from '../../components/ui/ExternalLink'
import { numbered } from '../../components/ui/numbered'
import { signals } from '../../content/landing'
import { cv, links, pages } from '../../content/links'
import { LandscapeCard, TerminalCard } from './ModeCards'

export function LandingPage() {
  return (
    <>
      <header className="top">
        <a className="wordmark" href={pages.landing}>
          GILLES<span>.ESSOKI</span>
        </a>
        <span className="top-meta">
          <i /> PARIS, FRANCE · OPEN TO CONVERSATIONS
        </span>
      </header>
      <main className="shell">
        <Intro />
        <Signals />
        <section className="choose">
          <div>
            <span className="label">CHOOSE YOUR WAY IN</span>
            <h2>Two ways to explore.</h2>
            <p>Same work and ideas. Different perspectives.</p>
          </div>
          <div className="modes">
            <LandscapeCard />
            <TerminalCard />
          </div>
        </section>
        <Closing />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} GILLES ESSOKI</span>
        <span>BUILT WITH CURIOSITY · PARIS</span>
      </footer>
    </>
  )
}

function Intro() {
  return (
    <section className="intro">
      <div className="intro-copy">
        <div className="kicker">A PERSONAL SPACE FOR IDEAS, SYSTEMS &amp; BUILDING</div>
        <h1>
          Making data
          <br />
          <em>work better.</em>
        </h1>
        <p className="lead">
          I’m Gilles, a Tech Lead Data Engineer. I work across data platforms, distributed systems
          and developer tooling — with a focus on making complex systems understandable, dependable
          and useful.
        </p>
        <div className="intro-links">
          <a href={links.email}>Start a conversation ↗</a>
          <a href={cv.href} download={cv.fileName}>
            Download my CV ↓
          </a>
        </div>
      </div>
      <figure className="portrait">
        <img
          src={portrait}
          alt="Portrait of Gilles Essoki wearing a light grey suit and purple bow tie"
        />
        <figcaption>
          <span>GILLES ESSOKI</span>
          <span>DATA · SYSTEMS · ENGINEERING</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Signals() {
  return (
    <section className="signals" aria-label="At a glance">
      {signals.map(({ label, titleLines: [first, second], text }, i) => (
        <article key={label}>
          <span className="label">{numbered(i, label)}</span>
          <h2>
            {first}
            <br />
            {second}
          </h2>
          <p>{text}</p>
        </article>
      ))}
    </section>
  )
}

function Closing() {
  return (
    <section className="closing">
      <span className="label">BEYOND THE INTERFACE</span>
      <p>
        Curiosity, clarity, ownership and enablement.
        <br />
        <em>Good engineering should make people stronger.</em>
      </p>
      <div className="socials">
        <ExternalLink href={links.linkedin}>LINKEDIN ↗</ExternalLink>
        <ExternalLink href={links.github}>GITHUB ↗</ExternalLink>
        <ExternalLink href={links.medium}>MEDIUM ↗</ExternalLink>
        <a href={links.email}>EMAIL ↗</a>
      </div>
    </section>
  )
}
