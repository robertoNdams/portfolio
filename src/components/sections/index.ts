import type { ComponentType } from 'react'
import type { SectionId } from '../../content/types'
import { About } from './About'
import { Beyond } from './Beyond'
import { Connect } from './Connect'
import { Garden } from './Garden'
import { Home } from './Home'
import { Lab } from './Lab'
import { Now } from './Now'
import { Portfolio } from './Portfolio'
import { Resources } from './Resources'
import { Writing } from './Writing'

/** The landscape page shows every section; the terminal shows one at a time. */
export const sections: Record<SectionId, ComponentType> = {
  home: Home,
  about: About,
  portfolio: Portfolio,
  writing: Writing,
  lab: Lab,
  garden: Garden,
  resources: Resources,
  now: Now,
  beyond: Beyond,
  connect: Connect,
}
