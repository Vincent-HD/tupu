import { describe, expect, it } from "@effect/vitest";
import { Effect, Random } from "effect";
import { presets } from "../src/domain/difficulty.ts";
import { generatePuzzle } from "../src/domain/generator.ts";
import { givenKnowledge } from "../src/domain/puzzle.ts";
import { nextDeduction, type Knowledge } from "../src/domain/solver.ts";
import { completions } from "./support/brute-force.ts";

const rounds = { tricky: 10, hard: 10, expert: 2 } as const;

// A hint may only use what is on the board, never the stored solution: from
// any correct position a player can reach, every other value for the hinted
// tile must leave the board with no way to finish.
describe("every hint is forced by the visible board", () => {
  it.effect.each(["tricky", "hard", "expert"] as const)("%s", (name) =>
    Effect.gen(function* () {
      for (let index = 0; index < rounds[name]; index++) {
        const puzzle = yield* generatePuzzle({ ...presets[name], seed: `forced-${name}-${index}` });
        const base = givenKnowledge(puzzle);
        const numbers: Array<number | null> = [];
        const colors: Array<number | null> = [];
        for (let cell = 0; cell < base.numbers.length; cell++) {
          const reveal = (yield* Random.next) < 0.2;
          numbers.push(
            base.numbers[cell] ?? (reveal ? (puzzle.solutionNumbers[cell] ?? null) : null),
          );
          colors.push(base.colors[cell] ?? (reveal ? (puzzle.solutionColors[cell] ?? null) : null));
        }
        for (;;) {
          const knowledge: Knowledge = { size: base.size, numbers, colors };
          const step = nextDeduction(knowledge);
          if (!step) break;
          for (let other = 0; other < base.size; other++) {
            if (other === step.value) continue;
            const alternative: Knowledge = {
              ...knowledge,
              numbers: step.layer === "number" ? numbers.with(step.cell, other) : numbers,
              colors: step.layer === "color" ? colors.with(step.cell, other) : colors,
            };
            expect(completions({ knowledge: alternative, limit: 1 }), step.technique).toEqual([]);
          }
          (step.layer === "number" ? numbers : colors)[step.cell] = step.value;
          if (step.partner !== undefined)
            (step.layer === "number" ? colors : numbers)[step.cell] = step.partner;
        }
        expect(numbers).toEqual(puzzle.solutionNumbers);
        expect(colors).toEqual(puzzle.solutionColors);
      }
    }).pipe(Random.withSeed(`forced-${name}`)),
  );
});
