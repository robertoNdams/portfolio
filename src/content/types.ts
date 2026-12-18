/** A titled block of text with a small label above it. */
export interface Card {
  label: string
  title: string
  text: string
}

/** Ids of the portfolio sections, in display order. */
export const sectionIds = [
  'home',
  'about',
  'portfolio',
  'writing',
  'lab',
  'garden',
  'resources',
  'now',
  'beyond',
  'connect',
] as const

export type SectionId = (typeof sectionIds)[number]
