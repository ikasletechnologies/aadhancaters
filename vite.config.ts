import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const validPublicRoutes = new Set([
  '/',
  '/about',
  '/services',
  '/menu',
  '/gallery',
  '/contact',
  '/faq',
  '/terms',
  '/privacy-policy',
])

function technicalRoutingPlugin(): Plugin {
  const handler = (req: any, res: any, next: any) => {
    const rawUrl = req.url || '/'
    const [pathname, queryString] = rawUrl.split('?')
    const query = queryString ? `?${queryString}` : ''

    // 1. Security Headers
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')

    // 2. Trailing Slash Normalization (301 redirect for paths > 1)
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const cleanPath = pathname.replace(/\/+$/, '')
      res.writeHead(301, { Location: cleanPath + query })
      res.end()
      return
    }

    // 3. Uppercase to Lowercase Normalization (301 redirect)
    const lowerPathname = pathname.toLowerCase()
    if (pathname !== lowerPathname && !pathname.startsWith('/@') && !pathname.startsWith('/src')) {
      res.writeHead(301, { Location: lowerPathname + query })
      res.end()
      return
    }

    // 4. Legacy URL 301 Redirect
    if (lowerPathname === '/privacy') {
      res.writeHead(301, { Location: '/privacy-policy' + query })
      res.end()
      return
    }

    // 5. API 404 handler returning JSON
    if (lowerPathname.startsWith('/api/')) {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Endpoint Not Found', statusCode: 404, path: lowerPathname }))
      return
    }

    // 6. Direct Error Status Routes (403, 500, 503)
    if (lowerPathname === '/403') {
      const file403 = path.resolve(process.cwd(), 'public/403.html')
      if (fs.existsSync(file403)) {
        res.writeHead(403, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(file403))
        return
      }
    }

    if (lowerPathname === '/500') {
      const file500 = path.resolve(process.cwd(), 'public/500.html')
      if (fs.existsSync(file500)) {
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(file500))
        return
      }
    }

    if (lowerPathname === '/503') {
      const file503 = path.resolve(process.cwd(), 'public/503.html')
      if (fs.existsSync(file503)) {
        res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(file503))
        return
      }
    }

    // 7. 404 Route or Nonexistent Page
    if (lowerPathname === '/404') {
      const file404 = path.resolve(process.cwd(), 'public/404.html')
      if (fs.existsSync(file404)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(file404))
        return
      }
    }

    // 8. Asset caching headers
    if (lowerPathname.startsWith('/assets/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    } else if (
      lowerPathname.endsWith('.html') ||
      lowerPathname.endsWith('.xml') ||
      lowerPathname.endsWith('.txt') ||
      lowerPathname.endsWith('.webmanifest')
    ) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate')
    }

    // 9. Unknown route check (non-internal, non-dev, non-static)
    const isInternal =
      lowerPathname.startsWith('/@') ||
      lowerPathname.startsWith('/src') ||
      lowerPathname.startsWith('/node_modules') ||
      lowerPathname.startsWith('/assets') ||
      lowerPathname === '/favicon.ico' ||
      lowerPathname === '/favicon.svg' ||
      lowerPathname === '/apple-touch-icon.png' ||
      lowerPathname === '/icon-192.png' ||
      lowerPathname === '/icon-512.png' ||
      lowerPathname === '/robots.txt' ||
      lowerPathname === '/sitemap.xml' ||
      lowerPathname === '/site.webmanifest' ||
      lowerPathname === '/humans.txt' ||
      lowerPathname === '/llms.txt' ||
      lowerPathname.startsWith('/.well-known/') ||
      lowerPathname.includes('.')

    if (!isInternal && !validPublicRoutes.has(lowerPathname)) {
      const file404 = path.resolve(process.cwd(), 'public/404.html')
      if (fs.existsSync(file404)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.readFileSync(file404))
        return
      }
    }

    next()
  }

  return {
    name: 'technical-routing-plugin',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    technicalRoutingPlugin(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3041,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
})
