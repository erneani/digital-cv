import CV from './components/CV'
import Header from './components/Header'
import { getContent } from './content'
import { useTheme } from './hooks/useTheme'
import type { Locale } from './types/cv'

export default function App({ locale }: { locale: Locale }) {
  const { theme, toggle } = useTheme()

  return (
    <>
      <Header theme={theme} onThemeToggle={toggle} locale={locale} />
      <CV data={getContent(locale)} locale={locale} />
    </>
  )
}
