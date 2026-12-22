import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'

beforeEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('useTheme', () => {
  it('lets CSS follow the system by default', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('system')
    expect(document.documentElement.dataset.theme).toBeUndefined()
  })

  it('restores and resets an explicit choice', () => {
    localStorage.setItem('cv-theme', 'dark')
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    act(() => result.current.chooseTheme('light'))
    expect(localStorage.getItem('cv-theme')).toBe('light')
    act(() => result.current.chooseTheme('system'))
    expect(localStorage.getItem('cv-theme')).toBeNull()
    expect(document.documentElement.dataset.theme).toBeUndefined()
  })

  it('continues to apply choices when storage is denied', () => {
    const fail = () => {
      throw new DOMException('Storage denied', 'SecurityError')
    }
    const read = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(fail)
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(fail)
    try {
      const { result } = renderHook(() => useTheme())
      expect(result.current.theme).toBe('system')
      act(() => result.current.chooseTheme('dark'))
      expect(document.documentElement.dataset.theme).toBe('dark')
    } finally {
      read.mockRestore()
      write.mockRestore()
    }
  })
})
