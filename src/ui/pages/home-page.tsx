import { useMutation, useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { formatLongDate, formatShortDate } from "../../domain/calendar.ts";
import {
  asDifficulty,
  asLevel,
  difficulties,
  presets,
  type Difficulty,
} from "../../domain/difficulty.ts";
import { formatDuration } from "../../domain/score.ts";
import type { GameSummary, StartGame } from "../../services/games.ts";
import { actions, dailiesQuery, inProgressQuery, statsQuery, todayQuery } from "../queries.ts";
import { Icon, type IconName } from "../components/icons.tsx";
import {
  Button,
  Card,
  Chip,
  IconButton,
  SectionTitle,
  toneClasses,
  type Tone,
} from "../components/ui.tsx";
import { useSound } from "../hooks/use-sound.ts";

const difficultyTone: Readonly<Record<Difficulty, Tone>> = {
  easy: "mint",
  medium: "sky",
  tricky: "tangerine",
  hard: "rose",
  expert: "lilac",
};

export const HomePage = () => {
  const { t } = useTranslation(["home", "common"]);
  const today = useSuspenseQuery(todayQuery).data;
  const play = useSound();
  const navigate = useNavigate();
  const start = useMutation({
    mutationFn: (input: { readonly key: string; readonly game: StartGame }) =>
      actions.startGame(input.game),
    onMutate: () => play("page"),
    onSuccess: (gameId) => navigate({ to: "/play/$gameId", params: { gameId } }),
  });
  const starting = start.isPending ? start.variables.key : null;
  const launch = (key: string, game: StartGame) => start.mutate({ key, game });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <section className="grid gap-6 md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold tracking-[0.25em] text-ink-soft uppercase">
            {t("hero.kicker")}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
            {t("hero.line1")}
            <br />
            {t("hero.line2")}
            <br />
            <span className="relative inline-block">
              <span className="absolute inset-x-0 bottom-1 h-4 -rotate-1 bg-marker" />
              <span className="relative">{t("hero.line3")}</span>
            </span>
          </h1>
          <p className="mt-4 max-w-md text-base text-ink-soft sm:text-lg">{t("hero.body")}</p>
        </div>
        <DailyCard
          date={today.date}
          difficulty={today.difficulty}
          busy={starting === "daily"}
          onPlay={() => launch("daily", { mode: "daily", date: today.date })}
        />
      </section>

      <ContinueSection />

      <section>
        <SectionTitle kicker={t("quick.kicker")}>{t("quick.title")}</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {difficulties.map((difficulty, index) => (
            <button
              key={difficulty}
              type="button"
              disabled={starting !== null}
              onClick={() => launch(difficulty, { mode: "quick", difficulty })}
              className={`press group relative flex cursor-pointer flex-col items-start rounded-2xl border-[2.5px] border-ink p-4 text-left shadow-hard ${toneClasses[difficultyTone[difficulty]]} ${index % 2 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"}`}
            >
              <span className="flex w-full items-center justify-between">
                <span className="font-display text-2xl font-extrabold">
                  {t(`common:difficulty.${difficulty}`)}
                </span>
                <span className="rounded-md border-2 border-ink bg-card px-1.5 text-sm font-bold">
                  {presets[difficulty].size}×{presets[difficulty].size}
                </span>
              </span>
              <span className="mt-2 text-sm leading-snug">{t(`blurb.${difficulty}`)}</span>
              <span className="mt-3 text-xs font-bold tracking-wide uppercase opacity-70">
                {t(`common:level.${presets[difficulty].level}`)}
              </span>
              {starting === difficulty && (
                <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-card/80 font-bold">
                  {t("shuffling")}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NavCard
          to="/custom"
          icon="sliders"
          tone="marker"
          title={t("cards.custom.title")}
          text={t("cards.custom.text")}
        />
        <NavCard
          to="/archive"
          icon="calendar"
          tone="sky"
          title={t("cards.archive.title")}
          text={t("cards.archive.text")}
        />
        <NavCard
          to="/tutorial"
          icon="sparkle"
          tone="mint"
          title={t("cards.tutorial.title")}
          text={t("cards.tutorial.text")}
        />
        <NavCard
          to="/stats"
          icon="chart"
          tone="lilac"
          title={t("cards.stats.title")}
          text={t("cards.stats.text")}
        />
        <NavCard
          to="/leaderboard"
          icon="trophy"
          tone="tangerine"
          title={t("cards.leaderboard.title")}
          text={t("cards.leaderboard.text")}
        />
        <NavCard
          to="/rules"
          icon="book"
          tone="rose"
          title={t("cards.rules.title")}
          text={t("cards.rules.text")}
        />
      </section>

      <StatsStrip />
    </div>
  );
};

const DailyCard = ({
  date,
  difficulty,
  busy,
  onPlay,
}: {
  date: string;
  difficulty: Difficulty;
  busy: boolean;
  onPlay: () => void;
}) => {
  const { t, i18n } = useTranslation(["home", "common"]);
  const entries = useQuery(dailiesQuery({ from: date, to: date })).data ?? [];
  const solved = entries.filter((game) => game.status === "solved");
  const best = solved.reduce<GameSummary | undefined>(
    (current, game) =>
      current === undefined || game.elapsed_ms < current.elapsed_ms ? game : current,
    undefined,
  );
  const playing = entries.find((game) => game.status === "playing");
  return (
    <Card tone="paper" tilt="right" className="ruled flex flex-col p-6">
      <span className="tape -top-3 right-8" />
      <p className="text-sm font-bold tracking-[0.2em] text-ink-soft uppercase">
        {t("daily.kicker")}
      </p>
      <p className="mt-1 font-display text-3xl font-extrabold">
        {formatLongDate(date, i18n.resolvedLanguage)}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip tone={difficultyTone[difficulty]}>{t(`common:difficulty.${difficulty}`)}</Chip>
        <Chip>
          {presets[difficulty].size}×{presets[difficulty].size}
        </Chip>
        {best && (
          <Chip tone="mint">{t("daily.solved", { time: formatDuration(best.elapsed_ms) })}</Chip>
        )}
      </div>
      <div className="mt-auto pt-6">
        <Button
          tone="ink"
          size="lg"
          icon="play"
          disabled={busy}
          onClick={onPlay}
          className="w-full"
        >
          {busy
            ? t("shuffling")
            : playing
              ? t("continue")
              : best
                ? t("daily.seeSolve")
                : t("daily.play")}
        </Button>
      </div>
    </Card>
  );
};

const ContinueSection = () => {
  const { t, i18n } = useTranslation(["home", "common"]);
  const games = useSuspenseQuery(inProgressQuery).data;
  const remove = useMutation({ mutationFn: actions.removeGame });
  if (games.length === 0) return null;
  return (
    <section>
      <SectionTitle kicker={t("unfinished.kicker")}>{t("unfinished.title")}</SectionTitle>
      <div className="flex gap-4 overflow-x-auto pt-1 pr-2 pb-3 pl-1">
        {games.slice(0, 8).map((game) => (
          <Card key={game.id} className="flex w-60 shrink-0 flex-col gap-2 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-extrabold">
                  {game.mode === "daily"
                    ? t("unfinished.daily", {
                        date: formatShortDate(game.daily_date ?? "", i18n.resolvedLanguage),
                      })
                    : game.mode === "quick"
                      ? t("quick.title")
                      : t("unfinished.custom")}
                </p>
                <p className="text-sm text-ink-soft">
                  {t("unfinished.summary", {
                    label: labelFor(game, t),
                    size: game.size,
                    time: formatDuration(game.elapsed_ms),
                  })}
                </p>
              </div>
              <IconButton
                icon="trash"
                label={t("unfinished.discard")}
                className="size-9 text-base"
                onClick={() => remove.mutate(game.id)}
              />
            </div>
            <Link
              to="/play/$gameId"
              params={{ gameId: game.id }}
              className="press inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border-[2.5px] border-ink bg-marker px-3 text-sm font-bold shadow-hard"
            >
              <Icon name="play" /> {t("continue")}
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
};

type NavPath = "/custom" | "/archive" | "/tutorial" | "/stats" | "/leaderboard" | "/rules";

const NavCard = ({
  to,
  icon,
  tone,
  title,
  text,
}: {
  to: NavPath;
  icon: IconName;
  tone: Tone;
  title: string;
  text: string;
}) => (
  <Link
    to={to}
    className="press flex items-start gap-4 rounded-2xl border-[2.5px] border-ink bg-card p-4 shadow-hard"
  >
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink text-2xl ${toneClasses[tone]}`}
    >
      <Icon name={icon} />
    </span>
    <span>
      <span className="block font-display text-xl font-extrabold">{title}</span>
      <span className="block text-sm text-ink-soft">{text}</span>
    </span>
  </Link>
);

const StatsStrip = () => {
  const { t } = useTranslation(["home", "common"]);
  const stats = useQuery(statsQuery).data;
  if (!stats || stats.solved === 0) return null;
  return (
    <Link
      to="/stats"
      className="press grid grid-cols-2 gap-3 rounded-2xl border-[2.5px] border-ink bg-ink p-4 text-paper shadow-hard sm:grid-cols-4"
    >
      {[
        [t("strip.solved"), `${stats.solved}`],
        [t("strip.perfect"), `${stats.perfect}`],
        [t("strip.streak"), `${stats.currentStreak}`],
        [t("strip.time"), formatDuration(stats.totalTimeMs)],
      ].map(([label, value]) => (
        <div key={label}>
          <p className="text-xs font-bold tracking-widest uppercase opacity-70">{label}</p>
          <p className="font-display text-3xl font-extrabold tabular-nums">{value}</p>
        </div>
      ))}
    </Link>
  );
};

const labelFor = (game: GameSummary, t: TFunction<["home", "common"]>) => {
  const difficulty = asDifficulty(game.difficulty);
  return difficulty
    ? t(`common:difficulty.${difficulty}`)
    : t(`common:level.${asLevel(game.level)}`);
};
