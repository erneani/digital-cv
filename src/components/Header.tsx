import { useTranslation } from 'react-i18next'
import type { Locale } from '../types/cv'
import './Header.scss'

interface HeaderProps {
  theme: 'light' | 'dark'
  onThemeToggle: () => void
  locale: Locale
  onLocaleChange: (locale: Locale) => void
}

const LOCALES: Locale[] = ['en', 'pt-br', 'es']
const LOCALE_LABEL_KEYS: Record<Locale, string> = {
  en: 'header.lang_en',
  'pt-br': 'header.lang_pt',
  es: 'header.lang_es',
}

export default function Header({ theme, onThemeToggle, locale, onLocaleChange }: HeaderProps) {
  const { t } = useTranslation()
  const isDark = theme === 'dark'

  return (
    <header className="cv-header">
      <select
        value={locale}
        onChange={(e) => onLocaleChange(e.target.value as Locale)}
        aria-label="Select language"
        className="cv-header__control"
      >
        {LOCALES.map((l) => (
          <option key={l} value={l}>
            {t(LOCALE_LABEL_KEYS[l])}
          </option>
        ))}
      </select>

      <button
        onClick={onThemeToggle}
        aria-pressed={isDark}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="cv-header__control"
      >
        {isDark ? t('header.theme_dark') : t('header.theme_light')}
      </button>
    </header>
  )
}
