import { describe, it, expect } from 'vitest'
import { getContent } from './index'

const locales = ['en', 'pt-br', 'es'] as const
const english = getContent('en')

describe('getContent', () => {
  it.each(locales)('shares the same approved facts and contact links in %s', (locale) => {
    const data = getContent(locale)
    expect(data.name).toBe(english.name)
    expect(data.contact).toEqual({
      email: 'viniciusernanicarvalho@gmail.com',
      github: 'https://github.com/erneani',
      linkedin: 'https://www.linkedin.com/in/vinicius-ernani/',
      location: locale === 'en' ? 'Natal, Brazil' : 'Natal, Brasil',
    })
    expect(data.experience.map(({ id, technologies }) => ({ id, technologies }))).toEqual(
      english.experience.map(({ id, technologies }) => ({ id, technologies })),
    )
    expect(data.experience.map(({ competencies }) => competencies.length)).toEqual([2, 3, 3])
    expect(data.education.map(({ institution, period }) => ({ institution, period }))).toEqual(
      english.education.map(({ institution, period }) => ({ institution, period })),
    )
    expect(Object.keys(data).sort()).toEqual([
      'about',
      'contact',
      'education',
      'experience',
      'name',
      'title',
    ])
  })

  it('falls back to English for an unknown locale', () => {
    // @ts-expect-error testing runtime fallback
    expect(getContent('fr')).toBe(english)
  })
})
