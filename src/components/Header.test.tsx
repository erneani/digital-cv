import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'

const defaults = { onThemeChange: vi.fn(), locale: 'en', theme: 'system' } as const

describe('Header', () => {
  it('renders a native locale selector and only the current section', () => {
    const { container } = render(<Header {...defaults} />)
    const selector = screen.getByRole('combobox', { name: 'Language' })
    expect(selector).toHaveValue('en')
    expect(
      within(selector)
        .getAllByRole('option')
        .map((option) => option.getAttribute('value')),
    ).toEqual(['en', 'pt-br', 'es'])
    expect(container.querySelector('.language-selector__icon')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    expect(screen.getByText('Profile & contact')).toBeVisible()
    expect(screen.queryByText('Experience')).not.toBeInTheDocument()
    expect(screen.queryByText('Education')).not.toBeInTheDocument()
  })

  it('announces the current and next theme and cycles in a localized control', async () => {
    const onThemeChange = vi.fn()
    const { rerender } = render(
      <Header {...defaults} locale="pt-br" onThemeChange={onThemeChange} />,
    )
    await userEvent.click(screen.getByRole('button', { name: /Tema: Sistema\. Mudar para: Claro/ }))
    expect(onThemeChange).toHaveBeenLastCalledWith('light')
    rerender(<Header {...defaults} locale="pt-br" theme="light" onThemeChange={onThemeChange} />)
    await userEvent.click(screen.getByRole('button', { name: /Tema: Claro\. Mudar para: Escuro/ }))
    expect(onThemeChange).toHaveBeenLastCalledWith('dark')
    rerender(<Header {...defaults} locale="pt-br" theme="dark" onThemeChange={onThemeChange} />)
    await userEvent.click(
      screen.getByRole('button', { name: /Tema: Escuro\. Mudar para: Sistema/ }),
    )
    expect(onThemeChange).toHaveBeenLastCalledWith('system')
  })
})
