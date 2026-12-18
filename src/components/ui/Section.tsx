import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  index: string
  title: string
  intro: string
  children: ReactNode
}

export function Section({ id, index, title, intro, children }: SectionProps) {
  return (
    <section id={id}>
      <div className="wrap">
        <div className="sectiontop">
          <div>
            <div className="index">{index}</div>
            <h2>{title}</h2>
          </div>
          <p>{intro}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

interface SubheadProps {
  id?: string
  children: ReactNode
}

export function Subhead({ id, children }: SubheadProps) {
  return (
    <div className="home-subhead" id={id}>
      <div className="index">{children}</div>
    </div>
  )
}
