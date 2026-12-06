// Tests read the production build in dist/, the way a visitor sees the site.
// Run `npm run build` first (`npm run check` does both).
import { describe, expect, it } from "vitest";
import { builtPages, links, read } from "./built";

const TALLY = "https://tally.so/r/GedyJ2";
const ALLOWED_REFS_ON_SITE = ["site"];

// The user's employer must appear nowhere on the site. The list lives only here.
const FORBIDDEN_WORDS = ["Redion"];
// A currency amount: a symbol or code next to a number ($99, € 1.200, 450 USD, US$50).
const CURRENCY_AMOUNT =
  /(?:[$€£¥]|\b(?:US\$|USD|EUR|GBP|CHF|CAD)\s?)\s?\d|\d[\d,.]*\s?(?:[$€£¥]|\b(?:USD|EUR|GBP|CHF|CAD)\b|dollars?\b|euros?\b)/i;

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

  it("shows no price", () => {
    expect(html.match(CURRENCY_AMOUNT)?.[0]).toBeUndefined();
  });

  it("names none of the forbidden words", () => {
    for (const word of FORBIDDEN_WORDS) {
      expect(html, word).not.toMatch(new RegExp(`\\b${word}\\b`, "i"));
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
