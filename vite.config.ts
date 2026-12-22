import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { designPath, localeRoutes } from './src/routing/index.ts'

const directoryPaths = [designPath, ...Object.values(localeRoutes).map(({ path }) => path)]

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'preview-directory-redirect',
      configurePreviewServer(server) {
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost')
          const canonical = directoryPaths.find((path) => path === `${url.pathname}/`)
          if (!canonical) return next()
          response.writeHead(308, { Location: `${canonical}${url.search}` }).end()
        })
      },
    },
  ],
})
