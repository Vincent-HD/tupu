import type { Messages } from "../../messages.ts";
import type source from "../en/tutorial.ts";

export default {
  kicker: "Aprende jugando",
  title: "Tutorial guiado",
  leave: "Salir del tutorial",
  intro: {
    layers: {
      title: "Dos capas en cada casilla",
      text: "Cada casilla lleva un número y un color. Puedes rellenarlos en el orden que quieras, una capa cada vez.",
    },
    lines: {
      title: "Las líneas nunca se repiten",
      text: "En cada fila y cada columna, cada número aparece una vez y cada color también.",
    },
    pairs: {
      title: "Los pares nunca se repiten",
      text: "En todo el tablero, cada combinación de número y color aparece exactamente una vez. Tenla presente: es la que desatasca los puntos difíciles.",
    },
  },
  ruleProgress: "Regla {{current}} de {{total}}",
  back: "Atrás",
  next: "Siguiente",
  start: "Vamos a resolver uno",
  stepProgress: "Paso {{current}} de {{total}}",
  allDone: "¡Listo!",
  solved: "¡Has resuelto tu primer tablero!",
  solvedBody:
    "Cada deducción que hiciste salió de las tres reglas. Los puzles de verdad esconden el siguiente paso un poco mejor.",
  fill: {
    number: "Pon el número de la casilla resaltada.",
    color: "Pon el color de la casilla resaltada.",
  },
  wrongLayer: {
    number: "Este paso va del número. Prueba la otra fila de teclas.",
    color: "Este paso va del color. Prueba la otra fila de teclas.",
  },
  wrongValue: "Ese no. {{value}} ya rompe una regla aquí.",
  nothingToErase: "No hay nada que borrar: todo lo que pones aquí es correcto.",
  playForReal: "Jugar de verdad",
  readRules: "Leer las reglas",
} satisfies Messages<typeof source>;
