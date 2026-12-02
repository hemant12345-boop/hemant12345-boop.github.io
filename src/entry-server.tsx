import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Root } from './Root'
import { SalesPage } from './sales/SalesPage'
import type { Variant } from './content/variant'

/** Build-time prerender: the page's initial HTML, so the hero (and on /wingy/ the reel) paint before any JS runs. */
export function render(variant: Variant) {
  return renderToString(<Root variant={variant} />)
}

/** The sales page at /. */
export function renderSales() {
  return renderToString(
    <StrictMode>
      <SalesPage />
    </StrictMode>,
  )
}
