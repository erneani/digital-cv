import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { getContent } from './content'
import type { Locale } from './types/cv'

export { defaultLocale, localeRoutes, locales, productionOrigin } from './routing'

export function renderCV(locale: Locale) {
  const { name, title, about } = getContent(locale)
  return {
    title: `${name} — ${title}`,
    description: about,
    markup: renderToString(
      <StrictMode>
        <App locale={locale} />
      </StrictMode>,
    ),
  }
}
