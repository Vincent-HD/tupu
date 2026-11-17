import type { Messages } from "../../messages.ts";
import type source from "../en/stats.ts";

export default {
  kicker: "Tu libreta",
  title: "Estadísticas",
  table: {
    difficulty: "Dificultad",
    solved: "Resueltos",
    perfect: "Sin ayudas",
    best: "Mejor",
    average: "Media",
  },
  chart: {
    solvedAxis: "Resueltos",
    weeksLabel: "Tableros resueltos por día en las últimas cuatro semanas",
    weeksDescription: "Las barras amarillas marcan los días con el reto diario resuelto.",
    timeAxis: "Tiempo de resolución desde",
    solvesAxis: "Resoluciones",
    timesLabel: "Distribución de los tiempos de resolución",
  },
  hero: {
    solved: "Resueltos",
    perfect: "Sin ayudas",
    streak: "Racha diaria",
    bestStreak: "Mejor racha",
    time: "Tiempo jugado",
    inProgress: "En curso",
  },
  weeks: {
    title: "Últimas cuatro semanas",
    description: "Tableros resueltos por día. Los días amarillos incluyen un reto diario resuelto.",
  },
  byDifficulty: "Por dificultad",
  customSolved_one:
    "{{count}} tablero a medida resuelto, clasificado por tamaño y lógica en la clasificación.",
  customSolved_other:
    "{{count}} tableros a medida resueltos, clasificados por tamaño y lógica en la clasificación.",
  averages: "De media, {{hints}} pistas y {{checks}} comprobaciones por tablero.",
  solveTimes: "Tiempos de resolución",
  noSolves: "Todavía no hay resoluciones aquí.",
} satisfies Messages<typeof source>;
