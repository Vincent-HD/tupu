import type { Messages } from "../../messages.ts";
import type source from "../en/common.ts";

export default {
  appName: "Tupu",
  difficulty: {
    easy: "Facile",
    medium: "Moyen",
    tricky: "Corsé",
    hard: "Difficile",
    expert: "Expert",
  },
  level: {
    "1": "Logique de ligne",
    "2": "Logique des paires",
    "3": "Chasse aux paires",
    "4": "Logique profonde",
  },
  levelDescription: {
    "1": "Chaque couche à part, comme un mini sudoku.",
    "2": "Croiser chiffres et couleurs grâce aux paires déjà posées.",
    "3": "Trouver la seule case qu'une paire manquante peut encore atteindre.",
    "4": "Des chaînes d'éliminations sur toute la grille.",
  },
  density: {
    generous: "Généreux",
    balanced: "Équilibré",
    sparse: "Le strict minimum",
  },
  color: {
    red: "Rouge",
    yellow: "Jaune",
    blue: "Bleu",
    green: "Vert",
    purple: "Violet",
    orange: "Orange",
    pink: "Rose",
    teal: "Turquoise",
    brown: "Marron",
  },
  colorInline: {
    red: "rouge",
    yellow: "jaune",
    blue: "bleu",
    green: "vert",
    purple: "violet",
    orange: "orange",
    pink: "rose",
    teal: "turquoise",
    brown: "marron",
  },
  sizeLevel: "{{size}}×{{size}} {{level}}",
  pair: "{{number}} {{color}}",
  action: {
    back: "Retour",
    backHome: "Retour à l'accueil",
    close: "Fermer",
    cancel: "Annuler",
    retry: "Réessayer",
    loading: "Chargement",
  },
} satisfies Messages<typeof source>;
