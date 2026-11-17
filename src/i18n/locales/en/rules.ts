export default {
  kicker: "Two layers, three rules",
  title: "How to play",
  intro:
    "Each tile holds two things: a <b>number</b> and a <b>color</b>. A finished board is a perfect weave of both layers.",
  rule: {
    numbers: {
      title: "No repeated numbers in a line",
      body: "Every row and every column uses each number exactly once, just like a small sudoku.",
    },
    colors: {
      title: "No repeated colors in a line",
      body: "The color layer follows the same rule on its own: each color appears once per row and once per column.",
    },
    pairs: {
      title: "Every pair exactly once",
      body: "A blue 1 can live in only one tile on the whole board. With as many tiles as there are pairs, every combination shows up once. This is the rule that makes the puzzle interesting.",
    },
  },
  clues: {
    kicker: "Reading the sheet",
    title: "Locked clues",
    number: "An underlined number was given.",
    color: "A folded corner means the color was given.",
    both: "Both marks: the whole tile was given.",
  },
  levels: {
    kicker: "Getting better",
    title: "Four kinds of logic",
    heading: "{{level}}. {{name}}",
    tip: {
      "1": "Find a line with one gap, or a value that only fits in one spot of a line.",
      "2": "A tile with a known number cannot take a color whose pair already sits elsewhere.",
      "3": "Pick a pair that is not on the board yet and check where it could still go.",
      "4": "Hold several possibilities in your head and let them cancel each other out.",
    },
  },
  tools: {
    kicker: "Your toolbox",
    title: "While you play",
    bulb: "Hints point at the next logical step and explain why. They add 30 seconds to your score.",
    check: "Checks cross out anything that disagrees with the solution. They add 10 seconds.",
    grid: "The pair tracker shows which number and color combinations are already placed.",
    scan: "The highlighter (L) turns the keypad into a finder: pick a number, a color or both to light up where they are, dash the tiles that can still take them and flag the rows and columns that miss them.",
    undo: "Undo and redo as much as you like; mistakes are free.",
    keyboard:
      "Arrows move, the digit row sets numbers (no Shift needed on AZERTY), the top letter row sets colors (Q W E R… or A Z E R… depending on your keyboard), Backspace erases, L opens the highlighter.",
    film: "Every solve is recorded so you can watch the replay afterwards.",
  },
  euler: {
    title: "Why is there no 6×6?",
    body: "In 1782 Leonhard Euler asked whether 36 officers from six regiments and six ranks could stand in a 6×6 square with no regiment or rank repeated in any row or column. He suspected it was impossible, and Gaston Tarry confirmed it in 1900 by checking every case. Boards like these are called Graeco-Latin squares, and they exist for every size except 2 and 6.",
  },
  tutorial: "Try the guided tutorial",
  start: "Start playing",
} as const;
