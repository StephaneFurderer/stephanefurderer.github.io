import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

export const DIST = join(import.meta.dirname, "..", "dist");

/** Every built HTML page, as a path relative to dist/. */
export function builtPages(): string[] {
  if (!existsSync(DIST)) throw new Error("No dist/: run `npm run build` first.");
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : [],
    );
  return walk(DIST).map((p) => relative(DIST, p));
}

export function read(page: string): string {
  return readFileSync(join(DIST, page), "utf8");
}
