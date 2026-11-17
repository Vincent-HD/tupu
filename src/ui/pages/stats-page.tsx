import { barY, defineChart } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { createColumnHelper, tableFeatures, useTable } from "@tanstack/react-table";
import type { TFunction } from "i18next";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { type Difficulty } from "../../domain/difficulty.ts";
import { formatDuration } from "../../domain/score.ts";
import type { DifficultyStats, PlayerStats } from "../../services/stats.ts";
import { Card, IconButton, Segmented, SectionTitle } from "../components/ui.tsx";
import { statsQuery } from "../queries.ts";

type T = TFunction<["stats", "common"]>;

export const StatsPage = ({ difficulty }: { difficulty: Difficulty }) => {
  const { t } = useTranslation(["stats", "common"]);
  const stats = useSuspenseQuery(statsQuery).data;
  const navigate = useNavigate();
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-6 flex items-center gap-3">
        <IconButton
          icon="back"
          label={t("common:action.backHome")}
          onClick={() => void navigate({ to: "/" })}
        />
        <SectionTitle kicker={t("kicker")}>{t("title")}</SectionTitle>
      </div>
      <StatsView stats={stats} difficulty={difficulty} />
    </div>
  );
};

const features = tableFeatures({});
const column = createColumnHelper<typeof features, DifficultyStats>();
const durationOrDash = (value: number | null) => (value === null ? "—" : formatDuration(value));
const difficultyColumns = (t: T) =>
  column.columns([
    column.accessor("difficulty", {
      header: t("table.difficulty"),
      cell: (info) => t(`common:difficulty.${info.getValue()}`),
    }),
    column.accessor("solved", { header: t("table.solved") }),
    column.accessor("perfect", { header: t("table.perfect") }),
    column.accessor("bestMs", {
      header: t("table.best"),
      cell: (info) => durationOrDash(info.getValue()),
    }),
    column.accessor("averageMs", {
      header: t("table.average"),
      cell: (info) => durationOrDash(info.getValue()),
    }),
  ]);

