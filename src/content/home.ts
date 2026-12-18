import type { Card } from './types'

export const marqueeTopics = [
  'DATA ENGINEERING',
  'DISTRIBUTED SYSTEMS',
  'STREAM PROCESSING',
  'CLOUD ARCHITECTURE',
  'DEVELOPER TOOLS',
  'TECHNICAL LEADERSHIP',
]

export const activities: Card[] = [
  {
    label: 'BUILD',
    title: 'Data platforms & pipelines',
    text: 'Data foundations, transformation workflows and quality frameworks — from lakehouse architectures to production-ready data products.',
  },
  {
    label: 'STREAM',
    title: 'Real-time & distributed systems',
    text: 'Event-driven systems and streaming data backbones with Kafka, Flink, Spark and cloud-native infrastructure.',
  },
  {
    label: 'ENABLE',
    title: 'Developer platforms & tooling',
    text: 'Tools and platform capabilities that make engineering workflows easier to understand, automate, deploy and improve.',
  },
  {
    label: 'LEAD',
    title: 'Technical direction & teams',
    text: 'Engineering standards, architecture, mentoring and a culture of documentation and shared ownership.',
  },
]

export const currentFocus: Omit<Card, 'label'>[] = [
  {
    title: 'Data platforms',
    text: 'Designing dependable foundations for ingestion, transformation, data quality and analytics.',
  },
  {
    title: 'Streaming systems',
    text: 'Event-driven architectures and real-time processing with Kafka, Flink and cloud-native infrastructure.',
  },
  {
    title: 'Engineering enablement',
    text: 'Developer tooling, technical direction and practices that help teams build and operate with confidence.',
  },
]
