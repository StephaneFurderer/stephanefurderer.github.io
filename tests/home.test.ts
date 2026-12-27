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

  // What a tab shows: the parts marked with its class (s0, s1 or s2). What carries no mark shows on every tab.
  it.each([
    ["Chapter 3", "s0", "50%", ["right", "right", "wrong", "wrong"], "A question counts only"],
    ["Chapter 4", "s1", "50%", ["right", "right", "wrong", "wrong"], "Still 50%."],
    ["Chapter 5", "s2", "100%", ["right", "right", "right", "right"], "A perfect score"],
  ])("shows %s's Accuracy, which of the 4 questions are right, and its caption", (_, mark, number, answers, caption) => {
    const shown = (tag: string) => {
      const classes = tag.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) ?? [];
      return classes.includes(mark) || !classes.some((c) => /^s\d$/.test(c));
    };
    const texts = (pattern: RegExp) => [...card.matchAll(pattern)].filter((m) => shown(m[1])).map((m) => m[2]);
    const numbers = card.match(/<p class="meter__number"[\s\S]*?<\/p>/)?.[0] ?? "";
    expect([...numbers.matchAll(/(<span[^>]*>)([^<]*)/g)].filter((m) => shown(m[1])).map((m) => m[2])).toEqual([number]);
    expect(texts(/(<span[^>]*\brole="img"[^>]*\baria-label="([^"]*)"[^>]*>)/g)).toEqual(answers);
    const captions = texts(/(<p class="meter__caption[^>]*>)([^<]*)/g);
    expect(captions).toHaveLength(1);
    expect(captions[0]).toContain(caption);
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

  it("links inside the site only to pages that are built", () => {
    const inside = links(html).filter((h) => h.startsWith("/"));
    for (const href of inside) expect(builtPages(), href).toContain(`${href.slice(1)}index.html`);
  });
});
