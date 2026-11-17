import type { Messages } from "../../messages.ts";
import type source from "../en/replay.ts";

export default {
  back: "Retour à la grille",
  kicker: "Retour en arrière",
  title: "Rediffusion",
  summary_one: "{{count}} coup (minimum {{minimum}}) · résolue en {{time}}",
  summary_other: "{{count}} coups (minimum {{minimum}}) · résolue en {{time}}",
  position: "Position dans la rediffusion",
  pause: "Pause",
  play: "Lecture",
  restart: "Depuis le début",
  speed: "Vitesse",
} satisfies Messages<typeof source>;
