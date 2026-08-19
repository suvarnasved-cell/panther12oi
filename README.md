# Panther AI

A neon-themed AI chat assistant. The frontend in `public/index.html` talks to a Netlify Function
(`netlify/functions/chat.mts`) that proxies chat messages to OpenAI through Netlify's AI Gateway, so no API key
management is required.

## Local development

```bash
npm install
netlify dev
```

