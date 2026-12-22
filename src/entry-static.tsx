import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Site from './Site'
import { getContent } from './content'
import { isDesignPath, localeForPath } from './routing'

export { defaultLocale, designPath, localeRoutes, locales, productionOrigin } from './routing'

export function renderPage(pathname: string) {
  const { name, title, about } = getContent(localeForPath(pathname))
  const design = isDesignPath(pathname)
  return {
    title: `${name} — ${design ? 'Design system' : title}`,
    description: design ? 'Live design tokens and guidance for the digital CV.' : about,
    markup: renderToString(
      <StrictMode>
        <Site pathname={pathname} />
      </StrictMode>,
    ),
  }
}
