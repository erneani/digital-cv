import { useActiveSection } from '../hooks/useActiveSection'
import type { ThemeChoice } from '../hooks/useTheme'
import { labelsFor } from '../i18n'
import type { Locale } from '../types/cv'
import LanguageSelector from './LanguageSelector'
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

  return (
    <header className="cv-header">
      <div className="cv-header__preferences">
        <LanguageSelector locale={locale} />
        <ThemeControl locale={locale} theme={theme} onChange={onThemeChange} />
      </div>
      <p className="cv-header__current" data-section={active}>
        <span className="cv-header__assistive">{header.current_section}: </span>
        {sections[active]}
      </p>
    </header>
  )
}
