import { labelsFor } from '../i18n'
import { localeRoutes, locales } from '../routing'
import type { Locale } from '../types/cv'
import './Header.scss'

interface HeaderProps {
  theme: 'light' | 'dark'
  onThemeToggle: () => void
  locale: Locale
}

export default function Header({ theme, onThemeToggle, locale }: HeaderProps) {
  const { header } = labelsFor(locale)
  const isDark = theme === 'dark'

  return (
    <header className="cv-header">
      <nav className="cv-header__languages" aria-label={header.language}>
        {locales.map((language) => {
          const route = localeRoutes[language]
          return (
            <a
              key={language}
              href={route.path}
              lang={route.language}
              hrefLang={route.language}
              aria-current={language === locale ? 'true' : undefined}
            >
              {route.label}
            </a>
          )
        })}
      </nav>
      <button
        onClick={onThemeToggle}
        aria-pressed={isDark}
        aria-label={isDark ? header.switch_light : header.switch_dark}
        className="cv-header__control"
      >
        {isDark ? header.theme_dark : header.theme_light}
      </button>
    </header>
  )
}
