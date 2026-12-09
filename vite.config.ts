import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { createEnquiryHandler, type MailConfig } from './server/enquiry.ts'

/** Serves `POST /api/enquiry` from `vite` and `vite preview`, mirroring `server/index.ts`. */
function enquiryApi(mail: MailConfig): Plugin {
  const handler = createEnquiryHandler(mail)
  return {
    name: 'shree-lakshmi-enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', (req, res) => void handler(req, res))
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/enquiry', (req, res) => void handler(req, res))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Empty prefix loads non-VITE_ variables too; they stay server-side.
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), enquiryApi({ user: env.MAIL_USER, pass: env.MAIL_PASS, to: env.MAIL_TO })],
  }
})
