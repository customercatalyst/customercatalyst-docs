# customercatalyst-docs

CustomerCatalyst's customer help site (future help.customercatalyst.io): Astro + Starlight, content in
`src/content/docs/`, theme in `src/styles/custom.css`. `openapi.yaml` is the Metrics API spec; the
Developers › Metrics API page is written from it.

```sh
npm install
npm run dev      # local preview
npm run build    # → dist/ (with the Pagefind search index)
CLOUDFLARE_ACCOUNT_ID=21649d75dfaa2b2797d371a308d5f078 npx wrangler pages deploy dist --project-name customercatalyst-help --branch main
```

Checks live in customercatalyst-dev `tests/help_site/` (content vs code, screenshots, deployed site).
