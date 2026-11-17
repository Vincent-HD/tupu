import type { TFunction } from "i18next";
import { colorAt } from "./palette.ts";
import type { Deduction, Layer } from "./solver.ts";

// Hint text is written by the caller's translator, so the domain stays free of
// any global language state.
export type HintTranslator = TFunction<["hints", "common"]>;

const valueName = (t: HintTranslator, layer: Layer, value: number) =>
  layer === "number" ? `${value + 1}` : t(`common:colorInline.${colorAt(value).id}`);

export const pairName = (t: HintTranslator, number: number, color: number) =>
  t("common:pair", { color: t(`common:colorInline.${colorAt(color).id}`), number: number + 1 });

// The reasons a hint relies on are outlined on the board, so the text points at them.
export const explain = (
  t: HintTranslator,
  step: Deduction,
): { readonly title: string; readonly body: string } => {
  const layer = step.layer;
  const value = valueName(t, layer, step.value);
  const line = step.line
    ? t(`line.${step.line.kind}`, { index: step.line.index + 1 })
    : t("line.none");
  const Line = step.line
    ? t(`lineStart.${step.line.kind}`, { index: step.line.index + 1 })
    : t("lineStart.none");
  const across = t(`across.${step.line?.kind === "column" ? "row" : "column"}`);
  const params = { value, line, Line, across };
  switch (step.technique) {
    case "last-in-line":
      return { title: t("lastInLine.title"), body: t(`lastInLine.body_${layer}`, params) };
    case "hidden-single":
      return { title: t("hiddenSingle.title"), body: t(`hiddenSingle.body_${layer}`, params) };
    case "naked-single":
      return { title: t("nakedSingle.title"), body: t(`nakedSingle.body_${layer}`, params) };
    case "pair-exclusion":
      return {
        title: t("pairExclusion.title"),
        body:
          step.holding === undefined
            ? t(`pairExclusion.body_${layer}`, params)
            : t(`pairExclusion.held_${layer}`, {
                ...params,
                holding: valueName(t, layer === "number" ? "color" : "number", step.holding),
              }),
      };
    case "pair-hidden-single":
      return {
        title: t("pairHiddenSingle.title"),
        body: t(`pairHiddenSingle.body_${layer}`, params),
      };
    case "only-place-for-pair":
      return {
        title: t("onlyPlaceForPair.title"),
        body: t("onlyPlaceForPair.body", {
          pair:
            layer === "number"
              ? pairName(t, step.value, step.partner ?? 0)
              : pairName(t, step.partner ?? 0, step.value),
        }),
      };
    case "deep-candidates":
      return { title: t("deepCandidates.title"), body: t("deepCandidates.body", params) };
  }
};
