import type { ReactNode } from 'react'

interface Props {
  href: string
  className?: string
  children: ReactNode
}

export function ExternalLink({ href, className, children }: Props) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  )
}
