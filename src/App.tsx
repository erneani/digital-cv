import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import CV from './components/CV'
import Header from './components/Header'
import { getContent } from './content'
import { useTheme } from './hooks/useTheme'
import { useLanguage } from './hooks/useLanguage'

export default function App() {
  const { theme, toggle } = useTheme()
  const { locale, setLocale } = useLanguage()
  const { i18n } = useTranslation()
  const data = getContent(locale)

  useEffect(() => {
    i18n.changeLanguage(locale)
    document.documentElement.setAttribute('lang', locale)
  }, [locale, i18n])

  return (
    <>
      <Header theme={theme} onThemeToggle={toggle} locale={locale} onLocaleChange={setLocale} />
      <CV data={data} />
    </>
  )
}
