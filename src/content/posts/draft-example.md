---
title: Draft example, never published
date: 2026-12-07
description: An example draft. It shows in npm run dev and is never built in production; the tests check that.
draft: true
---

A post with `draft: true` in its frontmatter shows in `npm run dev` and is never built in production.
Keep this file: `tests/posts.test.ts` uses it to prove that drafts stay out of the build.

It also shows how a code block looks in a post:

```sql
select accident_year, sum(incurred) / sum(earned_premium) as loss_ratio
from claims_by_year
group by accident_year
order by accident_year;
```
