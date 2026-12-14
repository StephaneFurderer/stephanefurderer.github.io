import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

export const DIST = join(import.meta.dirname, "..", "dist");

/** The Waitlist's Tally form and the user's LinkedIn profile, as a visitor must find them (independent of the settings). */
export const TALLY = "https://tally.so/r/GedyJ2";
export const LINKEDIN = "https://www.linkedin.com/in/stephanefurderer/";

/** Every built file with this extension, as a path relative to dist/. */
function builtFiles(extension: string): string[] {
  if (!existsSync(DIST)) throw new Error("No dist/: run `npm run build` first.");
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(extension) ? [join(dir, e.name)] : [],
    );
  return walk(DIST).map((p) => relative(DIST, p));
}

/** Every built HTML page. */
export function builtPages(): string[] {
  return builtFiles(".html");
}

/** Every built stylesheet, the kit's and the bundled ones. */
export function builtStylesheets(): string[] {
  return builtFiles(".css");
}

/** Every built video file (MP4, WebM, MOV), as a path relative to dist/. */
export function builtVideos(): string[] {
  return [".mp4", ".webm", ".mov"].flatMap((extension) => builtFiles(extension));
}

/** A built file's size in bytes. */
export function sizeOf(file: string): number {
  return statSync(join(DIST, file)).size;
}

export function read(page: string): string {
  return readFileSync(join(DIST, page), "utf8");
}

/** Every link on a page, in order: its href (HTML entities decoded), its classes and its visible text. */
export function anchors(html: string): { href: string; classes: string[]; text: string }[] {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)]
    .filter((m) => /\bhref="/i.test(m[1]))
    .map((m) => ({
      href: (m[1].match(/\bhref="([^"]*)"/i)?.[1] ?? "").replaceAll("&amp;", "&"),
      classes: (m[1].match(/\bclass="([^"]*)"/i)?.[1] ?? "").split(/\s+/).filter(Boolean),
      text: m[2].replace(/<[^>]+>/g, "").trim(),
    }));
}

/** Every href on a page, with HTML entities in it decoded. */
export function links(html: string): string[] {
  return anchors(html).map((a) => a.href);
}

/** A page's text as a visitor reads it: tags dropped, whitespace collapsed, quote and ampersand entities decoded. */
export function textOf(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");
}

/** The HTML of the page's `<section id="…">`, or "" when there is none. */
export function sectionById(html: string, id: string): string {
  return html.match(new RegExp(`<section\\b[^>]*id="${id}"[\\s\\S]*?</section>`, "i"))?.[0] ?? "";
}
