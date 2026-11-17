import type { Messages } from "../../messages.ts";
import type source from "../en/leaderboard.ts";

export default {
  kicker: "Meilleurs temps",
  title: "Classement",
  tabs: {
    label: "Classements",
    daily: "Du jour",
  },
  account: {
    title: "Les classements demandent un compte.",
    text: "Connecte-toi : les parties déjà jouées sur cet appareil comptent aussi.",
    signIn: "Se connecter",
  },
  explain: {
    category:
      "Toutes les grilles résolues à cette difficulté : celles du jour comme les grilles aléatoires.",
    daily: "Tout le monde a joué la même grille ce jour-là.",
    score:
      "Score = temps de résolution + {{hint}} par indice + {{check}} par vérification. Le plus bas gagne. Une résolution compte une fois que le serveur l'a rejouée et vérifiée.",
  },
  day: {
    previous: "Jour précédent",
    next: "Jour suivant",
    pick: "Jour de la grille",
    today: "Aujourd'hui",
  },
  entry: {
    daily: "Grille du {{date}}",
    custom: "Grille sur mesure",
    random: "Grille aléatoire",
    solvedOn: "résolue le {{date}}",
    raw: "{{time}} brut",
    hints_one: "{{count}} indice",
    hints_other: "{{count}} indices",
    checks_one: "{{count}} vérification",
    checks_other: "{{count}} vérifications",
    clean: "sans faute",
  },
  column: {
    player: "Joueur",
    score: "Score",
  },
  loading: "Lecture du classement",
  offline: {
    title: "Le classement a besoin d'une connexion.",
    text: "Tes résolutions se synchronisent et apparaissent ici dès que tu es en ligne.",
  },
  empty: "Aucune résolution pour l'instant. Sois le premier nom ici.",
} satisfies Messages<typeof source>;
