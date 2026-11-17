import type { Messages } from "../../messages.ts";
import type source from "../en/hints.ts";

export default {
  line: { row: "la fila {{index}}", column: "la columna {{index}}", none: "esta línea" },
  lineStart: { row: "La fila {{index}}", column: "La columna {{index}}", none: "Esta línea" },
  across: { row: "su fila", column: "su columna" },
  lastInLine: {
    title: "El último en pie",
    body_number:
      "{{Line}} solo tiene una casilla sin número. El único número que le falta es el {{value}}.",
    body_color:
      "{{Line}} solo tiene una casilla sin color. El único color que le falta es el {{value}}.",
  },
  hiddenSingle: {
    title: "Solo queda un sitio",
    body_number:
      "A {{line}} todavía le falta un {{value}}. Todas las demás casillas de {{line}} sin número ya tienen un {{value}} en {{across}} (marcadas), así que solo puede ir aquí.",
    body_color:
      "A {{line}} todavía le falta el {{value}}. Todas las demás casillas de {{line}} sin color ya tienen el {{value}} en {{across}} (marcadas), así que solo puede ir aquí.",
  },
  nakedSingle: {
    title: "Sin escapatoria",
    body_number:
      "La fila y la columna de esta casilla ya usan todos los números menos el {{value}} (marcados).",
    body_color:
      "La fila y la columna de esta casilla ya usan todos los colores menos el {{value}} (marcados).",
  },
  pairExclusion: {
    title: "Cada par es único",
    body_number:
      "La fila y la columna de esta casilla descartan algunos números. Cada uno de los demás ya forma pareja, en el tablero, con todos los colores que esta casilla aún podría tener (marcados). Solo queda el {{value}}.",
    body_color:
      "La fila y la columna de esta casilla descartan algunos colores. Cada uno de los demás ya forma pareja, en el tablero, con todos los números que esta casilla aún podría tener (marcados). Solo queda el {{value}}.",
    held_number:
      "Esta casilla ya es {{holding}}. Su fila y su columna descartan algunos números, y los demás repetirían un par que ya está en el tablero (marcado). Solo queda el {{value}}.",
    held_color:
      "Esta casilla ya tiene un {{holding}}. Su fila y su columna descartan algunos colores, y los demás repetirían un par que ya está en el tablero (marcado). Solo queda el {{value}}.",
  },
  pairHiddenSingle: {
    title: "La regla de los pares lo acota",
    body_number:
      "A {{line}} todavía le falta un {{value}}. Todas las demás casillas de {{line}} sin número o ya tienen un {{value}} en {{across}} o repetirían un par que ya está en el tablero (marcadas). Solo esta casilla puede tenerlo.",
    body_color:
      "A {{line}} todavía le falta el {{value}}. Todas las demás casillas de {{line}} sin color o ya tienen el {{value}} en {{across}} o repetirían un par que ya está en el tablero (marcadas). Solo esta casilla puede tenerlo.",
  },
  onlyPlaceForPair: {
    title: "A la caza del par",
    body: "El {{pair}} aún no está en el tablero. Todas las demás casillas ya tienen otro número u otro color, o comparten línea con alguna de las casillas marcadas. Esta es la única casilla que aún puede tener los dos.",
  },
  deepCandidates: {
    title: "Sigue las posibilidades",
    body: "Apunta lo que cada casilla aún puede ser: filas, columnas y pares usados recortan las opciones hasta que esta casilla solo puede ser {{value}}. Esta requiere paciencia.",
  },
} satisfies Messages<typeof source>;
