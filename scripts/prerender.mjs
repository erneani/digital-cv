import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'

const out = 'dist'
const template = await readFile(join(out, 'index.html'), 'utf8')
const rootMarker = '<div id="root"></div>'
const metaMarker = '<!-- CV_METADATA -->'
if (!template.includes(rootMarker) || !template.includes(metaMarker)) {
  throw new Error('Static render markers are missing from the Vite template')
}

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => entities[character])
const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, watch: null, hmr: false },
})

try {
  const { renderPage, designPath, locales, defaultLocale, localeRoutes, productionOrigin } =
    await server.ssrLoadModule('/src/entry-static.tsx')
  const urlFor = (locale) => new URL(localeRoutes[locale].path, productionOrigin).href
  const alternateLinks = [
    ...locales.map((locale) => ({ language: localeRoutes[locale].language, url: urlFor(locale) })),
    { language: 'x-default', url: urlFor(defaultLocale) },
  ]
    .map(({ language, url }) => `<link rel="alternate" hreflang="${language}" href="${url}" />`)
    .join('\n')

  async function writeRoute(path, locale) {
    const { title, description, markup } = renderPage(path)
    const isDesign = path === designPath
    const canonical = isDesign ? new URL(designPath, productionOrigin).href : urlFor(locale)
    const tags = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<link rel="canonical" href="${canonical}" />`,
      isDesign ? '' : alternateLinks,
      '<meta property="og:type" content="website" />',
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:url" content="${canonical}" />`,
    ].join('\n')
    const html = template
      .replace('<html lang="en">', `<html lang="${localeRoutes[locale].language}">`)
      .replace(/<title>[^<]*<\/title>/, '')
      .replace(metaMarker, () => tags)
      .replace(rootMarker, () => `<div id="root" data-static-path="${path}">${markup}</div>`)
    const file = join(out, path, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }

  await writeRoute('/', defaultLocale)
  await writeRoute(designPath, defaultLocale)
  await Promise.all(locales.map((locale) => writeRoute(localeRoutes[locale].path, locale)))
  const urls = locales.map((locale) => `  <url><loc>${urlFor(locale)}</loc></url>`).join('\n')
  await writeFile(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  await writeFile(
    join(out, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${productionOrigin}/sitemap.xml\n`,
  )
} finally {
  await server.close()
}
