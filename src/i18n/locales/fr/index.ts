import common from "./common.ts";
import shell from "./shell.ts";
import home from "./home.ts";
import play from "./play.ts";
import hints from "./hints.ts";
import archive from "./archive.ts";
import stats from "./stats.ts";
import leaderboard from "./leaderboard.ts";
import replay from "./replay.ts";
import custom from "./custom.ts";
import rules from "./rules.ts";
import tutorial from "./tutorial.ts";
import settings from "./settings.ts";
import login from "./login.ts";
import ui from "./ui.ts";
import email from "./email.ts";
import type { Messages } from "../../messages.ts";
import type source from "../en/index.ts";

export default {
  common,
  shell,
  home,
  play,
  hints,
  archive,
  stats,
  leaderboard,
  replay,
  custom,
  rules,
  tutorial,
  settings,
  login,
  ui,
  email,
} satisfies Messages<typeof source>;
