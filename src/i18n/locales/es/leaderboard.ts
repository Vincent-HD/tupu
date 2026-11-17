import type { Messages } from "../../messages.ts";
import type source from "../en/leaderboard.ts";

export default {
  kicker: "Mejores tiempos",
  title: "Clasificación",
  tabs: {
    label: "Tableros",
    daily: "Diario",
  },
  account: {
    title: "Las clasificaciones necesitan una cuenta.",
    text: "Entra y las partidas que ya jugaste en este dispositivo también cuentan.",
    signIn: "Entrar",
  },
  explain: {
    category:
      "Todas las resoluciones en esta dificultad: los retos diarios de cada día y los tableros aleatorios por igual.",
    daily: "Todos jugaron el mismo tablero ese día.",
    score:
      "Puntuación = tiempo de resolución + {{hint}} por pista + {{check}} por comprobación. Cuanto más baja, mejor. Las resoluciones cuentan cuando el servidor las ha repetido y comprobado.",
  },
  day: {
    previous: "Día anterior",
    next: "Día siguiente",
    pick: "Día del reto",
    today: "Hoy",
  },
  entry: {
    daily: "Reto del {{date}}",
    custom: "Tablero a medida",
    random: "Tablero aleatorio",
    solvedOn: "resuelto el {{date}}",
    raw: "{{time}} en bruto",
    hints_one: "{{count}} pista",
    hints_other: "{{count}} pistas",
    checks_one: "{{count}} comprobación",
    checks_other: "{{count}} comprobaciones",
    clean: "sin ayudas",
  },
  column: {
    player: "Jugador",
    score: "Puntuación",
  },
  loading: "Leyendo la clasificación",
  offline: {
    title: "La clasificación necesita conexión.",
    text: "Tus resoluciones se sincronizan y aparecen aquí cuando tienes conexión.",
  },
  empty: "Aún no hay resoluciones. Sé el primer nombre aquí.",
} satisfies Messages<typeof source>;
