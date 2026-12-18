import type { Card } from './types'

export interface Project {
  id: string
  url: string
  /** Full card in the Portfolio section. */
  label: string
  title: string
  description: string
  highlights: string[]
  tagline: string
  art: { core: string; top: string; bottom: string }
  wide?: boolean
  /** Short card in the Home section. */
  featured: Card
  /** Repository card in the Lab section. */
  lab: Card
}

export const projects: Project[] = [
  {
    id: 'dbt-forge',
    url: 'https://github.com/robertoNdams/dbt-forge',
    label: 'DEVELOPER TOOLING',
    title: 'DBT FORGE',
    description:
      'A CI-first quality CLI for dbt projects. One place to understand change impact, inspect lineage, audit technical debt and generate code.',
    highlights: [
      'Risk-based quality gates for pull requests',
      'Upstream and downstream dependency discovery',
      'Detection of missing tests, docs and dead models',
      'SQL model and schema generation from YAML',
    ],
    tagline: 'Built to work with existing dbt projects · No vendor lock-in',
    art: { core: 'dbt / CI', top: 'LINEAGE GRAPH', bottom: 'QUALITY GATES' },
    featured: {
      label: 'TOOLING',
      title: 'DBT FORGE',
      text: 'A CI-first quality CLI for dbt projects.',
    },
    lab: {
      label: 'DATA TOOLING',
      title: 'DBT FORGE',
      text: 'Lineage, structural quality checks and CI workflows for dbt.',
    },
  },
  {
    id: 'dynamicapi',
    url: 'https://github.com/robertoNdams/dynamicapi',
    label: 'API INFRASTRUCTURE · IN PROGRESS',
    title: 'DynamicAPI',
    description:
      'A dynamic API platform built around gRPC — aiming for REST-like accessibility with strongly typed, high-performance communication.',
    highlights: [
      'Dynamic execution engine loads providers on demand',
      'Self-describing capabilities for databases, files, Kafka and business logic',
      'Runtime discovery of methods, types, examples and documentation',
      'Clients can interact without knowing provider implementation',
    ],
    tagline: 'A flexible interface to evolving capabilities',
    art: { core: 'gRPC', top: 'DISCOVER', bottom: 'EXECUTE' },
    featured: {
      label: 'API INFRASTRUCTURE',
      title: 'DynamicAPI',
      text: 'A dynamic API platform built around gRPC.',
    },
    lab: {
      label: 'API RUNTIME',
      title: 'DynamicAPI',
      text: 'A provider-driven API runtime with discovery and execution capabilities.',
    },
  },
  {
    id: 'se3',
    url: 'https://github.com/robertoNdams/SE3',
    label: 'RESEARCH · QUERY EXECUTION',
    title: 'SE3 — Self-Evolving Execution Engine',
    description:
      'A research-oriented autonomous data execution engine exploring how analytical workloads can continuously discover, evaluate and improve their own execution strategies.',
    highlights: [
      'Goes beyond fixed rules, cost models and statistics with runtime adaptation',
      'Learns across workloads and executions',
      'Explores adaptive query execution and continuous optimization',
    ],
    tagline: 'From static optimization to learning systems',
    art: { core: 'SE³', top: 'OBSERVE', bottom: 'ADAPT · LEARN' },
    wide: true,
    featured: {
      label: 'RESEARCH',
      title: 'SE3',
      text: 'Exploring self-evolving query execution.',
    },
    lab: {
      label: 'QUERY RESEARCH',
      title: 'SE3',
      text: 'Research into adaptive and self-evolving analytical execution.',
    },
  },
]
