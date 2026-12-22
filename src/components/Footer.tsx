import { designPath } from '../routing'
import './Footer.scss'

const githubProfile = 'https://github.com/erneani'

export default function Footer() {
  return (
    <footer className="cv-footer">
      <span className="cv-footer__credit" lang="en">
        Made with 🧠, 🤖, and ❤️ by{' '}
        <a href={githubProfile} aria-label="Ernani on GitHub">
          Ernani
        </a>
        .
      </span>
      <a className="cv-footer__reference" href={designPath} lang="en">
        Design system
      </a>
    </footer>
  )
}
