// The weekly posts, read from the production build in dist/. What the build should hold comes
// from the Markdown files in src/content/posts/ (the user's own content), read here on their own.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { builtPages, links, read } from "./built";

const TALLY = "https://tally.so/r/GedyJ2";
const POSTS_DIR = join(import.meta.dirname, "..", "src", "content", "posts");

interface SourcePost {
  slug: string;
  title: string;
  date: string;
  draft: boolean;
}

/** Every post file's slug and frontmatter, parsed without the site's code. */
function sourcePosts(): SourcePost[] {
  return readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((file) => {
      const front = readFileSync(join(POSTS_DIR, file), "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const field = (name: string) =>
        front.match(new RegExp(`^${name}:\\s*(.*)$`, "m"))?.[1].trim().replace(/^["']|["']$/g, "") ?? "";
      return { slug: file.replace(/\.mdx?$/, ""), title: field("title"), date: field("date"), draft: field("draft") === "true" };
    });
}

const posts = sourcePosts();
const published = posts.filter((p) => !p.draft);
const drafts = posts.filter((p) => p.draft);
const pages = builtPages();

describe("/posts", () => {
  it("is linked from the homepage", () => {
    expect(links(read("index.html"))).toContain("/posts/");
  });

  it("is built", () => {
    expect(pages).toContain("posts/index.html");
  });

  it("links to every published post, by its title", () => {
    expect(published.length).toBeGreaterThan(0);
    const html = read("posts/index.html");
    for (const post of published) {
      expect(links(html)).toContain(`/posts/${post.slug}/`);
      expect(html).toContain(post.title);
    }
  });
});

describe("drafts", () => {
  it("exist in the content, so the checks below prove something", () => {
    expect(drafts.length).toBeGreaterThan(0);
  });

  it("are not built and not listed on /posts", () => {
    const index = read("posts/index.html");
    for (const draft of drafts) {
      expect(pages.filter((p) => p.startsWith(`posts/${draft.slug}/`))).toEqual([]);
      expect(links(index)).not.toContain(`/posts/${draft.slug}/`);
      expect(index).not.toContain(draft.title);
    }
  });
});

describe.each(published)("post page: $slug", (post) => {
  it("is built", () => {
    expect(pages).toContain(`posts/${post.slug}/index.html`);
  });

  it("uses the shared layout: the nav with its Posts link, then the post as an article", () => {
    const html = read(`posts/${post.slug}/index.html`);
    const nav = html.match(/<header\b[^>]*class="nav"[\s\S]*?<\/header>/i)?.[0] ?? "";
    expect(links(nav)).toContain("/posts/");
    expect(html).toMatch(/<article\b/i);
  });

  it("ends with \"Join the waitlist\", linked to the Waitlist with ref=site", () => {
    const html = read(`posts/${post.slug}/index.html`);
    const article = html.match(/<article\b[\s\S]*?<\/article>/i)?.[0] ?? "";
    const anchors = [...article.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const last = anchors.at(-1);
    expect(last?.[1].replaceAll("&amp;", "&")).toBe(`${TALLY}?ref=site`);
    expect(last?.[2].replace(/<[^>]+>/g, "").trim()).toBe("Join the waitlist");
  });
});

describe("/posts order", () => {
  it("lists the published posts newest first", () => {
    const html = read("posts/index.html");
    const listed = links(html)
      .map((h) => h.match(/^\/posts\/([^/]+)\/$/)?.[1])
      .filter((s): s is string => !!s);
    const newestFirst = [...published].sort((a, b) => b.date.localeCompare(a.date)).map((p) => p.slug);
    expect(listed).toEqual(newestFirst);
  });
});
