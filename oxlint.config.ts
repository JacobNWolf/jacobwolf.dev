import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: {
    ...cloudflare.env,
    astro: true,
  },
  ignorePatterns: [...cloudflare.ignorePatterns, "dist/**", ".astro/**", ".alchemy/**"],
  jsPlugins: ["eslint-plugin-astro"],
  overrides: [
    {
      files: ["**/*.astro"],
      rules: {
        "astro/missing-client-only-directive-value": "error",
        "astro/no-conflict-set-directives": "error",
        "astro/no-deprecated-astro-canonicalurl": "error",
        "astro/no-deprecated-astro-fetchcontent": "error",
        "astro/no-deprecated-astro-resolve": "error",
        "astro/no-deprecated-getentrybyslug": "error",
        "astro/no-exports-from-components": "error",
        "astro/no-prerender-export-outside-pages": "error",
        "astro/no-set-html-directive": "error",
        "astro/no-unused-define-vars-in-style": "error",
      },
    },
  ],
});
