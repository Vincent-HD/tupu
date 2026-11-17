export default {
  hero: {
    kicker: "A two-layer logic puzzle",
    line1: "Every number.",
    line2: "Every color.",
    line3: "Every pair once.",
    body: "Fill each tile with a number and a color. Rows and columns never repeat either, and no two tiles share the same combination. Play as much as you like, even offline. Sign in to sync your games across devices and join the leaderboards.",
  },
  quick: {
    kicker: "Unlimited",
    title: "Quick play",
  },
  blurb: {
    easy: "Plenty of clues, one layer at a time.",
    medium: "Same logic, far fewer clues.",
    tricky: "Numbers and colors start talking.",
    hard: "Hunt down the last unplaced pairs.",
    expert: "A 7×7 sheet for long coffees.",
  },
  shuffling: "Shuffling…",
  continue: "Continue",
  cards: {
    custom: {
      title: "Custom puzzle",
      text: "Pick the size, the logic and the clue density. Share a seed with friends.",
    },
    archive: {
      title: "Daily archive",
      text: "Every past daily, unlocked. Fill in the gaps of your calendar.",
    },
    tutorial: {
      title: "Guided tutorial",
      text: "Solve a small board step by step with explanations.",
    },
    stats: {
      title: "Your stats",
      text: "Streaks, best times and how you solve.",
    },
    leaderboard: {
      title: "Leaderboard",
      text: "Race everyone on the same boards.",
    },
    rules: {
      title: "How to play",
      text: "Three rules and four kinds of deduction.",
    },
  },
  daily: {
    kicker: "Today's puzzle",
    solved: "Solved · {{time}}",
    seeSolve: "See your solve",
    play: "Play today's puzzle",
  },
  unfinished: {
    kicker: "Unfinished",
    title: "Pick up where you left off",
    daily: "Daily {{date}}",
    custom: "Custom",
    summary: "{{label}} · {{size}}×{{size}} · {{time}}",
    discard: "Discard",
  },
  strip: {
    solved: "Solved",
    perfect: "Clean solves",
    streak: "Daily streak",
    time: "Time played",
  },
} as const;
