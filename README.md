# Portfolio

My personal portfolio: a static SvelteKit site showing my profile and the projects in my GitHub
repositories and the organizations I've built things in. There is no backend; every page is prerendered
to HTML at build time.

## Run it

```bash
docker compose up -d --build --wait
```

Then open http://localhost:8000 (nginx serving the built site).

## Change the content

Everything on the site lives in `webapp/src/lib/content.ts`: the profile and one entry per project. Edit
it and rebuild. A project's `slug` is its URL (`/projects/<slug>`), so don't change it once published.

## Develop

```bash
cd webapp && npm ci
npm run dev                                       # http://localhost:5173
npm run lint && npm run check && npm test         # lint, types, unit and component tests
npx playwright test                               # e2e: builds the site and serves it with vite preview
npm run build                                     # the static site, into webapp/build/
```

Set `BASE_PATH` when building to serve the site from a subfolder (e.g. `BASE_PATH=/portfolio` for a
GitHub Pages project site). `AGENTS.md` describes the conventions.
