// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ankr.dk",
  markdown: {
    // Plain <pre><code>, styled by the browser.
    syntaxHighlight: false,
  },
});
