import { Monitor, Moon, Sun } from 'lucide-react'
import type { ThemeChoice } from '../hooks/useTheme'
import { labelsFor } from '../i18n'
import type { Locale } from '../types/cv'
import './ThemeControl.scss'

interface ThemeControlProps {
  locale: Locale
  theme: ThemeChoice
  onChange: (choice: ThemeChoice) => void
}

const themes = {
  system: { icon: Monitor, next: 'light' },
  light: { icon: Sun, next: 'dark' },
  dark: { icon: Moon, next: 'system' },
} as const

export default function ThemeControl({ locale, theme, onChange }: ThemeControlProps) {
  const { header } = labelsFor(locale)
  const { icon: Icon, next } = themes[theme]
  const label = `${header.theme}: ${header[theme]}. ${header.next_theme}: ${header[next]}.`
  return (
    <button
      className="theme-control"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => onChange(next)}
    >
      <Icon className="theme-control__icon" aria-hidden="true" />
    </button>
  )
}
