import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { tokenGroups } from './design-tokens'
import ThemeControl from './ThemeControl'
import './DesignReference.scss'

type Token = (typeof tokenGroups)[number]['tokens'][number]
const tokenCatalog: readonly Token[] = tokenGroups.flatMap(({ tokens }) => [...tokens] as Token[])
const colorQuery = '(prefers-color-scheme: dark)'
const motionQuery = '(prefers-reduced-motion: reduce)'

export default function DesignReference() {
  const { theme, chooseTheme } = useTheme()
  const reference = useRef<HTMLElement>(null)
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const colorMode = window.matchMedia(colorQuery)
    const reducedMotion = window.matchMedia(motionQuery)

    function readTokens() {
      const styles = getComputedStyle(document.documentElement)
      const colors = new Map(
        Array.from(
          reference.current?.querySelectorAll<HTMLElement>('[data-color-token]') ?? [],
          (swatch) => [swatch.dataset.colorToken, getComputedStyle(swatch).backgroundColor],
        ),
      )
      setValues(
        Object.fromEntries(
          tokenCatalog.map(([name]) => [
            name,
            colors.get(name) ?? styles.getPropertyValue(name).trim(),
          ]),
        ),
      )
    }

    readTokens()
    colorMode.addEventListener('change', readTokens)
    reducedMotion.addEventListener('change', readTokens)
    return () => {
      colorMode.removeEventListener('change', readTokens)
      reducedMotion.removeEventListener('change', readTokens)
    }
  }, [theme])

  return (
    <main className="design-reference" ref={reference}>
      <header className="design-reference__header">
        <a href="/">Back to the CV</a>
        <ThemeControl locale="en" theme={theme} onChange={chooseTheme} />
      </header>
      <h1 className="design-reference__title" id="design-top" tabIndex={-1}>
        Design system
      </h1>
      <p className="design-reference__intro">
        The red notebook’s production design tokens and guidance. Change the theme to see the values
        the site uses.
      </p>
      {tokenGroups.map(({ title, description, tokens }) => (
        <section className="design-reference__group" key={title}>
          <h2 className="design-reference__group-title">{title}</h2>
          <p>{description}</p>
          {title === 'Typography' && (
            <p className="design-reference__type-sample" aria-hidden="true">
              Vinícius Ernani
            </p>
          )}
          {title === 'Focus and interaction' && <a href="#design-top">Try the focus outline</a>}
          {title === 'Motion' && <a href="#design-top">Try an anchor jump</a>}
          <dl className="design-reference__tokens">
            {tokens.map(([name, usage, swatch]: Token) => (
              <div className="design-reference__token" key={name}>
                <dt>
                  <code>{name}</code>
                </dt>
                <dd>
                  {swatch && (
                    <span
                      aria-hidden="true"
                      className={`design-reference__swatch design-reference__swatch--${swatch}`}
                      data-color-token={name}
                    />
                  )}
                  <code>{values[name] || '—'}</code>
                  <span className="design-reference__usage">{usage}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </main>
  )
}
