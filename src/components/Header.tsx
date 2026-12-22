import { useActiveSection } from '../hooks/useActiveSection'
import type { ThemeChoice } from '../hooks/useTheme'
import { labelsFor } from '../i18n'
import { localeRoutes, locales } from '../routing'
import { sectionIds } from '../routing/sections'
import type { Locale } from '../types/cv'
import ThemeControl from './ThemeControl'
import './Header.scss'

interface HeaderProps {
  theme: ThemeChoice
  onThemeChange: (choice: ThemeChoice) => void
  locale: Locale
}

export default function Header({ theme, onThemeChange, locale }: HeaderProps) {
  const { header, sections } = labelsFor(locale)
  const active = useActiveSection()
  const index = (
    <ul className="cv-header__index">
      {sectionIds.map((id) => (
        <li key={id}>
          <a
            className="cv-header__section-link"
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
          >
            {sections[id]}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="cv-header">
      <div className="cv-header__preferences">
        <nav className="cv-header__languages" aria-label={header.language}>
          {locales.map((language) => {
            const route = localeRoutes[language]
            return (
              <a
                className="cv-header__language-link"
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
        <ThemeControl locale={locale} theme={theme} onChange={onThemeChange} />
      </div>
      <nav className="cv-header__desktop-index" aria-label={header.index}>
        <span className="cv-header__index-label" aria-hidden="true">
          {header.index}
        </span>
        {index}
      </nav>
      <details className="cv-header__mobile-index">
        <summary className="cv-header__control">
          {header.index} · {sections[active]}
        </summary>
        <nav aria-label={header.index}>{index}</nav>
      </details>
    </header>
  )
}
