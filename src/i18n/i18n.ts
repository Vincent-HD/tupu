import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next";
import { asLanguage, fallbackLanguage, languages, type Language } from "./languages.ts";

// The language setting lives in the database, which opens after the first
// render; this copy lets the first paint already use the chosen language.
export const languageStorageKey = "tupu:language";

// One chunk per language and namespace, fetched for the language in use. The
// service worker precaches every chunk, so switching language works offline.
const files = import.meta.glob<Record<string, unknown>>(
  ["./locales/*/*.json", "!./locales/*/email.json"],
  {
    import: "default",
  },
);
const fileFor = (language: string, namespace: string) =>
  files[`./locales/${language}/${namespace}.json`];
const namespaces = [
  ...new Set(Object.keys(files).map((path) => path.replace(/^.*\/(\w+)\.json$/, "$1"))),
];

// Every namespace loads up front so no screen waits on its strings.
export const i18nReady = i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(
    resourcesToBackend((language: string, namespace: string) => {
      const load = fileFor(language, namespace);
      return load ? load() : Promise.reject(new Error(`No ${language}/${namespace} translations`));
    }),
  )
  .init({
    ns: namespaces,
    defaultNS: "common",
    supportedLngs: languages,
    fallbackLng: fallbackLanguage,
    load: "languageOnly",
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
