import type { Messages } from "../../messages.ts";
import type source from "../en/stats.ts";

export default {
  kicker: "Ton carnet",
  title: "Stats",
  table: {
    difficulty: "Difficulté",
    solved: "Résolues",
    perfect: "Sans faute",
    best: "Record",
    average: "Moyenne",
  },
  chart: {
    solvedAxis: "Résolues",
    weeksLabel: "Grilles résolues par jour sur les quatre dernières semaines",
    weeksDescription: "Les barres jaunes marquent les jours où tu as résolu la grille du jour.",
    timeAxis: "Temps de résolution à partir de",
    solvesAxis: "Résolutions",
    timesLabel: "Répartition des temps de résolution",
  },
  hero: {
    solved: "Résolues",
    perfect: "Sans faute",
    streak: "Série quotidienne",
    bestStreak: "Meilleure série",
    time: "Temps de jeu",
    inProgress: "En cours",
  },
  weeks: {
    title: "Les quatre dernières semaines",
    description:
      "Grilles résolues par jour. Les jours en jaune comptent une grille du jour résolue.",
  },
  byDifficulty: "Par difficulté",
  customSolved_one:
    "{{count}} grille sur mesure résolue, classée par taille et logique dans le classement.",
  customSolved_other:
    "{{count}} grilles sur mesure résolues, classées par taille et logique dans le classement.",
  averages: "En moyenne {{hints}} indices et {{checks}} vérifications par grille.",
  solveTimes: "Temps de résolution",
  noSolves: "Aucune grille résolue ici pour l'instant.",
} satisfies Messages<typeof source>;
