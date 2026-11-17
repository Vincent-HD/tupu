import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { asLanguage, fallbackLanguage, languages, type Language } from "./languages.ts";
import { namespaces, resources } from "./resources.ts";

// The language setting lives in the database, which opens after the first
// render; this copy lets the first paint already use the chosen language.
export const languageStorageKey = "tupu:language";

// Every language ships in the bundle so the app reads the same offline.
void i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    ns: namespaces,
    defaultNS: "common",
    supportedLngs: languages,
    fallbackLng: fallbackLanguage,
    load: "languageOnly",
    initAsync: false,
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: languageStorageKey,
      caches: [],
      convertDetectedLanguage: (tag) => asLanguage(tag) ?? tag,
    },
  });

const syncDocument = (language: string) => {
  document.documentElement.lang = language;
};
syncDocument(i18next.resolvedLanguage ?? fallbackLanguage);
i18next.on("languageChanged", () => syncDocument(i18next.resolvedLanguage ?? fallbackLanguage));

export const currentLanguage = (): Language =>
  asLanguage(i18next.resolvedLanguage) ?? fallbackLanguage;

// "auto" follows the browser; a language choice is remembered for the next start.
export const applyLanguage = (choice: Language | "auto") => {
  try {
    if (choice === "auto") localStorage.removeItem(languageStorageKey);
    else localStorage.setItem(languageStorageKey, choice);
  } catch {
    // Storage can be unavailable; the language still applies for this visit.
  }
  void i18next.changeLanguage(choice === "auto" ? undefined : choice);
};

export { i18next };
