import type { Messages } from "../../messages.ts";
import type source from "../en/tutorial.ts";

export default {
  kicker: "Apprendre en jouant",
  title: "Tutoriel guidé",
  leave: "Quitter le tutoriel",
  intro: {
    layers: {
      title: "Deux couches par case",
      text: "Chaque case reçoit un chiffre et une couleur. Tu peux les remplir dans l'ordre que tu veux, une couche à la fois.",
    },
    lines: {
      title: "Rien ne se répète dans une ligne",
      text: "Dans chaque ligne et chaque colonne, chaque chiffre apparaît une fois et chaque couleur aussi.",
    },
    pairs: {
      title: "Les paires ne se répètent pas",
      text: "Sur toute la grille, une même combinaison chiffre-couleur n'apparaît qu'une seule fois. Garde-la en tête : c'est elle qui débloque les passages difficiles.",
    },
  },
  ruleProgress: "Règle {{current}} sur {{total}}",
  back: "Retour",
  next: "Suivant",
  start: "On en résout une",
  stepProgress: "Étape {{current}} sur {{total}}",
  allDone: "Terminé",
  solved: "Tu as résolu ta première grille !",
  solvedBody:
    "Chaque déduction que tu as faite venait des trois règles. Les vraies grilles cachent un peu mieux l'étape suivante.",
  fill: {
    number: "Remplis le chiffre de la case en surbrillance.",
    color: "Remplis la couleur de la case en surbrillance.",
  },
  wrongLayer: {
    number: "Cette étape concerne le chiffre. Essaie l'autre rangée de touches.",
    color: "Cette étape concerne la couleur. Essaie l'autre rangée de touches.",
  },
  wrongValue: "Pas celui-là. {{value}} enfreint déjà une règle ici.",
  nothingToErase: "Rien à effacer : tout ce que tu entres ici est correct.",
  playForReal: "Jouer pour de vrai",
  readRules: "Lire les règles",
} satisfies Messages<typeof source>;
