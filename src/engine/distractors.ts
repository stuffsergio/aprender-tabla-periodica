import { ALL_SYMBOLS, BY_SYMBOL } from "../data/elements";
import { shuffle, type Rng } from "./random";

export interface DistractorContext {
  /** Elements of the current lesson. */
  lessonElements: string[];
  /** Elements seen so far (current and previous lessons). */
  known: string[];
  /** Whether elements the student has not seen yet may be used as a last resort. */
  allowUnknown: boolean;
}

export function getDistractors(symbol: string, ctx: DistractorContext, rng: Rng, n = 3): string[] {
  const known = new Set(ctx.known);
  const confusable = BY_SYMBOL[symbol].confusableWith.filter((s) => known.has(s));
  const pools = [
    shuffle(confusable, rng),
    shuffle(ctx.lessonElements, rng),
    shuffle(ctx.known, rng),
    ctx.allowUnknown ? shuffle(ALL_SYMBOLS, rng) : [],
  ];
  const result: string[] = [];
  for (const pool of pools) {
    for (const s of pool) {
      if (result.length >= n) return result;
      if (s !== symbol && !result.includes(s)) result.push(s);
    }
  }
  return result;
}
