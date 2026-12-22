import CV from './components/CV'
import Header from './components/Header'
import Footer from './components/Footer'
import { getContent } from './content'
import { useTheme } from './hooks/useTheme'
import { labelsFor } from './i18n'
import type { Locale } from './types/cv'
import './App.scss'

export default function App({ locale }: { locale: Locale }) {
  const { theme, chooseTheme } = useTheme()

  return (
    <div className="cv-shell">
      <a className="cv-shell__skip" href="#cv-content">
        {labelsFor(locale).header.skip}
      </a>
      <Header theme={theme} onThemeChange={chooseTheme} locale={locale} />
      <div className="cv-shell__reading">
        <CV data={getContent(locale)} locale={locale} />
        <Footer />
      </div>
    </div>
  )
}
