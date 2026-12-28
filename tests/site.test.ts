// Tests read the production build in dist/, the way a visitor sees the site.
// Run `npm run build` first (`npm run check` does both).
import { describe, expect, it } from "vitest";
import { settings } from "../src/lib/settings";
import { LINKEDIN, TALLY, anchors, builtPages, builtStylesheets, builtVideos, links, read, sectionById, sizeOf, textOf } from "./built";

const ALLOWED_REFS_ON_SITE = ["site"];

// The user's employer must appear nowhere on the site. The list lives only here.
const FORBIDDEN_WORDS = ["Redion"];
// A currency amount: a symbol or code next to a number ($99, € 1.200, 450 USD, US$50).
const CURRENCY_AMOUNT =
  /(?:[$€£¥]|\b(?:US\$|USD|EUR|GBP|CHF|CAD)\s?)\s?\d|\d[\d,.]*\s?(?:[$€£¥]|\b(?:USD|EUR|GBP|CHF|CAD)\b|dollars?\b|euros?\b)/i;

// Hosts that serve web fonts. The site serves its own (Nunito, Fira Code) so no page asks a third party.
const FONT_HOSTS = /fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.bunny\.net|cdn\.jsdelivr\.net|unpkg\.com/i;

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

  it("loads its fonts and stylesheets from the site itself, never a third-party host", () => {
    expect(html).not.toMatch(FONT_HOSTS);
    const tags = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
    for (const tag of tags.filter((t) => /\brel="(?:stylesheet|preconnect|preload|dns-prefetch)"/i.test(t))) {
      expect(tag.match(/\bhref="([^"]*)"/i)?.[1], tag).toMatch(/^\/(?!\/)/);
    }
  });

  it("never asks for a picture wider than the screen (no sizes above 100vw)", () => {
    for (const [, sizes] of html.matchAll(/<img\b[^>]*\bsizes="([^"]*)"/gi)) {
      for (const [, vw] of sizes.matchAll(/(\d+(?:\.\d+)?)vw/g)) expect(Number(vw), sizes).toBeLessThanOrEqual(100);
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

describe.each(builtStylesheets())("every built stylesheet: %s", (sheet) => {
  it("loads fonts and imports only from the site itself", () => {
    const css = read(sheet);
    expect(css).not.toMatch(FONT_HOSTS);
    for (const m of css.matchAll(/(?:url\(\s*["']?|@import\s+["'])([^"')\s]+)/gi)) {
      expect(m[1], m[0]).not.toMatch(/^(?:https?:)?\/\//i);
    }
  });
});

describe("the whole site", () => {
  it("keeps every video file at 25 MB or less", () => {
    const videos = builtVideos();
    expect(videos.length).toBeGreaterThan(0);
    for (const video of videos) expect(sizeOf(video), video).toBeLessThanOrEqual(25_000_000);
  });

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

  it("shows \"See the cheat sheets\" and \"See my LinkedIn profile\" as secondary buttons (the copy's \"Button:\")", () => {
    const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
    for (const text of ["See the cheat sheets", "See my LinkedIn profile"]) {
      const link = anchors(main).find((a) => a.text === text);
      expect(link?.classes, text).toEqual(expect.arrayContaining(["btn", "btn--secondary"]));
    }
  });

  it("keeps \"Send me the start date\" the only primary button", () => {
    const primaries = anchors(html).filter((a) => a.classes.includes("btn--primary"));
    expect(primaries.length).toBeGreaterThan(0);
    for (const button of primaries) expect(button.text).toBe("Send me the start date");
  });

  it("states the cohort format", () => {
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(text).toContain("Six weeks, one 45-minute live call a week. Between calls, you build one agent on a synthetic dataset");
  });

  it("shows no hero picture and no chart: its only pictures are the nao logo and the headshot, and the context slide is real text", () => {
    const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
    const alts = [...main.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0].match(/\balt="([^"]*)"/i)?.[1]);
    expect(alts).toEqual(["nao", "Stéphane Furderer"]);
    const context = textOf(sectionById(html, "context"));
    for (const words of ["Rules", "Table notes", "Business glossary", "Expert judgment", "Metric layer", "Measured at every step"]) {
      expect(context).toContain(words);
    }
    expect(main).not.toMatch(/class="[^"]*\bchart\b/);
  });

  it("gives the reason under \"Why I built this cohort\": the CAS claim, then the context you engineer, highlighted", () => {
    const text = textOf(sectionById(html, "intro"));
    expect(text).toContain("This year, a quiz from the Casualty Actuarial Society (CAS) on its AI Primer shows that analytics is a top use case for actuaries.");
    expect(sectionById(html, "intro")).toMatch(/class="why__reason"[^>]*>\s*What makes the answers right is the context you engineer/);
  });

  it("tells the talk in the past tense, under \"Start today\"", () => {
    const text = textOf(sectionById(html, "talk"));
    expect(text).toContain("Start today");
    expect(text).toContain("I put together a presentation for the Actuarial Technology Summit, with examples to get you started. Watch the 45 minutes");
  });

  it("offers the talk recording as a secondary button, or says it is coming with no link while the setting is empty", () => {
    const talk = html.match(/<section\b[^>]*id="talk"[\s\S]*?<\/section>/i)?.[0] ?? "";
    const text = talk.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const watch = anchors(talk).find((a) => a.text === "Watch the talk");
    const cheatSheets = anchors(talk).find((a) => a.text === "See the cheat sheets");
    expect(cheatSheets?.classes).toEqual(expect.arrayContaining(["btn", "btn--secondary"]));
    if (settings.talkRecordingUrl) {
      expect(watch?.href).toBe(settings.talkRecordingUrl);
      expect(watch?.classes).toEqual(expect.arrayContaining(["btn", "btn--secondary"]));
      expect(text).not.toContain("Recording coming soon.");
    } else {
      expect(text).toContain("Recording coming soon.");
      expect(watch).toBeUndefined();
      expect(anchors(talk).map((a) => a.text)).toEqual(["See the cheat sheets"]);
    }
  });

  describe("Claire Gouze's clip in the nao section", () => {
    const accuracy = sectionById(html, "nao");
    const video = accuracy.match(/<video\b[^>]*>[\s\S]*?<\/video>/i)?.[0] ?? "";
    const videoTag = video.match(/<video\b[^>]*>/i)?.[0] ?? "";

    it("plays in a native video element with controls and a poster, never on its own", () => {
      expect(videoTag).toMatch(/\bcontrols\b/i);
      expect(videoTag).toMatch(/\bposter="\/[^"]+\.jpg"/i);
      expect(videoTag).not.toMatch(/\bautoplay\b/i);
      expect(video).toMatch(/<source\b[^>]*src="\/[^"]+\.mp4"[^>]*type="video\/mp4"/i);
    });

    it("quotes her approved words, attributed to her as CEO of nao, and links to the nao website", () => {
      const text = textOf(accuracy);
      expect(text).toContain("\"I would recommend having a deterministic way of testing, because eventually we want the numbers to be right.\"");
      expect(text).toMatch(/Claire Gouze\s+CEO of nao/);
      expect(links(accuracy)).toContain("https://getnao.io/");
    });

    it("links to the transcript, and to the full interview once its URL is set (until then \"coming soon\", no YouTube link)", () => {
      const transcript = anchors(accuracy).find((a) => a.href === "/interviews/claire-gouze/");
      expect(transcript).toBeDefined();
      const youtube = links(accuracy).filter((h) => /youtube\.com|youtu\.be/i.test(h));
      if (settings.claireInterviewYoutubeUrl === "") {
        expect(accuracy).toContain("Full video interview: coming soon.");
        expect(youtube).toEqual([]);
      } else {
        const link = anchors(accuracy).find((a) => a.text === "Watch the full 16-minute interview");
        expect(link?.href).toBe(settings.claireInterviewYoutubeUrl);
        expect(accuracy).not.toContain("coming soon");
      }
    });

    it("has English captions that say her exact words from the interview transcript", () => {
      const track = video.match(/<track\b[^>]*>/i)?.[0] ?? "";
      expect(track).toMatch(/\bkind="captions"/i);
      expect(track).toMatch(/\bsrclang="en"/i);
      const src = track.match(/\bsrc="\/([^"]+\.vtt)"/i)?.[1] ?? "";
      const vtt = read(src);
      expect(vtt.startsWith("WEBVTT")).toBe(true);
      const cues = vtt
        .split(/\r?\n/)
        .filter((line) => line.trim() && line !== "WEBVTT" && !line.includes("-->"))
        .join(" ");
      // Lines 148 to 151 of teach-copywriting/sources/claire-gouze-interview.txt, word for word.
      expect(cues).toBe(
        "So yeah, I guess like the more flexible the framework is, the better it is for the data teams. " +
          "But for me, I would recommend like having a deterministic way of testing " +
          "because eventually we want the numbers to be right.",
      );
    });
  });

  describe("the Accuracy card", () => {
    const card = html.match(/<fieldset\b[\s\S]*?<\/fieldset>/i)?.[0] ?? "";
    const tabs = [...card.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)].map((m) => ({
      text: textOf(m[1]).trim(),
      radio: m[1].match(/<input\b[^>]*type="radio"[^>]*>/i)?.[0] ?? "",
    }));

    it("has one tab per Chapter, as radio buttons in one group, with Chapter 3 open first", () => {
      expect(tabs.map((t) => t.text)).toEqual(["Chapter 3 Built-in context", "Chapter 4 Rules", "Chapter 5 Metric layer"]);
      expect(new Set(tabs.map((t) => t.radio.match(/\bname="([^"]+)"/i)?.[1])).size).toBe(1);
      expect(tabs.map((t) => /\bchecked\b/i.test(t.radio))).toEqual([true, false, false]);
    });

    it("shows only the open tab's Chapter: the stylesheet hides the parts of the other two", () => {
      const css = builtStylesheets().map(read).join("\n");
      const hiding = [...css.matchAll(/([^{}]+)\{display:none\}/g)].map((rule) => rule[1]).join(",");
      for (const [open, others] of [["r0", ["s1", "s2"]], ["r1", ["s0", "s2"]], ["r2", ["s0", "s1"]]] as const) {
        const own = open.replace("r", "s");
        expect(hiding).toMatch(new RegExp(`:has\\(\\.${open}:checked\\) :is\\(\\.${others[0]}, ?\\.${others[1]}\\):not\\(\\.${own}\\)`));
      }
    });

    it("says in words, not only by the dots, which answers are right and which are wrong", () => {
      const dots = [...card.matchAll(/<span\b[^>]*class="dot\b[^>]*>/gi)];
      expect(dots.length).toBeGreaterThan(0);
      for (const dot of dots) {
        expect(dot[0]).toMatch(/\brole="img"/);
        expect(dot[0]).toMatch(/\baria-label="(?:right|wrong)"/);
      }
    });
  });

  it("has only the site name and the Waitlist button in its header, and no way to the articles", () => {
    const header = html.match(/<header\b[\s\S]*?<\/header>/i)?.[0] ?? "";
    expect(anchors(header).map((a) => a.text)).toEqual([settings.brandName, "Send me the start date"]);
    expect(links(html).filter((h) => h.includes("/posts"))).toEqual([]);
    expect(textOf(html)).not.toMatch(/\bArticles\b/);
  });

  it("keeps its new font and styles to itself: no other page loads them, and Home loads none of the old ones", () => {
    const cssOf = (page: string) =>
      [...read(page).matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/gi)]
        .map((m) => read((m[0].match(/\bhref="\/([^"]+)"/i)?.[1] ?? "").replace(/\?.*$/, "")))
        .join("\n") + read(page);
    expect(cssOf("index.html")).toContain("Hanken Grotesk Variable");
    expect(cssOf("index.html")).not.toContain("Nunito");
    for (const page of pages.filter((p) => p !== "index.html")) {
      expect(cssOf(page), page).toContain("Nunito Variable");
      expect(cssOf(page), page).not.toContain("Hanken Grotesk");
    }
  });

  it("shows the sections in the approved copy's order (docs/design/homepage-copy.md)", () => {
    const headings = [...html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim(),
    );
    expect(headings).toEqual([
      "Maybe don't do your analytics from the chat window.",
      "Why I built this cohort",
      "The context you'll engineer",
      "The open-source tool we'll use: nao",
      "Start today",
      "Stop trying another analytics tool. Build one you can measure.",
      "Before you join",
      "About Stéphane Furderer",
      "Founding cohort waitlist",
    ]);
  });
});

describe("Claire Gouze interview page", () => {
  const PAGE = "interviews/claire-gouze/index.html";

  it("is built at /interviews/claire-gouze/, so the every-page rules above check it too", () => {
    expect(pages).toContain(PAGE);
  });

  it("carries Claire Gouze's sentence on testing, with its one filler word dropped", () => {
    expect(textOf(read(PAGE))).toContain("I would recommend having a deterministic way of testing");
  });

  it("names each speaker", () => {
    const text = textOf(read(PAGE));
    expect(text).toContain("Claire Gouze");
    expect(text).toContain("Stéphane Furderer");
  });

  it("spells the names right, not as the automatic transcription heard them", () => {
    const text = textOf(read(PAGE));
    for (const misheard of ["Stefan Schroederer", "Stephen", "CloudCut", "Lefari", "Nao"]) {
      expect(text).not.toMatch(new RegExp(`\\b${misheard}\\b`));
    }
    expect(text).toContain("Here's Stéphane Furderer with an amazing guest today");
    expect(text).toContain("I'm the co-founder of nao");
    expect(text).toContain("Claude Code came out");
    expect(text).toContain("Thank you, Stéphane.");
  });

  it("says how the transcript was edited", () => {
    const text = textOf(read(PAGE));
    expect(text).toContain(
      "Transcribed automatically. Names are corrected and one filler word is dropped; everything else is as spoken.",
    );
    expect(text).not.toContain("left as spoken");
  });

  it("is not listed on /posts", () => {
    const list = read("posts/index.html");
    expect(links(list).filter((h) => h.includes("/interviews/"))).toEqual([]);
    expect(list).not.toContain("Claire Gouze");
  });

  it("links to the full video once its URL is set, and until then says \"coming soon\" with no YouTube link", () => {
    const html = read(PAGE);
    const youtube = links(html).filter((h) => /youtube\.com|youtu\.be/i.test(h));
    if (settings.claireInterviewYoutubeUrl === "") {
      expect(html).toContain("Full video interview: coming soon.");
      expect(youtube).toEqual([]);
    } else {
      const link = anchors(html).find((a) => a.text === "Watch the full 16-minute interview");
      expect(settings.claireInterviewYoutubeUrl).toMatch(/^https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//);
      expect(link?.href).toBe(settings.claireInterviewYoutubeUrl);
      expect(html).not.toContain("coming soon");
    }
  });

  it("embeds only the full interview, in YouTube's privacy-enhanced player, once its URL is set (no embed or object)", () => {
    const html = read(PAGE);
    expect(html).not.toMatch(/<(?:embed|object)\b/i);
    const frames = [...html.matchAll(/<iframe\b[^>]*>/gi)].map((m) => m[0]);
    if (settings.claireInterviewYoutubeUrl === "") {
      expect(frames).toEqual([]);
    } else {
      expect(frames).toHaveLength(1);
      expect(frames[0]).toMatch(/\bsrc="https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+"/);
      expect(frames[0]).toMatch(/\btitle="[^"]+"/);
      expect(frames[0]).toMatch(/\bloading="lazy"/);
    }
  });
});
