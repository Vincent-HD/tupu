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
    ? t(`hints:line.${step.line.kind}`, { index: step.line.index + 1 })
    : t("hints:line.none");
  const Line = step.line
    ? t(`hints:lineStart.${step.line.kind}`, { index: step.line.index + 1 })
    : t("hints:lineStart.none");
  const across = t(`hints:across.${step.line?.kind === "column" ? "row" : "column"}`);
  const params = { value, line, Line, across };
  switch (step.technique) {
    case "last-in-line":
      return {
        title: t("hints:lastInLine.title"),
        body: t(`hints:lastInLine.body_${layer}`, params),
      };
    case "hidden-single":
      return {
        title: t("hints:hiddenSingle.title"),
        body: t(`hints:hiddenSingle.body_${layer}`, params),
      };
    case "naked-single":
      return {
        title: t("hints:nakedSingle.title"),
        body: t(`hints:nakedSingle.body_${layer}`, params),
      };
    case "pair-exclusion":
      return {
        title: t("hints:pairExclusion.title"),
        body:
          step.holding === undefined
            ? t(`hints:pairExclusion.body_${layer}`, params)
            : t(`hints:pairExclusion.held_${layer}`, {
                ...params,
                holding: valueName(t, layer === "number" ? "color" : "number", step.holding),
              }),
      };
    case "pair-hidden-single":
      return {
        title: t("hints:pairHiddenSingle.title"),
        body: t(`hints:pairHiddenSingle.body_${layer}`, params),
      };
    case "only-place-for-pair":
      return {
        title: t("hints:onlyPlaceForPair.title"),
        body: t("hints:onlyPlaceForPair.body", {
          pair:
            layer === "number"
              ? pairName(t, step.value, step.partner ?? 0)
              : pairName(t, step.partner ?? 0, step.value),
        }),
      };
    case "deep-candidates":
      return {
        title: t("hints:deepCandidates.title"),
        body: t("hints:deepCandidates.body", params),
      };
  }
};
