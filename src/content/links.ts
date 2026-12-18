export const EMAIL = 'robertondame@gmail.com'

export const links = {
  email: `mailto:${EMAIL}`,
  github: 'https://github.com/robertoNdams',
  linkedin: 'https://www.linkedin.com/in/gillesessoki',
  medium: 'https://medium.com/@robsz_dams',
} as const

export type LinkName = keyof typeof links

export const cv = {
  fileName: 'Gilles_Essoki_CV.pdf',
  href: `${import.meta.env.BASE_URL}Gilles_Essoki_CV.pdf`,
} as const

export const pages = {
  landing: 'index.html',
  landscape: 'landscape.html',
  terminal: 'terminal.html',
} as const
