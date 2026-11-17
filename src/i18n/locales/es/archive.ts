import type { Messages } from "../../messages.ts";
import type source from "../en/archive.ts";

export default {
  kicker: "Todos los días desbloqueados",
  title: "Archivo diario",
  previousMonth: "Mes anterior",
  nextMonth: "Mes siguiente",
  solvedThisMonth_one: "{{count}} resuelto este mes",
  solvedThisMonth_other: "{{count}} resueltos este mes",
  inProgress: "en curso",
  schedule:
    "La dificultad sigue la semana: lunes fácil, martes y miércoles medio, jueves y viernes complicado, sábado difícil, domingo experto.",
} satisfies Messages<typeof source>;
