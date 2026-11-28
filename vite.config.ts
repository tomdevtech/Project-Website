import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * Content Security Policy for the production build.
 * GitHub Pages cannot send custom HTTP headers, so the policy is delivered as a
 * <meta> tag. Directives that only work as a header (frame-ancestors, report-uri)
 * are intentionally left out.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    ],
  }
}

/**
 * GitHub Pages only knows static files. Without these copies, a direct visit to
 * /imprint or /dataSec returns a 404 – the legal pages must be reachable directly.
 * 404.html catches any other deep link and lets the router take over.
 */
const SPA_ROUTES = ['imprint', 'dataSec']

function spaRoutes(): Plugin {
  let dist = ''
  return {
    name: 'spa-routes',
    apply: 'build',
    configResolved(config) {
      dist = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = resolve(dist, 'index.html')
      for (const route of SPA_ROUTES) {
        mkdirSync(resolve(dist, route), { recursive: true })
        copyFileSync(index, resolve(dist, route, 'index.html'))
      }
      copyFileSync(index, resolve(dist, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), securityMeta(), spaRoutes()],
  // Absolute base: assets must also resolve from /imprint/ and /dataSec/.
  base: '/',
  build: {
    sourcemap: false,
  },
})
