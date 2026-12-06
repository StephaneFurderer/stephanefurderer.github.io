// Tests read the production build in dist/, the way a visitor sees the site.
// Run `npm run build` first (`npm run check` does both).
import { describe, expect, it } from "vitest";
import { builtPages, links, read } from "./built";

const TALLY = "https://tally.so/r/GedyJ2";
const ALLOWED_REFS_ON_SITE = ["site"];

const pages = builtPages();

describe.each(pages)("every built page: %s", (page) => {
  const html = read(page);

  it("tags every Waitlist link with an allowed ref", () => {
    for (const href of links(html).filter((h) => h.startsWith("https://tally.so/"))) {
      const url = new URL(href);
      expect(`${url.origin}${url.pathname}`, href).toBe(TALLY);
      expect(ALLOWED_REFS_ON_SITE, href).toContain(url.searchParams.get("ref"));
    }
  });
});

describe("homepage", () => {
  const html = read("index.html");

  it("is built at the root", () => {
    expect(pages).toContain("index.html");
  });

  it("has a Waitlist button tagged ref=site", () => {
    expect(links(html)).toContain(`${TALLY}?ref=site`);
  });
});
