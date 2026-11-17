import type { Messages } from "../../messages.ts";
import type source from "../en/common.ts";

export default {
  appName: "Tupu",
  difficulty: {
    easy: "Fácil",
    medium: "Medio",
    tricky: "Complicado",
    hard: "Difícil",
    expert: "Experto",
  },
  level: {
    "1": "Lógica de línea",
    "2": "Lógica de pares",
    "3": "Caza de pares",
    "4": "Lógica profunda",
  },
  levelDescription: {
    "1": "Cada capa por separado, como un mini sudoku.",
    "2": "Combina números y colores a través de los pares usados.",
    "3": "Encuentra la única casilla que un par que falta aún puede alcanzar.",
    "4": "Cadenas de eliminaciones por todo el tablero.",
  },
  density: {
    generous: "Generoso",
    balanced: "Equilibrado",
    sparse: "Lo mínimo",
  },
  color: {
    red: "Rojo",
    yellow: "Amarillo",
    blue: "Azul",
    green: "Verde",
    purple: "Morado",
    orange: "Naranja",
    pink: "Rosa",
    teal: "Turquesa",
    brown: "Marrón",
  },
  colorInline: {
    red: "rojo",
    yellow: "amarillo",
    blue: "azul",
    green: "verde",
    purple: "morado",
    orange: "naranja",
    pink: "rosa",
    teal: "turquesa",
    brown: "marrón",
  },
  sizeLevel: "{{size}}×{{size}} {{level}}",
  pair: "{{number}} {{color}}",
  action: {
    back: "Volver",
    backHome: "Volver al inicio",
    close: "Cerrar",
    cancel: "Cancelar",
    retry: "Reintentar",
    loading: "Cargando",
  },
} satisfies Messages<typeof source>;
