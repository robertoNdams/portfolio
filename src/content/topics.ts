import type { Card } from './types'

export const gardenTopics: Omit<Card, 'label'>[] = [
  {
    title: 'DATA ENGINEERING',
    text: 'Model quality, lineage, metadata and dependable analytical foundations.',
  },
  {
    title: 'STREAMING SYSTEMS',
    text: 'Event-driven design, stream processing, contracts and operational reliability.',
  },
  {
    title: 'DISTRIBUTED SYSTEMS',
    text: 'Trade-offs in coordination, scalability, resilience and system boundaries.',
  },
  {
    title: 'QUERY EXECUTION',
    text: 'Adaptive execution, workload learning and continuous optimization.',
  },
  {
    title: 'DEVELOPER EXPERIENCE',
    text: 'Tooling, automation and feedback loops that make engineering easier.',
  },
  {
    title: 'TECHNICAL LEADERSHIP',
    text: 'Clarity, shared ownership, mentoring and sustainable engineering practices.',
  },
]

export const toolbox = [
  {
    title: 'Languages',
    tools: ['Python', 'Java', 'Golang', 'SQL', 'Scala', 'Bash', 'Rust', 'Elixir', 'JavaScript'],
  },
  {
    title: 'Data & streaming',
    tools: ['Apache Spark', 'Kafka', 'Flink', 'Airflow', 'dbt', 'Apache Arrow', 'NoSQL'],
  },
  {
    title: 'Cloud & infrastructure',
    tools: ['Kubernetes', 'GCP', 'AWS', 'Azure', 'Helm', 'GitLab CI/CD', 'Azure Pipelines'],
  },
  {
    title: 'Architecture & other',
    tools: [
      'gRPC',
      'Distributed systems',
      'Data quality',
      'Machine learning',
      'Deep learning',
      'ETL / ELT',
    ],
  },
]

export const currentActivities: Card[] = [
  {
    label: 'CURRENT ROLE',
    title: 'Tech Lead Data',
    text: 'Onepoint · Paris · October 2023 — present. Leading data engineering initiatives across multiple sectors, platforms and real-time architectures.',
  },
  {
    label: 'IN PROGRESS',
    title: 'DynamicAPI',
    text: 'Developing a dynamic API platform around gRPC, provider discovery and runtime execution.',
  },
  {
    label: 'RESEARCH',
    title: 'SE3 — Self-Evolving Execution Engine',
    text: 'Exploring adaptive query execution and how analytical workloads can evaluate and improve execution strategies.',
  },
  {
    label: 'ONGOING INTERESTS',
    title: 'Streaming, open source & developer tooling',
    text: 'Continuing to explore distributed systems, open-source tools and better ways to improve analytical workloads.',
  },
]
