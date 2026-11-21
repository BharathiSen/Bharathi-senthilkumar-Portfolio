import process from 'node:process';
import { handleGemini } from './_gemini-core.js';

// Vercel serverless function: POST /api/gemini
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  const { status, json } = await handleGemini(body, {
    env: process.env,
    origin: req.headers.origin,
  });
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(json);
}
