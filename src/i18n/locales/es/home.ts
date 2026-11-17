import type { Messages } from "../../messages.ts";
import type source from "../en/home.ts";

export default {
  hero: {
    kicker: "Un rompecabezas lógico de dos capas",
    line1: "Cada número.",
    line2: "Cada color.",
    line3: "Cada par, una vez.",
    body: "Rellena cada casilla con un número y un color. Ni filas ni columnas repiten ninguno de los dos, y dos casillas nunca comparten la misma combinación. Juega todo lo que quieras, incluso sin conexión. Entra para sincronizar tus partidas entre dispositivos y aparecer en las clasificaciones.",
  },
  quick: {
    kicker: "Sin límites",
    title: "Partida rápida",
  },
  blurb: {
    easy: "Muchas pistas, una capa cada vez.",
    medium: "La misma lógica, muchas menos pistas.",
    tricky: "Números y colores empiezan a hablarse.",
    hard: "Caza los últimos pares sin colocar.",
    expert: "Un tablero 7×7 para cafés largos.",
  },
  shuffling: "Barajando…",
  continue: "Continuar",
  cards: {
    custom: {
      title: "Tablero a medida",
      text: "Elige el tamaño, la lógica y la cantidad de pistas. Comparte una semilla con tus amigos.",
    },
    archive: {
      title: "Archivo diario",
      text: "Todos los retos diarios pasados, desbloqueados. Completa los huecos de tu calendario.",
    },
    tutorial: {
      title: "Tutorial guiado",
      text: "Resuelve un tablero pequeño paso a paso, con explicaciones.",
    },
    stats: {
      title: "Tus estadísticas",
      text: "Rachas, mejores tiempos y cómo resuelves.",
    },
    leaderboard: {
      title: "Clasificación",
      text: "Compite con todos en los mismos tableros.",
    },
    rules: {
      title: "Cómo jugar",
      text: "Tres reglas y cuatro tipos de deducción.",
    },
  },
  daily: {
    kicker: "El reto de hoy",
    solved: "Resuelto · {{time}}",
    seeSolve: "Ver tu solución",
    play: "Jugar el reto de hoy",
  },
  unfinished: {
    kicker: "Sin terminar",
    title: "Sigue donde lo dejaste",
    daily: "Reto del {{date}}",
    custom: "A medida",
    summary: "{{label}} · {{size}}×{{size}} · {{time}}",
    discard: "Descartar",
  },
  strip: {
    solved: "Resueltos",
    perfect: "Sin ayudas",
    streak: "Racha diaria",
    time: "Tiempo jugado",
  },
} satisfies Messages<typeof source>;
