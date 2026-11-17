import { defineConfig } from "i18next-cli";

export default defineConfig({
  locales: ["en", "fr", "es"],
  extract: {
    input: ["src/**/*.{ts,tsx}", "server/**/*.ts"],
    output: "src/i18n/locales/{{language}}/{{namespace}}.json",
    defaultNS: "common",
    primaryLanguage: "en",
  },
  types: {
    input: ["src/i18n/locales/en/*.json"],
    output: "src/i18n/types/i18next.d.ts",
    resourcesFile: "src/i18n/types/resources.d.ts",
  },
});
