import type { Messages } from "../../messages.ts";
import type source from "../en/custom.ts";

export default {
  kicker: "Tus reglas",
  title: "Tablero a medida",
  size: {
    title: "Tamaño del tablero",
    note: "No hay 6×6: Euler conjeturó en 1782 que 36 oficiales no pueden ordenarse así, y Tarry lo demostró en 1900. Tampoco hay 2×2.",
  },
  level: "Lógica necesaria",
  clues: {
    title: "Pistas",
    label: "Cantidad de pistas",
  },
  seed: {
    title: "Semilla",
    new: "Nueva semilla",
    tooLong: "Como máximo 32 caracteres.",
    note: "Mismo tamaño, lógica, pistas y semilla: el mismo tablero en cualquier dispositivo.",
  },
  shuffling: "Barajando…",
  generate: "Generar este tablero",
} satisfies Messages<typeof source>;
