import type { Messages } from "../../messages.ts";
import type source from "../en/archive.ts";

export default {
  kicker: "Tous les jours débloqués",
  title: "Archives du jour",
  previousMonth: "Mois précédent",
  nextMonth: "Mois suivant",
  solvedThisMonth_one: "{{count}} résolue ce mois-ci",
  solvedThisMonth_other: "{{count}} résolues ce mois-ci",
  inProgress: "en cours",
  schedule:
    "La difficulté suit la semaine : lundi facile, mardi et mercredi moyen, jeudi et vendredi corsé, samedi difficile, dimanche expert.",
} satisfies Messages<typeof source>;
