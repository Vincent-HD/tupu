import type { Messages } from "../../messages.ts";
import type source from "../en/home.ts";

export default {
  hero: {
    kicker: "Un casse-tête logique à deux couches",
    line1: "Chaque chiffre.",
    line2: "Chaque couleur.",
    line3: "Chaque paire, une fois.",
    body: "Remplis chaque case avec un chiffre et une couleur. Aucune ligne ni colonne ne répète l'un ou l'autre, et deux cases ne partagent jamais la même combinaison. Joue autant que tu veux, même hors ligne. Connecte-toi pour synchroniser tes parties entre tes appareils et rejoindre les classements.",
  },
  quick: {
    kicker: "Sans limite",
    title: "Partie rapide",
  },
  blurb: {
    easy: "Plein d'indices, une couche à la fois.",
    medium: "La même logique, beaucoup moins d'indices.",
    tricky: "Chiffres et couleurs commencent à se parler.",
    hard: "Traque les dernières paires manquantes.",
    expert: "Une grille 7×7 pour les longs cafés.",
  },
  shuffling: "On mélange…",
  continue: "Reprendre",
  cards: {
    custom: {
      title: "Grille sur mesure",
      text: "Choisis la taille, la logique et la quantité d'indices. Partage une graine avec tes amis.",
    },
    archive: {
      title: "Archives du jour",
      text: "Toutes les grilles du jour passées, débloquées. Comble les trous de ton calendrier.",
    },
    tutorial: {
      title: "Tutoriel guidé",
      text: "Résous une petite grille pas à pas, avec des explications.",
    },
    stats: {
      title: "Tes stats",
      text: "Séries, meilleurs temps et ta façon de résoudre.",
    },
    leaderboard: {
      title: "Classement",
      text: "Affronte tout le monde sur les mêmes grilles.",
    },
    rules: {
      title: "Comment jouer",
      text: "Trois règles et quatre types de déduction.",
    },
  },
  daily: {
    kicker: "La grille du jour",
    solved: "Résolue · {{time}}",
    seeSolve: "Revoir ta résolution",
    play: "Jouer la grille du jour",
  },
  unfinished: {
    kicker: "En cours",
    title: "Reprends là où tu t'étais arrêté",
    daily: "Grille du {{date}}",
    custom: "Sur mesure",
    summary: "{{label}} · {{size}}×{{size}} · {{time}}",
    discard: "Abandonner",
  },
  strip: {
    solved: "Résolues",
    perfect: "Sans faute",
    streak: "Série quotidienne",
    time: "Temps de jeu",
  },
} satisfies Messages<typeof source>;
