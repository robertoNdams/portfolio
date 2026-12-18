export interface SystemNode {
  id: string
  /** Position and width in the SVG; every node has the same height. */
  box: { x: number; y: number; width: number }
  labelX: number
  labelLines: [string, string]
  kind: string
  title: string
  description: string
  stack: string
}

export const systemNodes: [SystemNode, ...SystemNode[]] = [
  {
    id: 'events',
    box: { x: 20, y: 48, width: 115 },
    labelX: 77,
    labelLines: ['Banking', 'events'],
    kind: 'EVENT SOURCE',
    title: 'Banking events',
    description:
      'The application produces events for financial operations such as card payments and bank transfers. These events form the input to the real-time data backbone.',
    stack: 'CARD PAYMENTS · BANK TRANSFERS',
  },
  {
    id: 'kafka',
    box: { x: 205, y: 48, width: 120 },
    labelX: 265,
    labelLines: ['Kafka /', 'Confluent'],
    kind: 'EVENT STREAM',
    title: 'Kafka & Confluent Cloud',
    description:
      'The event streaming layer transports banking events between producers and downstream consumers. Kafka is the backbone technology identified in the LCL engagement.',
    stack: 'KAFKA · CONFLUENT CLOUD',
  },
  {
    id: 'schema',
    box: { x: 395, y: 48, width: 120 },
    labelX: 455,
    labelLines: ['Schema', 'Registry'],
    kind: 'CONTRACTS',
    title: 'Schema Registry',
    description:
      'Schema Registry supports governed event contracts and consistent serialization between producers and consumers.',
    stack: 'SCHEMA REGISTRY · EVENT SCHEMAS',
  },
  {
    id: 'services',
    box: { x: 575, y: 48, width: 110 },
    labelX: 630,
    labelLines: ['Java', 'services'],
    kind: 'APPLICATION',
    title: 'Java services',
    description:
      'Java is part of the implementation stack used for the online banking data backbone and its real-time financial operations.',
    stack: 'JAVA · GITLAB',
  },
  {
    id: 'flink',
    box: { x: 205, y: 208, width: 120 },
    labelX: 265,
    labelLines: ['Flink', 'processing'],
    kind: 'STREAM PROCESSING',
    title: 'Apache Flink',
    description:
      'Flink provides stream-processing capabilities for continuously handling event data in real time.',
    stack: 'APACHE FLINK · STREAM PROCESSING',
  },
  {
    id: 'runtime',
    box: { x: 395, y: 208, width: 120 },
    labelX: 455,
    labelLines: ['Kubernetes', '+ GCP'],
    kind: 'PLATFORM',
    title: 'Kubernetes & GCP',
    description:
      'The runtime and platform technologies in the CV include Kubernetes and Google Cloud Platform, alongside GitLab delivery workflows.',
    stack: 'KUBERNETES · GCP · GITLAB',
  },
]

export const systemEdges = [
  'M135 82 H205',
  'M325 82 H395',
  'M515 82 H575',
  'M455 118 V208 H515',
  'M265 118 V208 H325',
]
