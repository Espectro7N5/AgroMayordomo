// Proxy entre la página del agente y la API de Anthropic.
// La clave vive en Netlify (variable ANTHROPIC_API_KEY) y nunca llega al navegador.
const MAX_BODY = 300_000; // caracteres

export default async (req) => {
  const key = process.env.ANTHROPIC_API_KEY;

  if (req.method === 'GET') return Response.json({ ok: Boolean(key) });
  if (req.method !== 'POST') return new Response('Método no permitido', { status: 405 });
  if (!key) return Response.json({ error: 'Falta ANTHROPIC_API_KEY' }, { status: 503 });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return Response.json({ error: 'Conversación demasiado larga' }, { status: 413 });

  let body;
  try { body = JSON.parse(raw); } catch { return Response.json({ error: 'JSON inválido' }, { status: 400 }); }
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ error: 'Faltan mensajes' }, { status: 400 });
  }

  const payload = {
    model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
    max_tokens: 1500,
    messages: body.messages,
  };
  if (Array.isArray(body.tools) && body.tools.length) payload.tools = body.tools.slice(0, 12);

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return new Response(await r.text(), {
    status: r.status,
    headers: { 'content-type': 'application/json' },
  });
};

export const config = { path: '/api/claude' };
