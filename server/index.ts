import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { createEnquiryHandler } from './enquiry.ts'

/**
 * Production server: `npm run build && npm start`.
 * Serves `dist/`, answers `POST /api/enquiry`, and falls back to `index.html`
 * so routes such as `/properties/shree-lakshmi-pg` work on refresh.
 */

try {
  process.loadEnvFile('.env')
} catch {
  /* no .env file — rely on the host's environment variables */
}

const PORT = Number(process.env.PORT) || 3000
const DIST = resolve('dist')

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

const handleEnquiry = createEnquiryHandler({
  user: process.env.MAIL_USER,
  pass: process.env.MAIL_PASS,
  to: process.env.MAIL_TO,
})

async function fileAt(pathname: string) {
  const target = normalize(join(DIST, decodeURIComponent(pathname)))
  if (target !== DIST && !target.startsWith(DIST + sep)) return null
  try {
    const info = await stat(target)
    return info.isFile() ? target : null
  } catch {
    return null
  }
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost')

  if (pathname === '/api/enquiry') return handleEnquiry(req, res)

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405
    return res.end()
  }

  let file: string | null = null
  try {
    file = await fileAt(pathname)
  } catch {
    /* malformed URI — fall through to index.html */
  }
  const isAsset = file !== null
  file ??= join(DIST, 'index.html')

  res.setHeader('Content-Type', TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream')
  res.setHeader(
    'Cache-Control',
    isAsset && pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  )
  if (req.method === 'HEAD') return res.end()
  createReadStream(file)
    .on('error', () => {
      res.statusCode = 404
      res.end('Not found')
    })
    .pipe(res)
})

server.listen(PORT, () => {
  console.log(`Shree Lakshmi PG running on http://localhost:${PORT}`)
})
