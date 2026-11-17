import type { Messages } from "../../messages.ts";
import type source from "../en/custom.ts";

export default {
  kicker: "Tes règles",
  title: "Grille sur mesure",
  size: {
    title: "Taille de la grille",
    note: "Pas de 6×6 : Euler a conjecturé en 1782 qu'on ne peut pas ranger ainsi 36 officiers, et Tarry l'a prouvé en 1900. Pas de 2×2 non plus.",
  },
  level: "Logique requise",
  clues: {
    title: "Indices",
    label: "Quantité d'indices",
  },
  seed: {
    title: "Graine",
    new: "Nouvelle graine",
    tooLong: "32 caractères maximum.",
    note: "Même taille, même logique, mêmes indices et même graine : la même grille sur n'importe quel appareil.",
  },
  shuffling: "On mélange…",
  generate: "Générer cette grille",
} satisfies Messages<typeof source>;
