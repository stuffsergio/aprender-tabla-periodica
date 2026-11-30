import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import type { AnswerStatus } from "../../engine/types";

interface Props {
  options: string[];
  selected: number | null;
  onSelect: (index: number) => void;
  /** Index of the correct option, revealed once the answer has been checked. */
  correctIndex: number;
  result: AnswerStatus | null;
  columns?: 1 | 2;
}

export function OptionList({ options, selected, onSelect, correctIndex, result, columns = 1 }: Props) {
  const reduce = useReducedMotion();
  const locked = result !== null;

  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) onSelect(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locked, options.length, onSelect]);

  return (
    <div className={`grid gap-3 ${columns === 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`} role="radiogroup">
      {options.map((opt, i) => {
        const isSelected = selected === i;
        const isCorrect = locked && i === correctIndex;
        const isWrong = locked && isSelected && i !== correctIndex;
        const style = isCorrect
          ? "border-correct bg-correct-soft text-green-800"
          : isWrong
            ? "border-wrong bg-wrong-soft text-rose-800"
            : isSelected
              ? "border-sky-500 bg-sky-50 text-sky-800"
              : "border-line bg-surface text-ink hover:bg-gray-50";
        return (
          <motion.button
            key={`${opt}-${i}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={locked}
            onClick={() => onSelect(i)}
            whileTap={locked || reduce ? undefined : { scale: 0.97 }}
            animate={
              reduce
                ? undefined
                : isWrong
                  ? { x: [0, -8, 8, -6, 6, 0] }
                  : isCorrect && isSelected
                    ? { scale: [1, 1.06, 1] }
                    : { x: 0, scale: 1 }
            }
            transition={{ duration: 0.35 }}
            className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-lg font-bold ${style}`}
          >
            <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-current/30 text-sm text-muted sm:flex">
              {i + 1}
            </span>
            <span>{opt}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
