# Hosting notes (SPA)

This is a Vite React SPA with client-side routing (History API).

For production:
- Configure the host to serve `index.html` for all non-file routes (rewrite / fallback).
- Examples:
  - Netlify: `/* /index.html 200` in `_redirects` or `netlify.toml`
  - Vercel: `rewrites` to `/index.html`
  - nginx: `try_files $uri /index.html;`
  - Apache: `FallbackResource /index.html`

No server-side API is included. Forms hand off via WhatsApp or copy-to-clipboard only.
