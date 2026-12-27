// The homepage's own design, read from the production build in dist/.
import { describe, expect, it } from "vitest";
import { TALLY, anchors, builtPages, links, read, sectionById, textOf } from "./built";

const html = read("index.html");
const header = html.match(/<header\b[\s\S]*?<\/header>/i)?.[0] ?? "";

/** The site's own stylesheets a page loads, plus its inline styles, as one text. */
function stylesOf(page: string): string {
  const source = read(page);
  const linked = [...source.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/gi)].map((m) => m[0].match(/\bhref="\/([^"]*)"/i)?.[1] ?? "");
  const inline = [...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  return [...linked.map(read), ...inline].join("\n");
}

describe("the homepage's header", () => {
  it("leads home by the brand name and holds one button, \"Send me the start date\", tagged ref=site", () => {
    const visible = anchors(header).filter((a) => !a.classes.includes("skip-link"));
    expect(visible.map((a) => a.href)).toEqual(["/", `${TALLY}?ref=site`]);
    expect(visible[1].text).toBe("Send me the start date");
  });
});

describe("the homepage's Accuracy card", () => {
  const card = html.match(/<fieldset\b[\s\S]*?<\/fieldset>/i)?.[0] ?? "";
  const tabs = [...card.matchAll(/<label\b[\s\S]*?<\/label>/gi)].map((m) => m[0]);

  it("has a tab for each of Chapters 3, 4 and 5, one group of radio buttons, Chapter 3 open first", () => {
    expect(tabs.map((tab) => textOf(tab).trim())).toEqual(["Chapter 3 Built-in context", "Chapter 4 Rules", "Chapter 5 Metric layer"]);
    for (const tab of tabs) expect(tab).toMatch(/<input\b[^>]*type="radio"[^>]*name="chapter"/);
    expect(tabs.map((tab) => /<input\b[^>]*\bchecked\b/.test(tab))).toEqual([true, false, false]);
  });

  it("says in words, for a screen reader, which answers are right and which are wrong", () => {
    for (const label of ["right", "wrong"]) expect(card).toMatch(new RegExp(`role="img"[^>]*aria-label="${label}"`));
  });
});

describe("\"The context you'll engineer\" on the homepage", () => {
  it("is text, not a picture of text: the five kinds of context, then how they are measured", () => {
    const section = sectionById(html, "context");
    const text = textOf(section);
    for (const words of [
      "Rules Standing instructions, sent with every question.",
      "Table notes What each table and column really means.",
      "Business glossary The definitions your team agreed on, written down.",
      "Expert judgment What your actuaries know that the data doesn't.",
      "Metric layer Each metric defined once, for the dashboard and the agent.",
      "Measured at every step Accuracy on questions with known answers.",
    ]) expect(text).toContain(words);
    expect(section).not.toMatch(/<img\b/i);
  });
});

describe("\"Before you join\" on the homepage", () => {
  it("lists the four limits", () => {
    expect(sectionById(html, "before").match(/<li\b/gi)).toHaveLength(4);
  });
});

describe("the homepage's look", () => {
  const KIT = /href="\/assets\//;

  it("is the homepage's alone: every other page keeps the kit's stylesheets and Nunito", () => {
    expect(html).not.toMatch(KIT);
    expect(stylesOf("index.html")).toContain("Hanken Grotesk Variable");
    expect(stylesOf("index.html")).not.toContain("Nunito");
    for (const page of builtPages().filter((p) => p !== "index.html")) {
      expect(read(page), page).toMatch(KIT);
      expect(stylesOf(page), page).toContain("Nunito");
      expect(stylesOf(page), page).not.toContain("Hanken Grotesk");
    }
  });

  it("opens no part of the site under another name: every link inside the site leads to a built page", () => {
    const inside = links(html).filter((h) => h.startsWith("/"));
    for (const href of inside) expect(builtPages(), href).toContain(`${href.slice(1)}index.html`);
  });
});
