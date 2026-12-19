import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

declare global {
  interface Window {
    __kiwiReady?: boolean
  }
}

// Tells the safety net in index.html that the app is running.
window.__kiwiReady = true
try {
  sessionStorage.removeItem('kiwi-reloaded')
} catch {
  /* private mode: ignore */
}

// A lazily loaded page (e.g. /collection) failed to download, usually because a new version was
// deployed while this tab was open. Reload once to pick up the new files.
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (sessionStorage.getItem('kiwi-chunk-reloaded')) return
    sessionStorage.setItem('kiwi-chunk-reloaded', '1')
  } catch {
    return
  }
  event.preventDefault()
  window.location.reload()
})

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// The homepage ships pre-rendered (see scripts/prerender.mjs): hydrate it. Other routes render on the client.
// If some other address was served the homepage HTML, start fresh instead of hydrating the wrong page.
if (root.hasChildNodes() && window.location.pathname === '/') hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}
