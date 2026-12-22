import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/main.scss'
import App from './App'
import { localeForPath, localeRoutes } from './routing'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

const locale = localeForPath(window.location.pathname)
document.documentElement.lang = localeRoutes[locale].language
const app = (
  <StrictMode>
    <App locale={locale} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
