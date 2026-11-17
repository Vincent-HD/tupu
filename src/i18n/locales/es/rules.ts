import type { Messages } from "../../messages.ts";
import type source from "../en/rules.ts";

export default {
  kicker: "Dos capas, tres reglas",
  title: "Cómo jugar",
  intro:
    "Cada casilla tiene dos cosas: un <b>número</b> y un <b>color</b>. Un tablero terminado es un tejido perfecto de ambas capas.",
  rule: {
    numbers: {
      title: "Sin números repetidos en una línea",
      body: "Cada fila y cada columna usa cada número exactamente una vez, como un sudoku pequeño.",
    },
    colors: {
      title: "Sin colores repetidos en una línea",
      body: "La capa de colores sigue la misma regla por su cuenta: cada color aparece una vez por fila y una vez por columna.",
    },
    pairs: {
      title: "Cada par exactamente una vez",
      body: "Un 1 azul solo puede estar en una casilla de todo el tablero. Como hay tantas casillas como pares, cada combinación aparece una vez. Esta es la regla que hace interesante el puzle.",
    },
  },
  clues: {
    kicker: "Leer la hoja",
    title: "Pistas fijas",
    number: "Un número subrayado venía dado.",
    color: "Una esquina doblada indica que el color venía dado.",
    both: "Las dos marcas: toda la casilla venía dada.",
  },
  levels: {
    kicker: "Mejorar",
    title: "Cuatro tipos de lógica",
    heading: "{{level}}. {{name}}",
    tip: {
      "1": "Busca una línea con un solo hueco, o un valor que solo cabe en un sitio de una línea.",
      "2": "Una casilla con un número conocido no puede tomar un color cuyo par ya está en otro sitio.",
      "3": "Elige un par que aún no esté en el tablero y mira dónde podría ir todavía.",
      "4": "Ten varias posibilidades en mente y deja que se descarten entre sí.",
    },
  },
  tools: {
    kicker: "Tu caja de herramientas",
    title: "Mientras juegas",
    bulb: "Las pistas señalan el siguiente paso lógico y explican por qué. Suman 30 segundos a tu marca.",
    check: "Las comprobaciones tachan todo lo que no coincide con la solución. Suman 10 segundos.",
    grid: "El registro de pares muestra qué combinaciones de número y color ya están colocadas.",
    scan: "El marcador (L) convierte el teclado en un buscador: elige un número, un color o ambos para ver dónde están, marcar con trazos las casillas que aún pueden tenerlos y señalar las filas y columnas donde faltan.",
    undo: "Deshaz y rehaz todo lo que quieras: equivocarse no cuesta nada.",
    keyboard:
      "Las flechas mueven, la fila de dígitos pone números (sin Mayús en AZERTY), la fila superior de letras pone colores (Q W E R… o A Z E R… según tu teclado), Retroceso borra y L abre el marcador.",
    film: "Cada partida resuelta se graba para que puedas ver la repetición después.",
  },
  euler: {
    title: "¿Por qué no hay 6×6?",
    body: "En 1782 Leonhard Euler se preguntó si 36 oficiales de seis regimientos y seis rangos podían formar un cuadrado de 6×6 sin repetir regimiento ni rango en ninguna fila ni columna. Sospechaba que era imposible, y Gaston Tarry lo confirmó en 1900 comprobando todos los casos. Estos tableros se llaman cuadrados grecolatinos y existen para todos los tamaños excepto 2 y 6.",
  },
  tutorial: "Probar el tutorial guiado",
  start: "Empezar a jugar",
} satisfies Messages<typeof source>;
