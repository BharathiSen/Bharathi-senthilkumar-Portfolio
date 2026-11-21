/**
 * Server-side Gemini proxy. The API key lives only here (process.env), never
 * in the browser bundle. Used by the Vercel function in api/gemini.js and by
 * the Vite dev middleware in vite.config.js, so local and production behave
 * the same.
 *
 * Two operations only, with fixed models and hard size caps, so the endpoint
 * can't be used as a general-purpose LLM proxy.
 */

const API = 'https://generativelanguage.googleapis.com/v1beta/models';
const LIMITS = { system: 24000, user: 8000, embed: 4000, batch: 64 };

const ALLOWED_ORIGINS = [
  /^https:\/\/bharathi-senthilkumar-portfolio(-[a-z0-9-]+)?\.vercel\.app$/,
  /^http:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/,
];

const fail = (status, error) => ({ status, json: { error } });

const isAllowedOrigin = (origin) =>
  // Same-origin fetches from older browsers may omit Origin; Vercel only
  // routes our own domain here, so a missing header is allowed.
  !origin || ALLOWED_ORIGINS.some((re) => re.test(origin));

const str = (value, max) => typeof value === 'string' && value.length > 0 && value.length <= max;

export async function handleGemini(body, { env, origin }) {
  if (!isAllowedOrigin(origin)) return fail(403, 'Origin not allowed');

  const key = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY;
  if (!key) return fail(503, 'Assistant is not configured');

  // Flash-Lite first: answers are grounded in retrieved context, so speed
  // matters more than raw capability. Flash is the fallback if Lite is
  // overloaded, rate-limited or slow.
  const chatModels = [env.GEMINI_MODEL || 'gemini-flash-lite-latest', 'gemini-flash-latest'];
  const embedModel = env.GEMINI_EMBED_MODEL || 'gemini-embedding-001';
  const headers = { 'Content-Type': 'application/json', 'x-goog-api-key': key };

  try {
    if (body?.op === 'generate') {
      if (!str(body.systemPrompt, LIMITS.system) || !str(body.userContent, LIMITS.user)) {
        return fail(400, 'Prompt missing or too long');
      }
      const payload = JSON.stringify({
        systemInstruction: { parts: [{ text: body.systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: body.userContent }] }],
        generationConfig: { temperature: 0.25, maxOutputTokens: 400 },
      });
      let res = null;
      for (const model of chatModels) {
        try {
          res = await fetch(`${API}/${model}:generateContent`, {
            method: 'POST',
            headers,
            body: payload,
            signal: AbortSignal.timeout(10000),
          });
        } catch {
          res = null; // timeout or network error: try the next model
          continue;
        }
        if (res.ok || (res.status !== 429 && res.status < 500)) break;
      }
      if (!res) return fail(504, 'Model timed out');
      if (!res.ok) return fail(502, `Upstream error ${res.status}`);
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      // Skip the model's internal reasoning parts; only the answer is returned.
      const text = parts.filter((p) => !p?.thought).map((p) => p?.text || '').join(' ').trim();
      return { status: 200, json: { text } };
    }

    if (body?.op === 'embed') {
      const texts = Array.isArray(body.texts) ? body.texts : [];
      if (!texts.length || texts.length > LIMITS.batch || !texts.every((t) => str(t, LIMITS.embed))) {
        return fail(400, 'Texts missing or too long');
      }
      const res = await fetch(`${API}/${embedModel}:batchEmbedContents`, {
        method: 'POST',
        headers,
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          requests: texts.map((text) => ({
            model: `models/${embedModel}`,
            content: { parts: [{ text }] },
          })),
        }),
      });
      if (!res.ok) return fail(502, `Upstream error ${res.status}`);
      const data = await res.json();
      return { status: 200, json: { embeddings: (data?.embeddings || []).map((e) => e?.values || null) } };
    }

    return fail(400, 'Unknown operation');
  } catch {
    return fail(502, 'Upstream request failed');
  }
}
