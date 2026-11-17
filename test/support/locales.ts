import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { languages } from "../../src/i18n/languages.ts";

const root = join(import.meta.dirname, "../../src/i18n/locales");

// The translation files as i18next resources, read the way the app bundles them.
export const resources = Object.fromEntries(
  languages.map((language) => [
    language,
    Object.fromEntries(
      readdirSync(join(root, language))
        .filter((file) => file.endsWith(".json"))
        .map((file) => [
          file.replace(/\.json$/, ""),
          JSON.parse(readFileSync(join(root, language, file), "utf8")) as object,
        ]),
    ),
  ]),
);
