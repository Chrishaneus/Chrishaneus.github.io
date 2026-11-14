# Conventions

How this repo is put together, for anyone (human or agent) changing it. `README.md` has the commands;
this file has the rules.

## Layout

```
webapp/              SvelteKit 3 (Svelte 5 runes, Tailwind 4, adapter-static): the whole site
docker-compose.yml   builds webapp/ and serves it with nginx on :8000
```

## A static site

- Every page is prerendered (`export const prerender = true` in `src/routes/+layout.ts`) into
  `webapp/build/`. There is no server code, no api, no auth and no forms that post anywhere.
- All content lives in `src/lib/content.ts` (`profile`, `projects`), typed by `src/lib/types.ts`. Pages
  import it directly; project pages load theirs in `projects/[slug]/+page.ts`, whose `entries` lists every
  slug so each one is prerendered.
- Nothing about the request is known at build time: no cookies, no query string. Read those in the
  browser after hydration (`onMount`), as the tag filter on `/projects` and the theme toggle do, and make
  sure the page still works without JavaScript.
- The theme choice is kept in localStorage; an inline script in `app.html` applies it before paint.

## webapp

- Imports: `#lib/...` with the file extension (`#lib/content.ts`, `#lib/components/x.svelte`), `$app/...`
  for SvelteKit.
- Internal links go through `resolve()` from `$app/paths` (eslint enforces it), so the site also works
  under a `BASE_PATH`. External links get an eslint-disable comment, as in `profile-links.svelte`.
- Styling is Tailwind utilities plus the few shared classes in `src/routes/layout.css` (`button`, `card`,
  `tag`...). Dark mode follows the system or the header toggle; give anything new a `dark:` variant.
- Tests: unit tests next to the code (`*.spec.ts`), component tests in the browser (`*.svelte.spec.ts`),
  e2e in `e2e/` against the built site.

## Naming

Write identifiers out in full (`message`, not `msg`; `project_slug`, not `ps`).
