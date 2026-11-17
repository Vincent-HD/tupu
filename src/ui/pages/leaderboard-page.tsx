import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { createColumnHelper, tableFeatures, useTable } from "@tanstack/react-table";
import type { TFunction } from "i18next";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { formatShortDate, shiftDate, weekdayOf } from "../../domain/calendar.ts";
import { asLevel, dailyDifficulty, difficulties } from "../../domain/difficulty.ts";
import { checkPenaltyMs, formatDuration, hintPenaltyMs } from "../../domain/score.ts";
import type { LeaderboardEntry } from "../../api/rpc.ts";
import { Button, Card, Chip, IconButton, SectionTitle, Spinner } from "../components/ui.tsx";
import { useSound } from "../hooks/use-sound.ts";
import {
  accountQuery,
  categoryKey,
  customCategoriesQuery,
  leaderboardQuery,
  todayQuery,
} from "../queries.ts";

const medals = ["bg-marker", "bg-paper-deep", "bg-tangerine"];

const dailyPrefix = "daily:";

type T = TFunction<["leaderboard", "common"]>;

export const LeaderboardPage = (props: { readonly board: string | undefined }) => {
  const { t } = useTranslation(["leaderboard", "common"]);
  const today = useSuspenseQuery(todayQuery).data;
  const custom = useSuspenseQuery(customCategoriesQuery).data;
  const account = useQuery(accountQuery).data;
  const navigate = useNavigate();
  const play = useSound();
  const board = props.board ?? `${dailyPrefix}${today.date}`;
  const dailyDate = board.startsWith(dailyPrefix) ? board.slice(dailyPrefix.length) : null;
  const show = (key: string) =>
    void navigate({ to: "/leaderboard", search: { board: key }, replace: true });
  const tabs = [
    { key: `${dailyPrefix}${dailyDate ?? today.date}`, label: t("tabs.daily") },
    ...difficulties.map((difficulty) => ({
      key: categoryKey({ kind: "difficulty", difficulty }),
      label: t(`common:difficulty.${difficulty}`),
    })),
    ...custom.map((category) => ({
      key: categoryKey({ kind: "custom", size: category.size, level: category.level }),
      label: t("common:sizeLevel", {
        size: category.size,
        level: t(`common:level.${asLevel(category.level)}`),
      }),
    })),
  ];
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-6 flex items-center gap-3">
        <IconButton
          icon="back"
          label={t("common:action.backHome")}
          onClick={() => void navigate({ to: "/" })}
        />
        <SectionTitle kicker={t("kicker")}>{t("title")}</SectionTitle>
      </div>
      {account === null ? (
        <Card className="ruled p-10 text-center">
          <p className="font-display text-xl font-extrabold">{t("account.title")}</p>
          <p className="mt-2 text-ink-soft">{t("account.text")}</p>
          <Button
            tone="marker"
            icon="user"
            className="mt-5"
            onClick={() => void navigate({ to: "/login" })}
          >
            {t("account.signIn")}
          </Button>
        </Card>
      ) : (
        <>
          <div
            className="my-5 flex gap-2 overflow-x-auto pt-1 pb-3 pl-1"
            role="tablist"
            aria-label={t("tabs.label")}
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={tab.key === board}
                data-pressed={tab.key === board}
                onClick={() => {
                  play("tap");
                  show(tab.key);
                }}
                className={`press shrink-0 cursor-pointer rounded-xl border-[2.5px] border-ink px-3 py-2 font-bold whitespace-nowrap shadow-hard-sm ${tab.key === board ? "bg-marker" : "bg-card"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {dailyDate !== null && (
            <DayPicker
              date={dailyDate}
              today={today.date}
              onChange={(date) => show(`${dailyPrefix}${date}`)}
            />
          )}
          <Board board={board} daily={dailyDate !== null} />
          <p className="mt-4 text-sm text-ink-soft">
            {dailyDate === null ? t("explain.category") : t("explain.daily")}{" "}
            {t("explain.score", {
              hint: formatDuration(hintPenaltyMs),
              check: formatDuration(checkPenaltyMs),
            })}
          </p>
        </>
      )}
    </div>
  );
};

// Picks which day's daily puzzle the board shows; days after today have none yet.
const DayPicker = (props: {
  readonly date: string;
  readonly today: string;
  readonly onChange: (date: string) => void;
}) => {
  const { t } = useTranslation(["leaderboard", "common"]);
  const difficulty = dailyDifficulty(weekdayOf(props.date));
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <IconButton
        icon="chevronLeft"
        label={t("day.previous")}
        onClick={() => props.onChange(shiftDate(props.date, -1))}
      />
      <input
        type="date"
        aria-label={t("day.pick")}
        value={props.date}
        max={props.today}
        onChange={(event) => {
          const date = event.target.value;
          if (date !== "" && date <= props.today) props.onChange(date);
        }}
        className="h-11 rounded-xl border-[2.5px] border-ink bg-card px-3 font-bold shadow-hard-sm outline-none focus-visible:ring-4 focus-visible:ring-marker"
      />
      <IconButton
        icon="chevronRight"
        label={t("day.next")}
        disabled={props.date >= props.today}
        onClick={() => props.onChange(shiftDate(props.date, 1))}
      />
      {props.date !== props.today && (
        <Button size="sm" onClick={() => props.onChange(props.today)}>
          {t("day.today")}
        </Button>
      )}
      <Chip tone="marker">{t(`common:difficulty.${difficulty}`)}</Chip>
    </div>
  );
};

// Which puzzle a solve was: on a daily board they are all the same, elsewhere
// the daily of a given day or a random puzzle.
const puzzleLabel = (entry: LeaderboardEntry, t: T, locale: string | undefined) => {
  if (entry.dailyDate !== null)
    return t("entry.daily", { date: formatShortDate(entry.dailyDate, locale) });
  return entry.mode === "custom" ? t("entry.custom") : t("entry.random");
};

const features = tableFeatures({});
const column = createColumnHelper<typeof features, LeaderboardEntry>();
const details = (entry: LeaderboardEntry, daily: boolean, t: T, locale: string | undefined) =>
  [
    daily ? "" : puzzleLabel(entry, t, locale),
    t("entry.solvedOn", { date: new Date(entry.completedAt).toLocaleDateString(locale) }),
    t("entry.raw", { time: formatDuration(entry.elapsedMs) }),
    entry.hints ? t("entry.hints", { count: entry.hints }) : "",
    entry.checks ? t("entry.checks", { count: entry.checks }) : "",
  ]
    .filter(Boolean)
    .join(" · ");

const columnsFor = (daily: boolean, t: T, locale: string | undefined) =>
  column.columns([
    column.display({
      id: "rank",
      header: "#",
      cell: (info) => (
        <span
          className={`flex size-10 items-center justify-center rounded-full border-[2.5px] border-ink font-display text-lg font-extrabold ${medals[info.row.index] ?? "bg-card"}`}
        >
          {info.row.index + 1}
        </span>
      ),
    }),
    column.accessor("name", {
      header: t("column.player"),
      cell: (info) => (
        <span className="block min-w-0">
          <span className="block truncate font-display text-lg font-extrabold">
            {info.getValue()}
          </span>
          <span className="block text-xs font-bold text-ink-soft">
            {details(info.row.original, daily, t, locale)}
          </span>
        </span>
      ),
    }),
    column.display({
      id: "clean",
      header: "",
      cell: (info) =>
        info.row.original.hints === 0 && info.row.original.checks === 0 ? (
          <Chip tone="mint">{t("entry.clean")}</Chip>
        ) : null,
    }),
    column.accessor("scoreMs", {
      header: t("column.score"),
      cell: (info) => (
        <span className="font-display text-2xl font-extrabold tabular-nums">
          {formatDuration(info.getValue())}
        </span>
      ),
    }),
  ]);

const Board = ({ board, daily }: { board: string; daily: boolean }) => {
  const { t, i18n } = useTranslation(["leaderboard", "common"]);
  const locale = i18n.resolvedLanguage;
  const entries = useQuery(leaderboardQuery(board));
  const account = useQuery(accountQuery).data;
  const data = useMemo(() => [...(entries.data ?? [])], [entries.data]);
  const columns = useMemo(() => columnsFor(daily, t, locale), [daily, t, locale]);
  const table = useTable({ features, columns, data });
  if (entries.isPending) return <Spinner label={t("loading")} />;
  if (entries.isError)
    return (
      <Card className="ruled p-10 text-center">
        <p className="font-display text-xl font-extrabold">{t("offline.title")}</p>
        <p className="mt-2 text-ink-soft">{t("offline.text")}</p>
      </Card>
    );
  return (
    <Card className="ruled overflow-hidden">
      {data.length === 0 ? (
        <p className="p-10 text-center font-display text-xl font-extrabold">{t("empty")}</p>
      ) : (
        <table className="w-full">
          <thead className="sr-only">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th key={header.id}>
                    {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={`border-b-2 border-dashed border-ink/20 last:border-0 ${row.original.accountId === account?.id ? "bg-marker/25" : ""}`}
              >
                {row.getAllCells().map((cell, index) => (
                  <td
                    key={cell.id}
                    className={`px-2 py-3 first:pl-4 last:pr-4 ${index === 1 ? "w-full max-w-0" : "whitespace-nowrap"}`}
                  >
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
};
