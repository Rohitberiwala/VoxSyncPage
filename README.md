# GLCalls Website

Static landing site and legal/discovery pages for **[GLCalls](https://glcalls.com/)** — real-time bidirectional AI voice translation over live PSTN phone calls across 33+ languages.

## Structure
- `index.html` — Primary landing page, interactive app preview, benchmarks, FAQ, and JSON-LD structured data.
- `privacy.html` (`/privacy`) & `terms.html` (`/terms`) — Legal pages served with Vercel `cleanUrls: true`.
- `logs.html` — Internal diagnostics viewer (`noindex, nofollow`).
- `robots.txt`, `sitemap.xml`, `llms.txt`, `.well-known/security.txt` — Search, AI crawler, and security discovery files.
- `package.json`, `tailwind.config.cjs`, `src/tailwind.css` — Tailwind CSS v3 build compiling `assets/tailwind.min.css`.

## Build CSS
```bash
npm run build
```
