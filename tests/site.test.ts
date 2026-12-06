// Tests read the production build in dist/, the way a visitor sees the site.
// Run `npm run build` first (`npm run check` does both).
import { describe, expect, it } from "vitest";
import { settings } from "../src/lib/settings";
import { builtPages, links, read } from "./built";

const LINKEDIN = "https://www.linkedin.com/in/stephanefurderer/";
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

  it("has the shared footer with \"Views are my own\" and the LinkedIn link", () => {
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] ?? "";
    expect(footer).toContain("Views are my own");
    expect(links(footer)).toContain(LINKEDIN);
  });

  it("shows the brand name from the settings in the title or header", () => {
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const header = html.match(/<header\b[\s\S]*?<\/header>/i)?.[0] ?? "";
    expect(title + header).toContain(settings.brandName);
  });

  it("ships no client-side JavaScript", () => {
    expect(html).not.toMatch(/<script\b(?![^>]*type="application\/ld\+json")/i);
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

describe("the whole site", () => {
  it("leaves /analytics-agent-crash-demo/ to the demo's cheat sheets", () => {
    expect(pages.filter((p) => p.startsWith("analytics-agent-crash-demo/"))).toEqual([]);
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

  it("has at least two Waitlist links, every one tagged ref=site", () => {
    const waitlist = links(html).filter((h) => h.startsWith(TALLY));
    expect(waitlist.length).toBeGreaterThanOrEqual(2);
    for (const href of waitlist) expect(href).toBe(`${TALLY}?ref=site`);
  });

  it("has an About section with the headshot and the LinkedIn link", () => {
    const about = html.match(/<section\b[^>]*id="about"[\s\S]*?<\/section>/i)?.[0] ?? "";
    expect(about).toMatch(/<img\b[^>]*alt="Stéphane Furderer"/);
    expect(links(about)).toContain(LINKEDIN);
  });

  it("states the cohort format", () => {
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(text).toContain("Six weeks, one 45-minute live call a week, with a small group of actuaries");
  });

  it("shows the sections in the spec's order: hero, problem, method, talk, cohort, About, Waitlist", () => {
    const headings = [...html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim(),
    );
    expect(headings).toEqual([
      "Analytics agent cohort for hands-on actuaries",
      "The dashboard nobody built",
      "Accuracy measured on repeated runs",
      "Context, Accuracy and review on your data",
      "The talk at the Actuarial Technology Summit",
      "The founding cohort",
      "About Stéphane Furderer",
      "Founding cohort waitlist",
    ]);
  });
});
