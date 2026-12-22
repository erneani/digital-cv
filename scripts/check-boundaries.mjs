import { readFileSync, readdirSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import ts from 'typescript'

const source = resolve('src')
const localDependencies = {
  components: new Set(['components', 'hooks', 'types', 'i18n', 'routing', 'styles']),
  content: new Set(['content', 'types']),
  hooks: new Set(['hooks', 'routing', 'types']),
  i18n: new Set(['i18n', 'types']),
  routing: new Set(['routing', 'types']),
  styles: new Set(['styles']),
  types: new Set(['types']),
}

const layer = (path) => relative(source, path).split(sep)[0]
const isSourceModule = (name) => /\.[cm]?tsx?$/.test(name) && !/\.(test|spec)\./.test(name)
const violations = []

for (const entry of readdirSync(source, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !isSourceModule(entry.name)) continue
  const file = resolve(entry.parentPath, entry.name)
  const allowed = localDependencies[layer(file)]
  if (!allowed) continue

  const { importedFiles } = ts.preProcessFile(readFileSync(file, 'utf8'), true, true)
  for (const { fileName } of importedFiles) {
    if (!fileName.startsWith('.')) continue
    const target = layer(resolve(dirname(file), fileName))
    if (!allowed.has(target)) violations.push(`${relative(process.cwd(), file)}: ${fileName}`)
  }
}

if (violations.length) {
  console.error(`Disallowed module dependencies:\n${violations.sort().join('\n')}`)
  process.exitCode = 1
}
