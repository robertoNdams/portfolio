import { useEffect } from 'react'
import { sections } from '../../components/sections'
import { ExternalLink } from '../../components/ui/ExternalLink'
import { links, pages } from '../../content/links'
import { sectionIds } from '../../content/types'
import { LandscapeHeader } from './LandscapeHeader'

export function LandscapePage() {
  useEffect(() => {
    // The browser looks for the #section of the URL before React has rendered it.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <LandscapeHeader />
      <main>
        {sectionIds.map((id) => {
          const SectionContent = sections[id]
          return <SectionContent key={id} />
        })}
      </main>
      <footer className="wrap landscape-footer">
        <span>© {new Date().getFullYear()} GILLES ESSOKI · PARIS, FRANCE</span>
        <div className="footlinks">
          <a href={pages.landing}>HOME</a>
          <a href={pages.terminal}>TERMINAL MODE ↗</a>
          <ExternalLink href={links.linkedin}>LINKEDIN ↗</ExternalLink>
        </div>
      </footer>
    </>
  )
}
