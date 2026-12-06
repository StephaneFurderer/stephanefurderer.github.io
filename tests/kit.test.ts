// The taste skill's kit, vendored in public/assets/, must stay the skill's own files, unchanged.
// The site's own files (icons, images) live elsewhere in public/.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "..");
const VENDORED = join(ROOT, "public", "assets");
const SKILL_KIT = join(ROOT, ".claude", "skills", "design-taste-frontend", "assets");

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile())
    .map((e) => relative(dir, join(e.parentPath, e.name)));
}

describe.each(files(VENDORED))("public/assets/%s", (file) => {
  it("is the taste skill's copy, byte for byte", () => {
    const skillCopy = (() => {
      try {
        return readFileSync(join(SKILL_KIT, file));
      } catch {
        return undefined;
      }
    })();
    expect(skillCopy, `${file} is not in the skill's kit: put the site's own files outside public/assets/`).toBeDefined();
    expect(readFileSync(join(VENDORED, file)).equals(skillCopy!)).toBe(true);
  });
});
