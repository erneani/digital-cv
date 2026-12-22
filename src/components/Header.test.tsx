import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'

const defaults = { onThemeToggle: vi.fn(), locale: 'en' } as const

describe('Header', () => {
  it('renders a real link to every language and marks the current language', () => {
    render(<Header {...defaults} theme="light" />)
    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/en/',
      '/pt-br/',
      '/es/',
    ])
  })

  it('reflects the theme and calls the toggle', async () => {
    const onThemeToggle = vi.fn()
    render(<Header {...defaults} theme="dark" onThemeToggle={onThemeToggle} />)
    const toggle = screen.getByRole('button', { name: /light mode/i })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toggle)
    expect(onThemeToggle).toHaveBeenCalledOnce()
  })
})
