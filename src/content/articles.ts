import type { Card } from './types'

export const articles: (Card & { url: string })[] = [
  {
    label: 'SEPTEMBER 2026 · DBT / DATA ENGINEERING',
    title: 'The Missing CLI for dbt in 2026',
    text: 'Why I built dbt-forge, and how structural risk analysis can become part of a fast CI workflow.',
    url: 'https://medium.com/@robsz_dams/the-missing-cli-for-dbt-in-2026-1902f160bcbf',
  },
  {
    label: 'JUNE 2026 · AI / SYSTEMS',
    title: 'After Cloud Lock-In Comes Cognitive Lock-In',
    text: 'A reflection on where operational understanding lives when AI systems increasingly design, build and maintain software.',
    url: 'https://medium.com/@robsz_dams/after-cloud-lock-in-comes-cognitive-lock-in-ee3c7fe756a1',
  },
  {
    label: 'APRIL 2023 · DEVELOPER EXPERIENCE',
    title: 'WEBIDECODE: VS Code Web App',
    text: 'A portable, containerized development environment with an editor, terminal and web server.',
    url: 'https://medium.com/@robsz_dams/webidecode-vs-code-web-app-b5b007640f96',
  },
]
