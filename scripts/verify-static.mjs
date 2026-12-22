import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

const origin = 'https://cv.ernani.wiki'
const locales = [
  {
    path: '/en/',
    lang: 'en',
    position: 'Frontend Specialist',
    headings: ['Experience', 'Education'],
  },
  {
    path: '/pt-br/',
    lang: 'pt-BR',
    position: 'Especialista em Frontend',
    headings: ['Experiência', 'Educação'],
  },
  {
    path: '/es/',
    lang: 'es',
    position: 'Especialista en frontend',
    headings: ['Experiencia', 'Educación'],
  },
]
const toUrl = (path) => new URL(path, origin).href
const alternates = [
  ...locales.map(({ lang, path }) => [lang, toUrl(path)]),
  ['x-default', toUrl('/en/')],
]

for (const page of [{ ...locales[0], path: '/' }, ...locales]) {
  const { document } = new JSDOM(await readFile(join('dist', page.path, 'index.html'), 'utf8'))
    .window
  const main = document.querySelector('#root main')
  assert.ok(main, `${page.path}: CV is absent from the initial HTML`)
  assert.equal(document.documentElement.lang, page.lang)
  assert.equal(main.querySelector('h1')?.textContent, 'Vinícius Ernani')
  assert.deepEqual(
    [...main.querySelectorAll('h2')].map((node) => node.textContent),
    page.headings,
  )
  assert.ok(main.textContent.includes(page.position))
  assert.ok(document.title.includes(page.position))
  assert.ok(document.querySelector('meta[name="description"]')?.content)
  assert.equal(document.querySelector('meta[property="og:title"]')?.content, document.title)
  assert.equal(document.querySelector('meta[http-equiv="refresh"]'), null)
  const canonical = toUrl(page.path === '/' ? '/en/' : page.path)
  assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute('href'), canonical)
  assert.deepEqual(
    [...document.querySelectorAll('link[rel="alternate"]')].map((node) => [
      node.hreflang,
      node.getAttribute('href'),
    ]),
    alternates,
  )
  for (const asset of document.querySelectorAll('[src^="/assets/"], [href^="/assets/"]')) {
    await access(join('dist', asset.getAttribute('src') ?? asset.getAttribute('href')))
  }
}

const sitemap = new JSDOM(await readFile('dist/sitemap.xml', 'utf8'), { contentType: 'text/xml' })
  .window.document
assert.deepEqual(
  [...sitemap.querySelectorAll('loc')].map((node) => node.textContent),
  locales.map(({ path }) => toUrl(path)),
)
const reference = new JSDOM(await readFile(join('dist', 'dsgn', 'index.html'), 'utf8')).window
  .document
assert.equal(reference.querySelector('main h1')?.textContent, 'Design system')
assert.deepEqual(
  [...reference.querySelectorAll('main h2')].map((node) => node.textContent),
  [
    'Color',
    'Typography',
    'Spacing and layout',
    'Borders and elevation',
    'Focus and interaction',
    'Motion',
  ],
)
assert.equal(
  reference.querySelector('link[rel="canonical"]')?.getAttribute('href'),
  toUrl('/dsgn/'),
)
console.log('Verified initial HTML, locale metadata, sitemap, CV assets, and the design reference.')
