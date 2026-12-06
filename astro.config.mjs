import { defineConfig } from "astro/config";
import { settings } from "./src/lib/settings.ts";

export default defineConfig({
  site: settings.siteUrl,
  output: "static",
  // Code in posts: Shiki with CSS variables, coloured from the deck in src/styles/reading.css.
  markdown: { shikiConfig: { theme: "css-variables" } },
});
