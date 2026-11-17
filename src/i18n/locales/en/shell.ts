export default {
  home: "Tupu home",
  mainNav: "Main",
  signIn: "Sign in",
  nav: {
    play: "Play",
    archive: "Archive",
    stats: "Stats",
    leaderboard: "Leaderboard",
    rules: "How to play",
    settings: "Settings",
  },
  // One short word each for the phone tab bar.
  tab: {
    play: "Play",
    archive: "Archive",
    stats: "Stats",
    leaderboard: "Leaderboard",
    rules: "How",
    settings: "Settings",
  },
  sync: {
    expired: "Session expired: sign in again to sync",
    offline: "Offline",
    offlinePending_one: "Offline: {{count}} change waiting",
    offlinePending_other: "Offline: {{count}} changes waiting",
    syncing: "Syncing",
    waiting: "Waiting to sync",
    synced: "All games synced",
  },
  theme: {
    toLight: "Switch to the light theme",
    toDark: "Switch to the dark theme",
  },
  sound: {
    mute: "Mute sounds",
    unmute: "Turn sounds on",
  },
  footer: {
    synced: "Your games live on this device and sync to your account whenever you are online.",
    local: "Your games live on this device. Sign in to sync them and join the leaderboards.",
    dedication: "For Tupu, a very good cat. 🐾",
  },
} as const;
