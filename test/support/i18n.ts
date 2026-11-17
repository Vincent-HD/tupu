import { createInstance } from "i18next";
import type { Language } from "../../src/i18n/languages.ts";
import { resources } from "../../src/i18n/resources.ts";

const translator = createInstance();
void translator.init({
  resources,
  defaultNS: "common",
  fallbackLng: "en",
  initAsync: false,
  interpolation: { escapeValue: false },
});

export const hintTranslator = (language: Language) =>
  translator.getFixedT(language, ["hints", "common"]);
