// {{line}} reads "row 4" inside a sentence and {{Line}} "Row 4" at its start;
// {{across}} is the other kind of line ("its column" for a row).
export default {
  line: { row: "row {{index}}", column: "column {{index}}", none: "this line" },
  lineStart: { row: "Row {{index}}", column: "Column {{index}}", none: "This line" },
  across: { row: "row", column: "column" },
  lastInLine: {
    title: "Last one standing",
    body_number:
      "{{Line}} has a single tile without a number. The only number it is missing is {{value}}.",
    body_color:
      "{{Line}} has a single tile without a color. The only color it is missing is {{value}}.",
  },
  hiddenSingle: {
    title: "Only one seat left",
    body_number:
      "{{Line}} still needs a {{value}}. Every other tile in {{line}} without a number already has a {{value}} in its {{across}} (outlined), so it can only go here.",
    body_color:
      "{{Line}} still needs {{value}}. Every other tile in {{line}} without a color already has {{value}} in its {{across}} (outlined), so it can only go here.",
  },
  nakedSingle: {
    title: "Squeezed out",
    body_number:
      "The row and column of this tile already use every number except {{value}} (outlined).",
    body_color:
      "The row and column of this tile already use every color except {{value}} (outlined).",
  },
  pairExclusion: {
    title: "Pairs are one of a kind",
    body_number:
      "The row and column of this tile rule out some numbers. Each of the others is already paired, on the board, with every color this tile could still take (outlined). Only {{value}} is left.",
    body_color:
      "The row and column of this tile rule out some colors. Each of the others is already paired, on the board, with every number this tile could still take (outlined). Only {{value}} is left.",
    held_number:
      "This tile is already {{holding}}. Its row and column rule out some numbers, and the others would repeat a pair already on the board (outlined). Only {{value}} is left.",
    held_color:
      "This tile already holds a {{holding}}. Its row and column rule out some colors, and the others would repeat a pair already on the board (outlined). Only {{value}} is left.",
  },
  pairHiddenSingle: {
    title: "The pair rule narrows it",
    body_number:
      "{{Line}} still needs a {{value}}. Every other tile in {{line}} without a number either has a {{value}} in its {{across}} or would repeat a pair already on the board (outlined). Only this tile can take it.",
    body_color:
      "{{Line}} still needs {{value}}. Every other tile in {{line}} without a color either has {{value}} in its {{across}} or would repeat a pair already on the board (outlined). Only this tile can take it.",
  },
  onlyPlaceForPair: {
    title: "Hunt the missing pair",
    body: "The {{pair}} is not on the board yet. Every other tile already holds another number or color, or shares a line with one of the outlined tiles. This is the only tile that can still hold both.",
  },
  deepCandidates: {
    title: "Follow the possibilities",
    body: "Write down what every tile could still be: rows, columns and used pairs cut the options until this tile can only be {{value}}. This one takes patience.",
  },
} as const;