const DifficultyTable = ({ rows }: { rows: ReadonlyArray<DifficultyStats> }) => {
  const { t } = useTranslation(["stats", "common"]);
  const data = useMemo(() => [...rows], [rows]);
  const columns = useMemo(() => difficultyColumns(t), [t]);
  const table = useTable({ features, columns, data });
  return (
    <table className="w-full min-w-md text-left">
      <thead>
        {table.getHeaderGroups().map((group) => (
          <tr
            key={group.id}
            className="border-b-[2.5px] border-ink text-xs tracking-wide uppercase"
          >
            {group.headers.map((header) => (
              <th key={header.id} className="py-2">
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
            className="border-b-2 border-dashed border-ink/20 font-bold tabular-nums"
          >
            {row.getAllCells().map((cell, index) => (
              <td key={cell.id} className={index === 0 ? "py-2.5 font-display text-lg" : ""}>
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const wholeNumber = (value: number) => (Number.isInteger(value) ? String(value) : "");

// Only the 1st and the 15th of each month get a tick label.
const tickDate = (isoDate: string, locale: string | undefined) =>
  isoDate.endsWith("-01") || isoDate.endsWith("-15")
    ? new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      })
    : "";

const LastFourWeeksChart = ({ days }: { days: PlayerStats["lastFourWeeks"] }) => {
  const { t, i18n } = useTranslation("stats");
  const locale = i18n.resolvedLanguage;
  const definition = useMemo(() => {
    const rows = days.map((day) => ({ ...day, label: day.date }));
    return defineChart({
      marks: [
        barY(rows, {
          x: "label",
          y: "solved",
          fill: (row) => (row.daily ? "#ffd23f" : "#4ea8ff"),
          inset: 1,
        }),
      ],
      scales: {
        x: {
          scale: () => scaleBand<string>().padding(0.2),
          axis: {
            ticks: {
              format: (value: string) => tickDate(value, locale),
            },
          },
        },
        y: {
          scale: scaleLinear,
          nice: true,
          grid: true,
          axis: { label: t("chart.solvedAxis"), ticks: { count: 4, format: wholeNumber } },
        },
      },
    });
  }, [days, locale, t]);
  return (
    <Chart
      definition={definition}
      height={200}
      initialWidth={640}
      ariaLabel={t("chart.weeksLabel")}
      ariaDescription={t("chart.weeksDescription")}
      className="text-ink"
    />
  );
};

const SolveTimesChart = ({ times }: { times: ReadonlyArray<number> }) => {
  const { t } = useTranslation("stats");
  const definition = useMemo(() => {
    const bucketCount = Math.min(8, Math.max(3, Math.ceil(Math.sqrt(times.length))));
    const min = Math.min(...times);
    const max = Math.max(...times);
    const width = Math.max(1000, (max - min) / bucketCount);
    const rows = Array.from({ length: bucketCount }, (_, index) => {
      const from = min + index * width;
      const last = index === bucketCount - 1;
      return {
        label: formatDuration(from),
        count: times.filter((time) => time >= from && (last || time < from + width)).length,
      };
    });
    return defineChart({
      marks: [barY(rows, { x: "label", y: "count", fill: "#ff9f43", inset: 2 })],
      scales: {
        x: { scale: () => scaleBand<string>().padding(0.15), axis: { label: t("chart.timeAxis") } },
        y: {
          scale: scaleLinear,
          nice: true,
          grid: true,
          axis: { label: t("chart.solvesAxis"), ticks: { count: 4, format: wholeNumber } },
        },
      },
    });
  }, [times, t]);
  return (
    <Chart
      definition={definition}
      height={220}
      initialWidth={640}
      ariaLabel={t("chart.timesLabel")}
      className="text-ink"
    />
  );
};

const StatsView = ({ stats, difficulty }: { stats: PlayerStats; difficulty: Difficulty }) => {
  const { t, i18n } = useTranslation(["stats", "common"]);
  const average = new Intl.NumberFormat(i18n.resolvedLanguage, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const navigate = useNavigate();
  const selected = stats.byDifficulty.find((entry) => entry.difficulty === difficulty);
  const hero: ReadonlyArray<readonly [string, string, string]> = [
    [t("hero.solved"), `${stats.solved}`, "bg-mint"],
    [t("hero.perfect"), `${stats.perfect}`, "bg-marker"],
    [t("hero.streak"), `${stats.currentStreak}`, "bg-tangerine"],
    [t("hero.bestStreak"), `${stats.bestStreak}`, "bg-rose"],
    [t("hero.time"), formatDuration(stats.totalTimeMs), "bg-sky"],
    [t("hero.inProgress"), `${stats.inProgress}`, "bg-lilac"],
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {hero.map(([label, value, tone], index) => (
          <div
            key={label}
            className={`rounded-2xl border-[2.5px] border-ink p-4 shadow-hard ${tone} ${index % 2 ? "rotate-[0.7deg]" : "-rotate-[0.7deg]"}`}
          >
            <p className="text-xs font-bold tracking-widest uppercase">{label}</p>
            <p className="font-display text-3xl font-extrabold tabular-nums">{value}</p>
          </div>
        ))}
      </div>

      <Card className="p-5">
        <p className="font-display text-xl font-extrabold">{t("weeks.title")}</p>
        <p className="mb-3 text-sm text-ink-soft">{t("weeks.description")}</p>
        <LastFourWeeksChart days={stats.lastFourWeeks} />
      </Card>

      <Card className="overflow-x-auto p-5">
        <p className="mb-3 font-display text-xl font-extrabold">{t("byDifficulty")}</p>
        <DifficultyTable rows={stats.byDifficulty} />
        <p className="mt-4 text-sm text-ink-soft">
          {t("customSolved", { count: stats.custom })}{" "}
          {t("averages", {
            hints: average.format(stats.averageHints),
            checks: average.format(stats.averageChecks),
          })}
        </p>
      </Card>

      <Card className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-xl font-extrabold">{t("solveTimes")}</p>
          <Segmented
            label={t("table.difficulty")}
            value={difficulty}
            onChange={(next) =>
              void navigate({ to: "/stats", search: { difficulty: next }, replace: true })
            }
            options={stats.byDifficulty.map((entry) => ({
              value: entry.difficulty,
              label: t(`common:difficulty.${entry.difficulty}`),
            }))}
          />
        </div>
        {selected && selected.times.length > 0 ? (
          <SolveTimesChart times={selected.times} />
        ) : (
          <p className="py-8 text-center font-bold text-ink-soft">{t("noSolves")}</p>
        )}
      </Card>
    </div>
  );
};
