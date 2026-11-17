export const languages = ["en", "fr", "es"] as const;
export type Language = (typeof languages)[number];

export const fallbackLanguage: Language = "en";

// Each language is named in itself, so a player who cannot read the current
// one still finds their own.
export const languageNames: Readonly<Record<Language, string>> = {
  en: "English",
  fr: "Français",
  es: "Español",
};

// "fr-CA" or "es_419" resolve to the base language Tupu ships.
export const asLanguage = (tag: string | null | undefined): Language | null => {
  const base = tag?.toLowerCase().split(/[-_]/)[0];
  return languages.find((language) => language === base) ?? null;
};
