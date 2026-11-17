export default {
  kicker: "Your rules",
  title: "Custom puzzle",
  size: {
    title: "Board size",
    note: "No 6×6: Euler conjectured in 1782 that 36 officers cannot be arranged this way, and Tarry proved it in 1900. There is no 2×2 either.",
  },
  level: "Logic needed",
  clues: {
    title: "Clues",
    label: "Clue density",
  },
  seed: {
    title: "Seed",
    new: "New seed",
    tooLong: "32 characters at most.",
    note: "Same size, logic, clues and seed means the same puzzle on any device.",
  },
  shuffling: "Shuffling…",
  generate: "Generate this puzzle",
} as const;
