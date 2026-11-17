import { describe, expect, it } from "@effect/vitest";
import { codeMail } from "../server/auth.ts";
import { languageFrom } from "../server/i18n.ts";
import { resources } from "../src/i18n/resources.ts";

const leaves = (tree: object, prefix = ""): ReadonlyArray<readonly [string, string]> =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string"
      ? [[`${prefix}${key}`, value] as const]
      : leaves(value as object, `${prefix}${key}.`),
  );

const placeholders = (text: string) =>
  [...text.matchAll(/\{\{\s*(\w+)[^}]*\}\}/g)]
    .map((match) => match[1] ?? "")
    .toSorted((a, b) => a.localeCompare(b));

describe("translations", () => {
  const english = new Map(leaves(resources.en));

  // A translation may drop a variable its grammar does not need (English has a
  // capitalized {{Line}}), but never use one the code does not pass.
  it.each(["fr", "es"] as const)("%s only uses variables English passes", (language) => {
    for (const [key, text] of leaves(resources[language])) {
      const passed = new Set(placeholders(english.get(key) ?? ""));
      expect(
        placeholders(text).filter((name) => !passed.has(name)),
        `${language}:${key}`,
      ).toEqual([]);
    }
  });

  it.each(["fr", "es"] as const)("%s translates every English string", (language) => {
    expect(
      leaves(resources[language])
        .map(([key]) => key)
        .toSorted(),
    ).toEqual([...english.keys()].toSorted());
  });
});

describe("sign-in email language", () => {
  it("picks the best shipped language from Accept-Language", () => {
    expect(languageFrom("fr-FR,fr;q=0.9,en;q=0.8")).toBe("fr");
    expect(languageFrom("de-DE,es;q=0.7,en;q=0.5")).toBe("es");
    expect(languageFrom("en;q=0.2, es-419;q=0.9")).toBe("es");
    expect(languageFrom("de, it")).toBe("en");
    expect(languageFrom(undefined)).toBe("en");
  });

  it("writes the code email in the requested language", () => {
    const mail = codeMail({ email: "ada@example.com", otp: "123456", language: "fr" });
    expect(mail.subject).toBe("123456 est ton code Tupu");
    expect(mail.html).toContain("Il expire dans 10 minutes");
    expect(codeMail({ email: "a@b.c", otp: "1", language: "es" }).text).toContain("Caduca");
  });
});
