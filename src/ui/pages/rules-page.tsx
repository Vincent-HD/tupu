import type { ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Icon } from "../components/icons.tsx";
import { MiniBoard } from "../components/mini-board.tsx";
import { Card, SectionTitle } from "../components/ui.tsx";
import { Link } from "@tanstack/react-router";

const Rule = ({
  index,
  title,
  children,
  example,
}: {
  index: number;
  title: string;
  children: ReactNode;
  example: ReactNode;
}) => (
  <Card
    className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-center"
    tilt={index % 2 ? "right" : "left"}
  >
    <div>
      <p className="font-display text-5xl font-extrabold text-ink/15">{index}</p>
      <p className="-mt-3 font-display text-2xl font-extrabold">{title}</p>
      <p className="mt-2 leading-relaxed">{children}</p>
    </div>
    <div className="w-56">{example}</div>
  </Card>
);

export const RulesPage = () => {
  const { t } = useTranslation(["rules", "common"]);
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <Link
          to="/"
          aria-label={t("common:action.backHome")}
          className="press inline-flex size-11 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-card text-xl shadow-hard"
        >
          <Icon name="back" />
        </Link>
        <SectionTitle kicker={t("kicker")}>{t("title")}</SectionTitle>
      </div>
      <p className="mb-6 text-lg">
        <Trans t={t} i18nKey="intro" components={{ b: <strong /> }} />
      </p>
      <div className="flex flex-col gap-6">
        <Rule
          index={1}
          title={t("rule.numbers.title")}
          example={
            <MiniBoard
              columns={4}
              tiles={[0, 1, 2, 3].map((number) => ({ number, color: null }))}
            />
          }
        >
          {t("rule.numbers.body")}
        </Rule>
        <Rule
          index={2}
          title={t("rule.colors.title")}
          example={
            <MiniBoard columns={4} tiles={[2, 0, 3, 1].map((color) => ({ number: null, color }))} />
          }
        >
          {t("rule.colors.body")}
        </Rule>
        <Rule
          index={3}
          title={t("rule.pairs.title")}
          example={
            <MiniBoard
              columns={4}
              tiles={[
                { number: 0, color: 2 },
                { number: 1, color: 0 },
                { number: 2, color: 3 },
                { number: 0, color: 2, marks: ["conflict"] },
              ]}
            />
          }
        >
          {t("rule.pairs.body")}
        </Rule>
      </div>

      <SectionTitle kicker={t("clues.kicker")}>{t("clues.title")}</SectionTitle>
      <Card className="mb-10 grid gap-4 p-5 sm:grid-cols-3">
        {[
          {
            tile: { number: 2, color: null, givenNumber: true },
            text: t("clues.number"),
          },
          {
            tile: { number: null, color: 1, givenColor: true },
            text: t("clues.color"),
          },
          {
            tile: { number: 3, color: 3, givenNumber: true, givenColor: true },
            text: t("clues.both"),
          },
        ].map((entry) => (
          <div key={entry.text} className="flex items-center gap-3">
            <div className="w-16 shrink-0">
              <MiniBoard columns={1} tiles={[entry.tile]} className="max-w-16" />
            </div>
            <p className="text-sm font-bold">{entry.text}</p>
          </div>
        ))}
      </Card>

      <SectionTitle kicker={t("levels.kicker")}>{t("levels.title")}</SectionTitle>
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {([1, 2, 3, 4] as const).map((level) => (
          <Card key={level} className="p-4">
            <p className="font-display text-lg font-extrabold">
              {t("levels.heading", { level, name: t(`common:level.${level}`) })}
            </p>
            <p className="mt-1 text-sm">{t(`common:levelDescription.${level}`)}</p>
            <p className="mt-2 text-sm text-ink-soft">{t(`levels.tip.${level}`)}</p>
          </Card>
        ))}
      </div>

      <SectionTitle kicker={t("tools.kicker")}>{t("tools.title")}</SectionTitle>
      <Card className="ruled mb-10 p-5">
        <ul className="flex flex-col gap-3">
          {tools.map((icon) => (
            <li key={icon} className="flex items-start gap-3">
              <Icon name={icon} className="mt-0.5 shrink-0 text-xl" />
              <span>{t(`tools.${icon}`)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card tone="lilac" className="mb-10 p-5">
        <p className="font-display text-xl font-extrabold">{t("euler.title")}</p>
        <p className="mt-2">{t("euler.body")}</p>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/tutorial"
          className="press inline-flex h-14 items-center gap-2.5 rounded-2xl border-[2.5px] border-ink bg-ink px-6 text-lg font-bold text-paper shadow-hard"
        >
          <Icon name="sparkle" /> {t("tutorial")}
        </Link>
        <Link
          to="/"
          className="press inline-flex h-14 items-center gap-2.5 rounded-2xl border-[2.5px] border-ink bg-card px-6 text-lg font-bold shadow-hard"
        >
          <Icon name="play" /> {t("start")}
        </Link>
      </div>
    </div>
  );
};

const tools = ["bulb", "check", "grid", "scan", "undo", "keyboard", "film"] as const;
