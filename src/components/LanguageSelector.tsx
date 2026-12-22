import { Languages } from 'lucide-react'
import { labelsFor } from '../i18n'
import { localeRoutes, locales } from '../routing'
import type { Locale } from '../types/cv'
import './LanguageSelector.scss'

export default function LanguageSelector({ locale }: { locale: Locale }) {
  const { language } = labelsFor(locale).header

  function navigate(next: string) {
    const route = locales.find((candidate) => candidate === next)
    if (!route || route === locale) return
    window.location.assign(`${localeRoutes[route].path}${window.location.hash}`)
  }

  return (
    <div className="language-selector">
      <label className="language-selector__field">
        <Languages aria-hidden="true" className="language-selector__icon" />
        <select
          className="language-selector__select"
          aria-label={language}
          value={locale}
          onChange={(event) => navigate(event.currentTarget.value)}
        >
          {locales.map((option) => (
            <option key={option} value={option} lang={localeRoutes[option].language}>
              {localeRoutes[option].label}
            </option>
          ))}
        </select>
      </label>
      <noscript>
        <nav className="language-selector__fallback" aria-label={language}>
          {locales.map((option) => (
            <a
              key={option}
              href={localeRoutes[option].path}
              hrefLang={localeRoutes[option].language}
              lang={localeRoutes[option].language}
            >
              {localeRoutes[option].label}
            </a>
          ))}
        </nav>
      </noscript>
    </div>
  )
}
