import type { Messages } from "../../messages.ts";
import type source from "../en/rules.ts";

export default {
  kicker: "Deux couches, trois règles",
  title: "Comment jouer",
  intro:
    "Chaque case contient deux choses : un <b>chiffre</b> et une <b>couleur</b>. Une grille terminée est un tissage parfait des deux couches.",
  rule: {
    numbers: {
      title: "Pas de chiffre répété dans une ligne",
      body: "Chaque ligne et chaque colonne utilise chaque chiffre exactement une fois, comme un petit sudoku.",
    },
    colors: {
      title: "Pas de couleur répétée dans une ligne",
      body: "La couche des couleurs suit la même règle de son côté : chaque couleur apparaît une fois par ligne et une fois par colonne.",
    },
    pairs: {
      title: "Chaque paire une seule fois",
      body: "Un 1 bleu ne peut occuper qu'une seule case de toute la grille. Comme il y a autant de cases que de paires, chaque combinaison apparaît une fois. C'est cette règle qui rend le puzzle intéressant.",
    },
  },
  clues: {
    kicker: "Lire la grille",
    title: "Indices verrouillés",
    number: "Un chiffre souligné était donné.",
    color: "Un coin corné signifie que la couleur était donnée.",
    both: "Les deux marques : toute la case était donnée.",
  },
  levels: {
    kicker: "Progresser",
    title: "Quatre types de logique",
    heading: "{{level}}. {{name}}",
    tip: {
      "1": "Cherche une ligne avec un seul trou, ou une valeur qui ne rentre qu'à un seul endroit d'une ligne.",
      "2": "Une case dont le chiffre est connu ne peut pas prendre une couleur dont la paire est déjà posée ailleurs.",
      "3": "Choisis une paire qui n'est pas encore sur la grille et regarde où elle peut encore aller.",
      "4": "Garde plusieurs possibilités en tête et laisse-les s'annuler entre elles.",
    },
  },
  tools: {
    kicker: "Ta boîte à outils",
    title: "Pendant la partie",
    bulb: "Les indices montrent la prochaine étape logique et expliquent pourquoi. Ils ajoutent 30 secondes à ton score.",
    check:
      "Les vérifications barrent tout ce qui contredit la solution. Elles ajoutent 10 secondes.",
    grid: "Le suivi des paires montre quelles combinaisons chiffre-couleur sont déjà posées.",
    scan: "Le surligneur (L) transforme le pavé en détecteur : choisis un chiffre, une couleur ou les deux pour voir où ils sont, repérer en pointillés les cases qui peuvent encore les accueillir et signaler les lignes et colonnes où ils manquent.",
    undo: "Annule et rétablis autant que tu veux : les erreurs ne coûtent rien.",
    keyboard:
      "Les flèches déplacent, la rangée des chiffres pose les chiffres (pas besoin de Maj en AZERTY), la rangée de lettres du haut pose les couleurs (A Z E R… ou Q W E R… selon ton clavier), Retour arrière efface, L ouvre le surligneur.",
    film: "Chaque grille résolue est enregistrée pour que tu puisses revoir la partie ensuite.",
  },
  euler: {
    title: "Pourquoi pas de 6×6 ?",
    body: "En 1782, Leonhard Euler s'est demandé si 36 officiers de six régiments et six grades pouvaient former un carré 6×6 sans répéter de régiment ni de grade dans une ligne ou une colonne. Il soupçonnait que c'était impossible, et Gaston Tarry l'a confirmé en 1900 en vérifiant tous les cas. Ces grilles s'appellent des carrés gréco-latins, et elles existent pour toutes les tailles sauf 2 et 6.",
  },
  tutorial: "Essayer le tutoriel guidé",
  start: "Commencer à jouer",
} satisfies Messages<typeof source>;
