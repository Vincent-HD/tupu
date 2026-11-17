import type { Messages } from "../../messages.ts";
import type source from "../en/replay.ts";

export default {
  back: "Volver al tablero",
  kicker: "Rebobinar",
  title: "Repetición",
  summary_one: "{{count}} movimiento (mínimo {{minimum}}) · resuelto en {{time}}",
  summary_other: "{{count}} movimientos (mínimo {{minimum}}) · resuelto en {{time}}",
  position: "Posición en la repetición",
  pause: "Pausa",
  play: "Reproducir",
  restart: "Desde el principio",
  speed: "Velocidad",
} satisfies Messages<typeof source>;
