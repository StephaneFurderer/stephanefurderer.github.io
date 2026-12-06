# Personal site

The user's personal site at https://stephanefurderer.github.io/: a homepage that leads to the
**Waitlist**, built with Astro and TypeScript as a static site with no client-side JavaScript.
Use the terms in `GLOSSARY.md`; prose says "the user".

## Setup and commands

- `npm ci`: install (Node 22).
- `npm run dev`: local server.
- `npm run check`: production build, then the tests. Run it before every commit you push.
  `npm test` alone reads the last build in `dist/`, so rebuild first.

## Where things live

- `src/lib/settings.ts`: the one settings object (brand name, author name, Waitlist URL, LinkedIn URL,
  site URL). The brand name is a placeholder: renaming the site is a one-line change there.
- `src/lib/waitlist.ts`: `waitlistUrl(source)`, the only way to link to the Waitlist. Site pages use
  `waitlistUrl("site")`.
- `src/layouts/Base.astro`: the shared layout every page uses, with the header and the footer.
- `tests/`: Vitest tests that read the built HTML in `dist/` the way a visitor would. Test only
  there, never components or internal functions.
- `.claude/skills/design-taste-frontend/`: the taste skill. Follow it when designing or building pages;
  where it conflicts with the spec (content, sections, no price, no JavaScript by default), the spec wins.

## Deploy

`.github/workflows/site.yml` builds and tests on every push and pull request. On `main` only, and only
after the tests pass, it deploys `dist/` to GitHub Pages. Publishing is a commit to `main`. The Pages
source in the repo settings must be "GitHub Actions". The demo's cheat sheets are a separate project
site at `/analytics-agent-crash-demo/`: never build a page under that path.

## Rules and what enforces them

| Rule | Enforced by |
|---|---|
| Every link to the Tally form goes through `waitlistUrl` and carries `ref=site` | `tests/site.test.ts` |
| No price (currency amount) on any page | `tests/site.test.ts` |
| The user's employer is named nowhere on the site (the forbidden list lives only in the test) | `tests/site.test.ts` |
| Every page has the footer with "Views are my own" and the LinkedIn link | `tests/site.test.ts` |
| The brand name from the settings is in every page's title or header | `tests/site.test.ts` |
| No client-side JavaScript | `tests/site.test.ts` |
| Nothing is built under `/analytics-agent-crash-demo/` | `tests/site.test.ts` |
| A failing test blocks the deploy | `.github/workflows/site.yml` (`deploy` needs `test`) |
