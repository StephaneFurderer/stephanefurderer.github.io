import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://stephanefurderer.github.io",
  output: "static",
  // Code in posts: Shiki with CSS variables, coloured from the deck in src/styles/reading.css.
  markdown: { shikiConfig: { theme: "css-variables" } },
});
