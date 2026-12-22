import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/main.scss'
import Site from './Site'
import { localeForPath, localeRoutes } from './routing'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

const pathname = window.location.pathname
const locale = localeForPath(pathname)
document.documentElement.lang = localeRoutes[locale].language
const app = (
  <StrictMode>
    <Site pathname={pathname} />
  </StrictMode>
)

const staticPath = pathname.endsWith('/') ? pathname : `${pathname}/`
if (root.dataset.staticPath === staticPath && root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
