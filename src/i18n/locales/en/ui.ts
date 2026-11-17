export default {
  loading: "Loading",
  error: {
    title: "Something tore.",
    retry: "Try again",
    backHome: "Back home",
  },
  notFound: "This sheet is not in the notebook.",
  elsewhere: {
    moved: "Tupu moved to another window",
    open: "Tupu is open in another window",
    body: "Your puzzles live in one database on this device, and only one window can use it at a time.",
    switching: "Switching…",
    useHere: "Use Tupu here",
  },
  pwa: {
    update: "A fresh version is ready. Your progress is saved.",
    reload: "Reload",
    offline: "Offline. Keep playing: your games sync as soon as you are back online.",
    offlineReady: "Ready to play offline. Your games sync whenever you reconnect.",
  },
  // Messages of the shared form schemas, which carry these keys.
  validation: {
    email: "Enter a valid email address.",
    nameRequired: "Pick a name.",
    nameTooLong: "24 characters at most.",
  },
} as const;
