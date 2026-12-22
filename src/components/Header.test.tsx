import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '../i18n'
import Header from './Header'

const defaults = { onThemeToggle: vi.fn(), locale: 'en', onLocaleChange: vi.fn() } as const

describe('Header', () => {
  it('renders three language options', () => {
    render(<Header {...defaults} theme="light" />)
    expect(screen.getByRole('combobox', { name: /language/i })).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(3)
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
