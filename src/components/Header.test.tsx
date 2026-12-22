import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'

const defaults = { onThemeChange: vi.fn(), locale: 'en', theme: 'system' } as const

describe('Header', () => {
  it('renders a real link to every language and marks the current language', () => {
    render(<Header {...defaults} />)
    const languageNav = within(screen.getByRole('navigation', { name: 'Language' }))
    expect(languageNav.getByRole('link', { name: 'English' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(languageNav.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/en/',
      '/pt-br/',
      '/es/',
    ])
  })

  it('can select an explicit theme in a localized control', async () => {
    const onThemeChange = vi.fn()
    render(<Header {...defaults} locale="pt-br" onThemeChange={onThemeChange} />)
    const control = screen.getByRole('combobox', { name: 'Tema' })
    expect(control).toHaveValue('system')
    expect(screen.getByRole('option', { name: 'Sistema' })).toBeInTheDocument()
    await userEvent.selectOptions(control, 'dark')
    expect(onThemeChange).toHaveBeenCalledWith('dark')
  })
})
