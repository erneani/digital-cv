import { useEffect, useState } from 'react'

export const themeChoices = ['system', 'light', 'dark'] as const
export type ThemeChoice = (typeof themeChoices)[number]
const storageKey = 'cv-theme'

function applyTheme(choice: ThemeChoice) {
  if (choice === 'system') delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = choice
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeChoice>('system')

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(storageKey)
    } catch {
      // The CSS system theme works without storage.
    }
    const choice = saved === 'light' || saved === 'dark' ? saved : 'system'
    applyTheme(choice)
    setTheme(choice)
  }, [])

  function chooseTheme(choice: ThemeChoice) {
    applyTheme(choice)
    setTheme(choice)
    try {
      if (choice === 'system') localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, choice)
    } catch {
      // The choice still applies until the visitor leaves the page.
    }
  }

  return { theme, chooseTheme }
}
