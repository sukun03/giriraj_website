import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function siteMetadata(siteOrigin: string | undefined) {
  return {
    name: 'site-metadata',
    apply: 'build' as const,
    transformIndexHtml(html: string) {
      if (!siteOrigin) return html

      const metadata = [
        `<link rel="canonical" href="${siteOrigin}/" />`,
        `<meta property="og:url" content="${siteOrigin}/" />`,
        `<meta property="og:image" content="${siteOrigin}/images/pgimghero.webp" />`,
        '<meta property="og:image:alt" content="Giriraj PG Stay accommodation" />',
        `<meta name="twitter:image" content="${siteOrigin}/images/pgimghero.webp" />`,
      ].join('\n    ')

      return html.replace('</head>', `    ${metadata}\n  </head>`)
    },
    closeBundle() {
      if (!siteOrigin) return

      const outputDirectory = resolve(process.cwd(), 'dist')
      writeFileSync(
        resolve(outputDirectory, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteOrigin}/</loc>\n  </url>\n</urlset>\n`,
      )
      writeFileSync(
        resolve(outputDirectory, 'robots.txt'),
        `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd(), 'VITE_SITE_URL')
  let siteOrigin: string | undefined

  if (VITE_SITE_URL?.trim()) {
    const siteUrl = new URL(VITE_SITE_URL.trim())

    if (
      !['http:', 'https:'].includes(siteUrl.protocol) ||
      siteUrl.pathname !== '/' ||
      siteUrl.search ||
      siteUrl.hash
    ) {
      throw new Error('VITE_SITE_URL must be the website origin, such as https://example.com.')
    }

    siteOrigin = siteUrl.origin
  }

  return {
    server: {
      host: '0.0.0.0',
      port: 5173,
      allowedHosts: ['.ngrok-free.dev'],
    },
    plugins: [
      react(),
      tailwindcss(),
      siteMetadata(siteOrigin),
    ],
  }
})