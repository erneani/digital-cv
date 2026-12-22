import { themeChoices, type ThemeChoice } from '../hooks/useTheme'
import { labelsFor } from '../i18n'
import type { Locale } from '../types/cv'
import './ThemeControl.scss'

interface ThemeControlProps {
  locale: Locale
  theme: ThemeChoice
  onChange: (choice: ThemeChoice) => void
}

export default function ThemeControl({ locale, theme, onChange }: ThemeControlProps) {
  const { header } = labelsFor(locale)
  return (
    <label className="theme-control">
      {header.theme}
      <select
        className="theme-control__select"
        value={theme}
        onChange={(event) => onChange(event.currentTarget.value as ThemeChoice)}
      >
        {themeChoices.map((choice) => (
          <option key={choice} value={choice}>
            {header[choice]}
          </option>
        ))}
      </select>
    </label>
  )
}
