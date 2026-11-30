// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ankr.dk",
  // Static output for GitHub Pages; prefetch internal links on hover.
  prefetch: true,
});
