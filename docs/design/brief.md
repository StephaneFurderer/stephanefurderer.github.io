# Design brief: homepage

The input the taste skill (`design-taste-frontend`) needs to build the homepage. Decided with the user in the
design session (#6). The approved words are in `homepage-copy.md`: build them unchanged.

## What it is

- **Kind:** service.
- **What is sold:** the Founding cohort "Analytics Agent for Actuarial Teams": 6 weeks, one 45-minute live call a
  week, a small group working on a synthetic dataset and questions from their own use case. The price is not shown yet.
- **Who buys it:** hands-on actuaries and analytics leads at insurers. They already know the problem: every new
  question means a new dashboard.
- **Not for:** people not willing to open a terminal, VS Code and Claude Code.
- **What they do today instead:** a mix of Excel exports, Power BI and tickets to IT for a new dashboard.
- **Main action:** "Send me the start date", the same words in the nav, the hero and the close. It opens the Tally form
  through the Waitlist link builder (`ref=site`).
- **The objection to answer:** "How can I trust a non-deterministic tool on sensitive work?" Answer: measure it.
  Accuracy counts a question as correct only when the agent gets it right on every repeated run.

## Look

- **Colours: the user's own,** from the course deck in `analytics-agent-nao-demo-teach`. Pass them to the skill
  with `start.mjs brand`, never a dealt palette.
  - Ground: light. Background ink `#f4f4f1`, text slate `#23282e`, muted `#a7adb4`, rules `#3a4048`.
  - The site's muted grey is `#62676e`, not the deck's `#a7adb4`: on the light `#f4f4f1` ground `#a7adb4` fails
    text contrast (about 2:1, under WCAG AA's 4.5:1). The deck uses it on its dark slides, where it reads. The taste
    skill's `start.mjs brand` command darkened it to `#62676e` (about 5.2:1) and the site keeps that value.
  - Action colour: amber `#ddaa57` (Waitlist buttons, with slate text).
  - Accent: teal `#6acdc1` for small details. Coral `#db7662` only for warnings.
  - One dark band: the talk section uses the deck's slate `#23282e` ground with ink text, so it looks like the
    video.
- **Type:** Nunito for everything (700 and 800 for headings), Fira Code for code and commands, as in the deck.
- **Radius:** soft.
- **No** stock photography, shader effects, WebGL or heavy scenes. Static, no JavaScript by default.

## Voice

```
Voice: technical-dry (copy-registers.md 2); About only: the founder's letter (3)
Pairs: exact, not cold; sure, not loud
Person: "you" for the reader, "I" for the teacher (one person, never "we")
Sentences: mostly 8 to 18 words; one longer one a section, where it explains
Humour: none
House words: the glossary's terms (Analytics agent, Context layer, Accuracy, Rules, Business glossary,
  Expert judgment, Metric layer, Working set, Held-out set, Chapter), the same word every time
Never: virtue words about ourselves, a pun on the name, invented figures, hype
```

The page leads with the idea and the reader, not the teacher: the teacher appears in About. The feel the user likes,
never copied: AI Hero (a serious teacher, step by step) and Building a Second Brain (an idea that clicks fast).

## Real material

| Asset | Where | Use |
|---|---|---|
| The Analytics agent explaining a loss-ratio drift | `src/assets/source/agent-drift-answer.png` (2292×1262, a frame from the talk) | Hero picture. Crop to the results table and the two answer paragraphs; crop out the left sidebar (it shows a test account), the cursor, the feedback bar and the chat box. |
| Fresh screenshots (later) | a nao session from `analytics-agent-crash-demo` (`uv run demo chat`, needs an LLM key) | Replace or add pictures later, captured clean (no test account, no cursor). The frame above is good enough to ship. |
| The user's headshot | `src/assets/source/headshot.jpg` (400×400) | About. Small: show it at 200 px or less. |
| The talk video | after Dec 15, 2026 | Replaces the talk section's link with the video. |
| Cheat sheets | `https://stephanefurderer.github.io/analytics-agent-crash-demo/` | The talk section's link. |
| LinkedIn | from the site settings | About and footer. |

## Facts and their sources

- Accuracy on the Working set: 50% at Chapter 3, 50% at Chapter 4, 100% at Chapter 5; 4 questions, each run 3 times
  (`analytics-agent-crash-demo/benchmark-results/accuracy_matrix.md`). The Held-out set is not run yet: update the
  copy when it is.
- The demo's insurer, Compass Assistance, is fictional, with synthetic data.
- The talk: Actuarial Technology Summit, December 15, 2026, 45 minutes, pre-recorded.

## Limits shown on the page

One "before you join" block holds all four (one admission, said once): not a SQL or actuarial basics course; not a
vendor comparison (nao is open source); the demo uses a fictional insurer, the cohort works on a synthetic dataset and you bring questions from your own use case, not your data; you need to be
willing to open a terminal, VS Code and Claude Code.
