// Tests read the production build in dist/, the way a visitor sees the site.
// Run `npm run build` first (`npm run check` does both).
import { describe, expect, it } from "vitest";
import { builtPages, read } from "./built";

describe("homepage", () => {
  it("is built at the root", () => {
    expect(builtPages()).toContain("index.html");
    expect(read("index.html")).toContain("<h1");
  });
});
