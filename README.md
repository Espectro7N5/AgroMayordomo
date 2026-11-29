# AgroMayordomo en Netlify

- `/` → landing con la demo de WhatsApp (funciona sin IA).
- `/agente/` → agente recién instalado, con IA en vivo.
- `netlify/functions/claude.mjs` → conecta el agente con la API de Anthropic.

## Publicar

1. Sube esta carpeta a un repositorio de GitHub.
2. En Netlify: **Add new site → Import an existing project** y elige el repositorio. No necesita comando de build.
3. En **Site configuration → Environment variables** agrega `ANTHROPIC_API_KEY` con tu clave de https://console.anthropic.com.
4. Vuelve a publicar (**Deploys → Trigger deploy**).

Alternativa sin GitHub (Netlify CLI):

```
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

Opcional: `ANTHROPIC_MODEL` para cambiar el modelo (por defecto `claude-sonnet-5-5`).

## Notas

- Netlify Drop (arrastrar la carpeta) no publica funciones: la landing funciona, pero el agente mostrará "IA no disponible".
- Cada mensaje del agente gasta créditos de tu cuenta de Anthropic. Fija un límite de gasto en la consola.
- Las notas de voz usan el dictado del navegador (Chrome o Edge).
