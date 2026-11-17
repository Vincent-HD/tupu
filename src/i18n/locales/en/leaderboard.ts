export default {
  kicker: "Best times",
  title: "Leaderboard",
  tabs: {
    label: "Boards",
    daily: "Daily",
  },
  account: {
    title: "Leaderboards need an account.",
    text: "Sign in and the games you already played on this device count too.",
    signIn: "Sign in",
  },
  explain: {
    category:
      "Every solve at this difficulty: the daily puzzles of each day and random puzzles alike.",
    daily: "Everyone played the same puzzle that day.",
    score:
      "Score = solve time + {{hint}} per hint + {{check}} per check. Lower is better. Solves count once the server has replayed and checked them.",
  },
  day: {
    previous: "Previous day",
    next: "Next day",
    pick: "Puzzle day",
    today: "Today",
  },
  entry: {
    daily: "Daily of {{date}}",
    custom: "Custom puzzle",
    random: "Random puzzle",
    solvedOn: "solved {{date}}",
    raw: "{{time}} raw",
    hints_one: "{{count}} hint",
    hints_other: "{{count}} hints",
    checks_one: "{{count}} check",
    checks_other: "{{count}} checks",
    clean: "clean",
  },
  column: {
    player: "Player",
    score: "Score",
  },
  loading: "Reading the board",
  offline: {
    title: "The leaderboard needs a connection.",
    text: "Your solves sync and show up here once you are online.",
  },
  empty: "No solves yet. Be the first name here.",
} as const;
