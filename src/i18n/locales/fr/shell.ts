import type { Messages } from "../../messages.ts";
import type source from "../en/shell.ts";

export default {
  home: "Accueil Tupu",
  mainNav: "Principal",
  signIn: "Se connecter",
  nav: {
    play: "Jouer",
    archive: "Archives",
    stats: "Stats",
    leaderboard: "Classement",
    rules: "Comment jouer",
    settings: "Réglages",
  },
  tab: {
    play: "Jouer",
    archive: "Archives",
    stats: "Stats",
    leaderboard: "Classement",
    rules: "Règles",
    settings: "Réglages",
  },
  sync: {
    expired: "Session expirée : reconnecte-toi pour synchroniser",
    offline: "Hors ligne",
    offlinePending_one: "Hors ligne : {{count}} modification en attente",
    offlinePending_other: "Hors ligne : {{count}} modifications en attente",
    syncing: "Synchronisation",
    waiting: "En attente de synchronisation",
    synced: "Toutes les parties sont synchronisées",
  },
  theme: {
    toLight: "Passer au thème clair",
    toDark: "Passer au thème sombre",
  },
  sound: {
    mute: "Couper les sons",
    unmute: "Activer les sons",
  },
  footer: {
    synced:
      "Tes parties sont enregistrées sur cet appareil et se synchronisent avec ton compte dès que tu es en ligne.",
    local:
      "Tes parties sont enregistrées sur cet appareil. Connecte-toi pour les synchroniser et rejoindre les classements.",
    dedication: "Pour Tupu, un très bon chat. 🐾",
  },
} satisfies Messages<typeof source>;
