import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { AnswerStatus, BuildSymbolQ } from "../../engine/types";

interface Props {
  question: BuildSymbolQ;
  onChange: (value: string) => void;
  result: AnswerStatus | null;
}

export function BuildSymbol({ question, onChange, result }: Props) {
  const reduce = useReducedMotion();
  const [chosen, setChosen] = useState<number[]>([]);
  const locked = result !== null;

  const update = (next: number[]) => {
    setChosen(next);
    onChange(next.map((i) => question.tiles[i]).join(""));
  };

  const slotStyle =
    result === "correct"
      ? "border-correct bg-correct-soft"
      : result
        ? "border-wrong bg-wrong-soft"
        : "border-line bg-surface";

  return (
    <div className="flex flex-col items-center gap-8">
      <div className={`flex h-24 min-w-40 items-center justify-center gap-1 rounded-2xl border-2 border-dashed px-4 ${slotStyle}`}>
        {chosen.map((tileIdx, pos) => (
          <motion.button
            key={tileIdx}
            layoutId={reduce ? undefined : `tile-${question.id}-${tileIdx}`}
            type="button"
            disabled={locked}
            onClick={() => update(chosen.filter((_, p) => p !== pos))}
            className="h-16 w-14 rounded-xl border-2 border-b-4 border-line bg-surface text-4xl font-extrabold"
          >
            {question.tiles[tileIdx]}
          </motion.button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {question.tiles.map((tile, i) =>
          chosen.includes(i) ? (
            <div key={i} className="h-16 w-14 rounded-xl bg-line" aria-hidden />
          ) : (
            <motion.button
              key={i}
              layoutId={reduce ? undefined : `tile-${question.id}-${i}`}
              type="button"
              disabled={locked || chosen.length >= 3}
              onClick={() => update([...chosen, i])}
              whileTap={reduce ? undefined : { scale: 0.92 }}
              className="h-16 w-14 rounded-xl border-2 border-b-4 border-line bg-surface text-4xl font-extrabold hover:bg-gray-50"
            >
              {tile}
            </motion.button>
          ),
        )}
      </div>
    </div>
  );
}
