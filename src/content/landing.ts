interface Signal {
  label: string
  titleLines: string[]
  text: string
}

export const signals: Signal[] = [
  {
    label: 'AVAILABILITY',
    titleLines: ['Open to', 'good conversations.'],
    text: 'Always happy to connect around data architecture, platform engineering, technical leadership and meaningful engineering challenges.',
  },
  {
    label: 'CURRENT CURIOSITY',
    titleLines: ['Streaming. APIs.', 'Adaptive execution.'],
    text: 'Currently exploring DynamicAPI, self-evolving query execution, real-time systems, open source and tools that improve the developer experience.',
  },
  {
    label: 'MY VIEW OF DATA',
    titleLines: ['Data is a', 'living system.'],
    text: 'Not just pipelines or dashboards. It is a product and a shared responsibility: designed with clear contracts, trusted through quality, made observable, and built to evolve with the people who use it.',
  },
]
