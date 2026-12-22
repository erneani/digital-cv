import type { Locale } from '../types/cv'
import en from './locales/en.json'
import ptBr from './locales/pt-br.json'
import es from './locales/es.json'

const messages: Record<Locale, typeof en> = { en, 'pt-br': ptBr, es }

export const labelsFor = (locale: Locale) => messages[locale]
