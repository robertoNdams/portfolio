import { pages } from '../../content/links'

export function LandscapeCard() {
  return (
    <a className="mode landscape" href={pages.landscape}>
      <div className="mode-index">01 / VISUAL EXPERIENCE</div>
      <div className="mode-art">
        <span className="orb" />
        <span className="orbit" />
        <span className="node n-a">DATA</span>
        <span className="node n-b">SYSTEMS</span>
        <span className="node n-c">PEOPLE</span>
      </div>
      <h3>
        Landscape <span>↗</span>
      </h3>
      <p>A visual, editorial journey through my work, background, current interests and ideas.</p>
      <b>EXPLORE THE LANDSCAPE</b>
    </a>
  )
}

export function TerminalCard() {
  return (
    <a className="mode terminal" href={pages.terminal}>
      <div className="mode-index">02 / INTERACTIVE EXPERIENCE</div>
      <div className="terminal-art">
        <div className="termbar">
          <i />
          <i />
          <i />
          <span>gilles@essoki: ~</span>
        </div>
        <div className="termcode">
          <p>
            <i>gilles@essoki</i>:~$ <b>help</b>
          </p>
          <p>about&nbsp;&nbsp; portfolio&nbsp;&nbsp; writing</p>
          <p>lab&nbsp;&nbsp;&nbsp; garden&nbsp;&nbsp;&nbsp; now</p>
          <p>
            <i>Explore one command at a time.</i>
          </p>
          <p className="cursor">▌</p>
        </div>
      </div>
      <h3>
        Terminal <span>↗</span>
      </h3>
      <p>
        A hands-on command-line interface for navigating projects, technical notes and resources.
      </p>
      <b>ENTER THE TERMINAL</b>
    </a>
  )
}
