import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './sales.css'
import { SalesPage } from './SalesPage'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <SalesPage />
  </StrictMode>
)

// Production HTML is prerendered (scripts/prerender.mjs), so hydrate it; the dev server serves an empty root.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
