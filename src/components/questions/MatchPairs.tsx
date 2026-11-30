import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { shuffle } from "../../engine/random";
import type { MatchPairsQ } from "../../engine/types";
import { playSound } from "../../lib/sound";

interface Props {
  question: MatchPairsQ;
  onComplete: (mistakes: number) => void;
}

type Side = "symbol" | "name";

export function MatchPairs({ question, onComplete }: Props) {
  const reduce = useReducedMotion();
  const left = useMemo(() => shuffle(question.pairs.map((p) => p.symbol), Math.random), [question]);
  const right = useMemo(() => shuffle(question.pairs.map((p) => p.symbol), Math.random), [question]);
  const [matched, setMatched] = useState<string[]>([]);
  const [pending, setPending] = useState<{ side: Side; symbol: string } | null>(null);
  const [wrong, setWrong] = useState<{ a: string; b: string; n: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const nameOf = (s: string) => question.pairs.find((p) => p.symbol === s)!.name;

  const press = (side: Side, symbol: string) => {
    if (matched.includes(symbol)) return;
    if (!pending || pending.side === side) {
      setPending({ side, symbol });
      return;
    }
    if (pending.symbol === symbol) {
      const next = [...matched, symbol];
      setMatched(next);
      setPending(null);
      if (next.length === question.pairs.length) onComplete(mistakes);
      else playSound("correct");
    } else {
      setMistakes((m) => m + 1);
      setWrong({ a: `${pending.side}:${pending.symbol}`, b: `${side}:${symbol}`, n: Date.now() });
      setPending(null);
      playSound("wrong");
    }
  };

  const cell = (side: Side, symbol: string) => {
    const key = `${side}:${symbol}`;
    const isMatched = matched.includes(symbol);
    const isPending = pending?.side === side && pending.symbol === symbol;
    const isWrong = wrong && (wrong.a === key || wrong.b === key);
    const style = isMatched
      ? "border-correct bg-correct-soft text-green-800 opacity-60"
      : isPending
        ? "border-sky-500 bg-sky-50 text-sky-800"
        : "border-line bg-surface text-ink hover:bg-gray-50";
    return (
      <motion.button
        key={`${key}-${isWrong ? wrong!.n : 0}`}
        type="button"
        disabled={isMatched}
        onClick={() => press(side, symbol)}
        animate={isWrong && !reduce ? { x: [0, -8, 8, -6, 6, 0], borderColor: ["#e11d48", "#e11d48", "#e5e7eb"] } : undefined}
        transition={{ duration: 0.45 }}
        className={`min-h-14 rounded-2xl border-2 border-b-4 px-3 py-3 font-extrabold ${
          side === "symbol" ? "text-2xl" : "text-lg"
        } ${style}`}
      >
        {side === "symbol" ? symbol : nameOf(symbol)}
      </motion.button>
    );
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col gap-3">{left.map((s) => cell("symbol", s))}</div>
      <div className="flex flex-col gap-3">{right.map((s) => cell("name", s))}</div>
    </div>
  );
}
