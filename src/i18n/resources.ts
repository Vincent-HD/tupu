import en from "./locales/en/index.ts";
import es from "./locales/es/index.ts";
import fr from "./locales/fr/index.ts";
import type { Language } from "./languages.ts";

export const resources = { en, fr, es } satisfies Record<Language, unknown>;

export const namespaces = Object.keys(en) as ReadonlyArray<keyof typeof en>;
