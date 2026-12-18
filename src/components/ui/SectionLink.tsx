import { createContext, type ReactNode, useContext } from 'react'
import type { SectionId } from '../../content/types'

/**
 * How links between sections behave. Left empty, they are ordinary anchors (landscape page).
 * The terminal provides a function, because it shows one section at a time.
 */
export const SectionNavigation = createContext<((section: SectionId) => void) | null>(null)

interface Props {
  section: SectionId
  className?: string
  children: ReactNode
}

export function SectionLink({ section, className, children }: Props) {
  const navigate = useContext(SectionNavigation)
  return (
    <a
      className={className}
      href={`#${section}`}
      onClick={
        navigate
          ? (event) => {
              event.preventDefault()
              navigate(section)
            }
          : undefined
      }
    >
      {children}
    </a>
  )
}
