export default {
  kicker: "Your notebook",
  title: "Stats",
  table: {
    difficulty: "Difficulty",
    solved: "Solved",
    perfect: "Clean",
    best: "Best",
    average: "Average",
  },
  chart: {
    solvedAxis: "Solved",
    weeksLabel: "Puzzles solved per day over the last four weeks",
    weeksDescription: "Yellow bars mark days with a solved daily puzzle.",
    timeAxis: "Solve time from",
    solvesAxis: "Solves",
    timesLabel: "Distribution of solve times",
  },
  hero: {
    solved: "Solved",
    perfect: "Clean solves",
    streak: "Daily streak",
    bestStreak: "Best streak",
    time: "Time played",
    inProgress: "In progress",
  },
  weeks: {
    title: "Last four weeks",
    description: "Puzzles solved per day. Yellow days include a solved daily.",
  },
  byDifficulty: "By difficulty",
  customSolved_one: "{{count}} custom puzzle solved, ranked per size and logic on the leaderboard.",
  customSolved_other:
    "{{count}} custom puzzles solved, ranked per size and logic on the leaderboard.",
  averages: "On average {{hints}} hints and {{checks}} checks per solve.",
  solveTimes: "Solve times",
  noSolves: "No solves here yet.",
} as const;
