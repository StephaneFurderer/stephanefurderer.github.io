# Personal site

The user's personal site at https://stephanefurderer.github.io/: a homepage that leads to the
**Waitlist** and weekly posts at `/posts/` (built, but linked from no page until a post is published), built with Astro and TypeScript as a static site with no client-side JavaScript.
Use the terms in `GLOSSARY.md`; prose says "the user".

## Setup and commands

- `npm ci`: install (Node 22).
- `npm run dev`: local server.
- `npm run check`: type check (`astro check`), production build, then the tests. Run it before every commit you push.
  `npm test` alone reads the last build in `dist/`, so rebuild first.

## Where things live

- `src/lib/settings.ts`: the one settings object (brand name, author name, Waitlist URL, LinkedIn URL,
  site URL, cheat-sheet URL, the Summit talk's recording URL, the Claire Gouze interview's YouTube URL; `astro.config.mjs` reads its `site` from there). The brand name is a placeholder: renaming the site is a one-line change there.
- `src/lib/waitlist.ts`: `waitlistUrl(source)`, the only way to link to the Waitlist. The Waitlist is a Tally
  form; each link carries a `ref` source tag (`site`, `linkedin` or `cheatsheet`) so signups can be counted by
  channel. Site pages use `waitlistUrl("site")`.
- `src/content/posts/`: the weekly posts, one Markdown file each (see below). `src/content.config.ts` holds their
  frontmatter schema; `src/pages/posts/` builds the list and one page per post; `src/styles/reading.css` styles them.
- `public/assets/`: the taste skill's kit, copied unchanged from `.claude/skills/design-taste-frontend/assets/`.
  Never edit or add files there: the site's own pictures go in `src/assets/`.
- `src/layouts/Base.astro`: the shared layout every page uses, with the header and the footer.
- Colours: the tokens in `Base.astro`'s `:root` (the user's deck colours, `--p-teal` among them). Pages,
  components and `reading.css` use only those tokens, never a raw hex value.
- `src/pages/interviews/claire-gouze.astro`: the Claire Gouze interview transcript (not a post), its words in
  `src/data/claire-gouze-interview.ts`. Until `claireInterviewYoutubeUrl` is set it says "Full video interview: coming soon."
- `public/media/`: the site's own videos (H.264/AAC MP4 with faststart), each with its poster `.jpg` and WebVTT
  captions `.vtt`. Only cut clips go here, never raw recordings. The homepage plays them in a native `<video>` with
  `controls`, a poster and a captions track, no `autoplay`.
- `src/components/`: `WaitlistClose.astro` (the "Founding cohort waitlist" block that ends the homepage and every
  post), `PostDate.astro` (a post's date) and `FullInterviewLink.astro` (the YouTube link to the full Claire Gouze
  interview, or "coming soon", on the homepage and the transcript page).
- `tests/`: Vitest tests that read the built HTML in `dist/` the way a visitor would. Test only
  there, never components or internal functions.
- `.claude/skills/design-taste-frontend/`: the taste skill. Follow it when designing or building pages;
  where it conflicts with the spec (content, sections, no price, no JavaScript by default), the spec wins.

## Add a weekly post

1. Create `src/content/posts/<slug>.md`. The file name is the URL: `/posts/<slug>/`. Use lowercase words and hyphens.
2. Start it with this frontmatter (all four fields):

   ```markdown
   ---
   title: What context engineering means for actuaries
   date: 2026-12-15
   description: One or two sentences for the /posts list and the share card.
   draft: true
   ---
   ```

3. Write the post in Markdown below it, in the terms of `GLOSSARY.md`. Do not add a Waitlist link: every post page
   ends with one (`ref=site`). Code blocks get Fira Code and the deck's colours; the browser downloads the font only on posts with code.
4. Check it with `npm run dev` (drafts show there), then set `draft: false`, run `npm run check` and commit.
   `/posts/` lists published posts newest first by `date`. A post with `draft: true` is never built in production.
5. When the placeholder `src/content/posts/first-post-coming.md` is no longer needed, delete it. Keep
   `src/content/posts/draft-example.md`: the tests use it to prove that drafts stay out of the build.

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
| Fonts are self-hosted (`@fontsource-variable/nunito`, `@fontsource-variable/fira-code`): no page or stylesheet loads a third-party font host | `tests/site.test.ts` |
| No client-side JavaScript | `tests/site.test.ts` |
| Nothing is built under `/analytics-agent-crash-demo/` | `tests/site.test.ts` |
| `/posts/` lists every published post newest first, no draft is built, each post ends with "Send me the start date" (`ref=site`) | `tests/posts.test.ts` |
| The interview page is not on `/posts/`, and links to YouTube and embeds it (privacy-enhanced youtube-nocookie player, nothing else embedded) only once the setting is filled in | `tests/site.test.ts` |
| Every video file in the build is 25 MB or less; Claire Gouze's clip (the nao section) has controls, a poster and captions with her exact words, no autoplay | `tests/site.test.ts` |
| The talk ("Start today") is in the past tense and links "Watch the talk" as a secondary button only once `talkRecordingUrl` is set (until then "Recording coming soon.") | `tests/site.test.ts` |
| `public/assets/` holds only the taste skill's kit files, byte for byte | `tests/kit.test.ts` |
| A failing test blocks the deploy | `.github/workflows/site.yml` (`deploy` needs `test`) |
