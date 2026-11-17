import { createInstance, type TFunction } from "i18next";
import { asLanguage, fallbackLanguage, languages, type Language } from "../src/i18n/languages.ts";
import en from "../src/i18n/locales/en/email.json" with { type: "json" };
import es from "../src/i18n/locales/es/email.json" with { type: "json" };
import fr from "../src/i18n/locales/fr/email.json" with { type: "json" };

// The server only writes emails, so it loads that namespace alone.
const translator = createInstance();
void translator.init({
  resources: { en: { email: en }, fr: { email: fr }, es: { email: es } },
  ns: ["email"],
  defaultNS: "email",
  supportedLngs: languages,
  fallbackLng: fallbackLanguage,
  initAsync: false,
  interpolation: { escapeValue: false },
});

// The best language Tupu ships from an Accept-Language header, by quality.
export const languageFrom = (header: string | null | undefined): Language =>
  (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...parameters] = part.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));
      return { language: asLanguage(tag), quality: quality ? Number(quality.slice(2)) : 1 };
    })
    .filter((entry) => entry.language !== null && entry.quality > 0)
    .toSorted((a, b) => b.quality - a.quality)[0]?.language ?? fallbackLanguage;

export const emailTranslator = (language: Language): TFunction<"email"> =>
  translator.getFixedT(language, "email");
