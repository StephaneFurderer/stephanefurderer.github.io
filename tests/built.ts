import { existsSync, readdirSync, readFileSync } from "node:fs";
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

export function read(page: string): string {
  return readFileSync(join(DIST, page), "utf8");
}

/** Every link on a page, in order: its href (HTML entities decoded) and its visible text. */
export function anchors(html: string): { href: string; text: string }[] {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
    href: m[1].replaceAll("&amp;", "&"),
    text: m[2].replace(/<[^>]+>/g, "").trim(),
  }));
}

/** Every href on a page, with HTML entities in it decoded. */
export function links(html: string): string[] {
  return anchors(html).map((a) => a.href);
}
