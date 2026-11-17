import type { Messages } from "../../messages.ts";
import type source from "../en/hints.ts";

export default {
  line: { row: "la ligne {{index}}", column: "la colonne {{index}}", none: "cette ligne" },
  lineStart: { row: "La ligne {{index}}", column: "La colonne {{index}}", none: "Cette ligne" },
  across: { row: "leur ligne", column: "leur colonne" },
  lastInLine: {
    title: "Le dernier debout",
    body_number:
      "{{Line}} n'a plus qu'une case sans chiffre. Le seul chiffre qui lui manque, c'est le {{value}}.",
    body_color:
      "{{Line}} n'a plus qu'une case sans couleur. La seule couleur qui lui manque, c'est {{value}}.",
  },
  hiddenSingle: {
    title: "Plus qu'une place",
    body_number:
      "Il manque encore un {{value}} dans {{line}}. Toutes les autres cases de {{line}} sans chiffre ont déjà un {{value}} dans {{across}} (entourées) : il ne peut aller qu'ici.",
    body_color:
      "Il manque encore la couleur {{value}} dans {{line}}. Toutes les autres cases de {{line}} sans couleur ont déjà la couleur {{value}} dans {{across}} (entourées) : elle ne peut aller qu'ici.",
  },
  nakedSingle: {
    title: "Coincé",
    body_number:
      "La ligne et la colonne de cette case utilisent déjà tous les chiffres sauf le {{value}} (entourés).",
    body_color:
      "La ligne et la colonne de cette case utilisent déjà toutes les couleurs sauf {{value}} (entourées).",
  },
  pairExclusion: {
    title: "Chaque paire est unique",
    body_number:
      "La ligne et la colonne de cette case excluent certains chiffres. Chacun des autres forme déjà une paire, sur la grille, avec toutes les couleurs que cette case peut encore prendre (entourées). Il ne reste que le {{value}}.",
    body_color:
      "La ligne et la colonne de cette case excluent certaines couleurs. Chacune des autres forme déjà une paire, sur la grille, avec tous les chiffres que cette case peut encore prendre (entourés). Il ne reste que {{value}}.",
    held_number:
      "Cette case est déjà {{holding}}. Sa ligne et sa colonne excluent certains chiffres, et les autres répéteraient une paire déjà posée (entourée). Il ne reste que le {{value}}.",
    held_color:
      "Cette case contient déjà un {{holding}}. Sa ligne et sa colonne excluent certaines couleurs, et les autres répéteraient une paire déjà posée (entourée). Il ne reste que {{value}}.",
  },
  pairHiddenSingle: {
    title: "La règle des paires tranche",
    body_number:
      "Il manque encore un {{value}} dans {{line}}. Toutes les autres cases de {{line}} sans chiffre ont soit un {{value}} dans {{across}}, soit répéteraient une paire déjà posée (entourées). Seule cette case peut le prendre.",
    body_color:
      "Il manque encore la couleur {{value}} dans {{line}}. Toutes les autres cases de {{line}} sans couleur ont soit la couleur {{value}} dans {{across}}, soit répéteraient une paire déjà posée (entourées). Seule cette case peut la prendre.",
  },
  onlyPlaceForPair: {
    title: "La chasse à la paire",
    body: "Le {{pair}} n'est pas encore sur la grille. Toutes les autres cases ont déjà un autre chiffre ou une autre couleur, ou partagent une ligne avec une des cases entourées. C'est la seule case qui peut encore accueillir les deux.",
  },
  deepCandidates: {
    title: "Suis les possibilités",
    body: "Note ce que chaque case peut encore être : lignes, colonnes et paires déjà posées réduisent les options jusqu'à ce que cette case ne puisse plus être que {{value}}. Celle-ci demande de la patience.",
  },
} satisfies Messages<typeof source>;
