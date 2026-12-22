import type { Locale } from '../types/cv.ts'

export const productionOrigin = 'https://cv.ernani.wiki'
export const designPath = '/dsgn/'
export const isDesignPath = (pathname: string) =>
  pathname === designPath || `${pathname}/` === designPath
export const localeRoutes = {
  en: { path: '/en/', language: 'en', label: 'English' },
  'pt-br': { path: '/pt-br/', language: 'pt-BR', label: 'Português (Brasil)' },
  es: { path: '/es/', language: 'es', label: 'Español' },
} as const satisfies Record<Locale, { path: string; language: string; label: string }>

export const locales = Object.keys(localeRoutes) as Locale[]
export const defaultLocale: Locale = 'en'

export function localeForPath(pathname: string): Locale {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`
  return locales.find((locale) => localeRoutes[locale].path === normalized) ?? defaultLocale
}
