// Every language ships in the bundle so the app reads the same offline.
import en_common from "./locales/en/common.json" with { type: "json" };
import en_shell from "./locales/en/shell.json" with { type: "json" };
import en_home from "./locales/en/home.json" with { type: "json" };
import en_play from "./locales/en/play.json" with { type: "json" };
import en_hints from "./locales/en/hints.json" with { type: "json" };
import en_archive from "./locales/en/archive.json" with { type: "json" };
import en_stats from "./locales/en/stats.json" with { type: "json" };
import en_leaderboard from "./locales/en/leaderboard.json" with { type: "json" };
import en_replay from "./locales/en/replay.json" with { type: "json" };
import en_custom from "./locales/en/custom.json" with { type: "json" };
import en_rules from "./locales/en/rules.json" with { type: "json" };
import en_tutorial from "./locales/en/tutorial.json" with { type: "json" };
import en_settings from "./locales/en/settings.json" with { type: "json" };
import en_login from "./locales/en/login.json" with { type: "json" };
import en_ui from "./locales/en/ui.json" with { type: "json" };
import en_email from "./locales/en/email.json" with { type: "json" };
import fr_common from "./locales/fr/common.json" with { type: "json" };
import fr_shell from "./locales/fr/shell.json" with { type: "json" };
import fr_home from "./locales/fr/home.json" with { type: "json" };
import fr_play from "./locales/fr/play.json" with { type: "json" };
import fr_hints from "./locales/fr/hints.json" with { type: "json" };
import fr_archive from "./locales/fr/archive.json" with { type: "json" };
import fr_stats from "./locales/fr/stats.json" with { type: "json" };
import fr_leaderboard from "./locales/fr/leaderboard.json" with { type: "json" };
import fr_replay from "./locales/fr/replay.json" with { type: "json" };
import fr_custom from "./locales/fr/custom.json" with { type: "json" };
import fr_rules from "./locales/fr/rules.json" with { type: "json" };
import fr_tutorial from "./locales/fr/tutorial.json" with { type: "json" };
import fr_settings from "./locales/fr/settings.json" with { type: "json" };
import fr_login from "./locales/fr/login.json" with { type: "json" };
import fr_ui from "./locales/fr/ui.json" with { type: "json" };
import fr_email from "./locales/fr/email.json" with { type: "json" };
import es_common from "./locales/es/common.json" with { type: "json" };
import es_shell from "./locales/es/shell.json" with { type: "json" };
import es_home from "./locales/es/home.json" with { type: "json" };
import es_play from "./locales/es/play.json" with { type: "json" };
import es_hints from "./locales/es/hints.json" with { type: "json" };
import es_archive from "./locales/es/archive.json" with { type: "json" };
import es_stats from "./locales/es/stats.json" with { type: "json" };
import es_leaderboard from "./locales/es/leaderboard.json" with { type: "json" };
import es_replay from "./locales/es/replay.json" with { type: "json" };
import es_custom from "./locales/es/custom.json" with { type: "json" };
import es_rules from "./locales/es/rules.json" with { type: "json" };
import es_tutorial from "./locales/es/tutorial.json" with { type: "json" };
import es_settings from "./locales/es/settings.json" with { type: "json" };
import es_login from "./locales/es/login.json" with { type: "json" };
import es_ui from "./locales/es/ui.json" with { type: "json" };
import es_email from "./locales/es/email.json" with { type: "json" };
import type { Language } from "./languages.ts";

export const namespaces = [
  "common",
  "shell",
  "home",
  "play",
  "hints",
  "archive",
  "stats",
  "leaderboard",
  "replay",
  "custom",
  "rules",
  "tutorial",
  "settings",
  "login",
  "ui",
  "email",
] as const;

export const resources = {
  en: {
    common: en_common,
    shell: en_shell,
    home: en_home,
    play: en_play,
    hints: en_hints,
    archive: en_archive,
    stats: en_stats,
    leaderboard: en_leaderboard,
    replay: en_replay,
    custom: en_custom,
    rules: en_rules,
    tutorial: en_tutorial,
    settings: en_settings,
    login: en_login,
    ui: en_ui,
    email: en_email,
  },
  fr: {
    common: fr_common,
    shell: fr_shell,
    home: fr_home,
    play: fr_play,
    hints: fr_hints,
    archive: fr_archive,
    stats: fr_stats,
    leaderboard: fr_leaderboard,
    replay: fr_replay,
    custom: fr_custom,
    rules: fr_rules,
    tutorial: fr_tutorial,
    settings: fr_settings,
    login: fr_login,
    ui: fr_ui,
    email: fr_email,
  },
  es: {
    common: es_common,
    shell: es_shell,
    home: es_home,
    play: es_play,
    hints: es_hints,
    archive: es_archive,
    stats: es_stats,
    leaderboard: es_leaderboard,
    replay: es_replay,
    custom: es_custom,
    rules: es_rules,
    tutorial: es_tutorial,
    settings: es_settings,
    login: es_login,
    ui: es_ui,
    email: es_email,
  },
} satisfies Record<Language, Record<(typeof namespaces)[number], unknown>>;
