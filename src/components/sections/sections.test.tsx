import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { getContent } from '../../content'
import i18n from '../../i18n'
import CV from '../CV'
import Header from '../Header'

const locales = ['en', 'pt-br', 'es'] as const

describe('public CV', () => {
  it.each(locales)('renders only the approved sections and links in %s', async (locale) => {
    await i18n.changeLanguage(locale)
    const data = getContent(locale)
    render(
      <>
        <Header theme="light" locale={locale} onThemeToggle={vi.fn()} onLocaleChange={vi.fn()} />
        <CV data={data} />
      </>,
    )

    const main = within(screen.getByRole('main'))
    expect(
      main.getAllByRole('region').map((section) => section.getAttribute('aria-labelledby')),
    ).toEqual([
      main.getByRole('heading', { level: 1 }).id,
      ...main.getAllByRole('heading', { level: 2 }).map((heading) => heading.id),
    ])
    expect(
      main.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual([i18n.t('sections.experience'), i18n.t('sections.education')])
    expect(main.getByText(data.title)).toBeInTheDocument()
    expect(main.getByRole('link', { name: data.contact.email })).toHaveAttribute(
      'href',
      `mailto:${data.contact.email}`,
    )
    expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', data.contact.github)
    expect(main.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      data.contact.linkedin,
    )
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
})
