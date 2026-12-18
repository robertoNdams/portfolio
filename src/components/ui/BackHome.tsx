import { pages } from '../../content/links'

export function BackHome() {
  return (
    <a className="back-home" href={pages.landing} aria-label="Back to home" title="Back to home">
      <span>←</span>
    </a>
  )
}
