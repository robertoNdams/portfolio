import type { Card } from './types'

export const facts = [
  { value: '2016 → now', label: 'Engineering career' },
  { value: 'End to end', label: 'Architecture to delivery' },
  { value: 'Cloud native', label: 'Platforms & infrastructure' },
  { value: 'People first', label: 'Mentoring & collaboration' },
]

export const principles: Card[] = [
  {
    label: 'CLARITY',
    title: 'Make complexity legible.',
    text: 'Good architecture should be explainable. Documentation, explicit contracts and observable systems help teams move with confidence.',
  },
  {
    label: 'OWNERSHIP',
    title: 'Build for the long run.',
    text: 'Production quality is part of design: maintainability, data quality, automation and operational thinking belong from the start.',
  },
  {
    label: 'ENABLEMENT',
    title: 'Make the team stronger.',
    text: 'Share context, develop talent and create engineering practices that let people do their best work together.',
  },
]

interface Chapter {
  period: string
  role: string
  organization: string
  text: string
}

export const timeline: Chapter[] = [
  {
    period: 'OCT 2023 — NOW',
    role: 'Tech Lead Data',
    organization: 'Onepoint · Paris',
    text: 'Leading and delivering data engineering initiatives across retail, energy, fashion, utilities and online banking — including BigQuery, Azure Synapse, Microsoft Fabric, Databricks and real-time Kafka/Flink architectures.',
  },
  {
    period: 'JAN 2022 — OCT 2023',
    role: 'Lead Data Engineer',
    organization: 'Health Data Hub · Paris',
    text: 'Built data provisioning and validation tooling, designed Spark workloads on Kubernetes and contributed to health data standardization using OMOP-CDM.',
  },
  {
    period: 'JUL 2020 — DEC 2021',
    role: 'Senior Data Engineer',
    organization: 'Health Data Hub · Paris',
    text: 'Managed health database reception and preparation, with a focus on documentation, regulatory compliance, data quality and mentoring.',
  },
  {
    period: 'DEC 2016 — APR 2020',
    role: 'Data Engineer / Data Platform Developer',
    organization: 'Affini-Tech · Issy-les-Moulineaux',
    text: 'Consulting across Hadoop, Google Cloud and Spark, followed by development of Datatask: a Kubernetes-based platform for deployment and data production workflows.',
  },
  {
    period: '2013 — 2016',
    role: 'Computer & Network Engineering',
    organization: 'ESAIP · Angers, France',
    text: 'Engineering studies in computer science and networks.',
  },
]
