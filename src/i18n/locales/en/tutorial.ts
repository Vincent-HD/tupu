export default {
  kicker: "Learn by doing",
  title: "Guided tutorial",
  leave: "Leave tutorial",
  intro: {
    layers: {
      title: "Two layers on every tile",
      text: "Each tile gets a number and a color. You can fill them in any order, one layer at a time.",
    },
    lines: {
      title: "Lines never repeat",
      text: "In every row and column, each number appears once and each color appears once.",
    },
    pairs: {
      title: "Pairs never repeat",
      text: "Across the whole board, a given number and color combination shows up exactly once. Keep that one in mind: it cracks the hard spots.",
    },
  },
  ruleProgress: "Rule {{current}} of {{total}}",
  back: "Back",
  next: "Next",
  start: "Let's solve one",
  stepProgress: "Step {{current}} of {{total}}",
  allDone: "All done",
  solved: "You solved your first board!",
  solvedBody:
    "Every deduction you made came from the three rules. Real puzzles hide the next step a little better.",
  fill: {
    number: "Fill in the highlighted tile with its number.",
    color: "Fill in the highlighted tile with its color.",
  },
  wrongLayer: {
    number: "This step is about the number. Try the other row of keys.",
    color: "This step is about the color. Try the other row of keys.",
  },
  wrongValue: "Not that one. {{value}} already breaks a rule here.",
  nothingToErase: "Nothing to erase: every value you enter here is correct.",
  playForReal: "Play for real",
  readRules: "Read the rules",
} as const;
