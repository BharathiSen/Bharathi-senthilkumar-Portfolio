import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleGemini } from './api/_gemini-core.js'

// Serves /api/gemini during `npm run dev`, using the same handler as the
// Vercel function, so the API key stays server-side locally too.
const geminiDevApi = (env) => ({
  name: 'gemini-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/gemini', (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405
        return res.end()
      }
      let raw = ''
      req.on('data', (chunk) => { raw += chunk })
      req.on('end', async () => {
        let body
        try { body = JSON.parse(raw || '{}') } catch { body = {} }
        const { status, json } = await handleGemini(body, { env, origin: req.headers.origin })
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(json))
      })
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // '' loads every variable, not only VITE_ ones - but only into this
  // Node process. Nothing here is passed to the client bundle.
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') }
  return {
    plugins: [react(), geminiDevApi(env)],
  }
})
