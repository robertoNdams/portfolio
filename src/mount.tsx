import { type ReactNode, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

export function mount(page: ReactNode) {
  const root = document.getElementById('root')
  if (!root) throw new Error('Missing #root element')
  createRoot(root).render(<StrictMode>{page}</StrictMode>)
}
