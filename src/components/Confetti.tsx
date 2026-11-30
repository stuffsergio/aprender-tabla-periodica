import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

const COLORS = ["#22c55e", "#f59e0b", "#8b5cf6", "#38bdf8", "#fb7185"];

export function Confetti({ count = 24 }: { count?: number }) {
  const reduce = useReducedMotion();
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 320,
        y: 160 + Math.random() * 200,
        rotate: Math.random() * 360,
        delay: Math.random() * 0.2,
        color: COLORS[i % COLORS.length],
        round: i % 2 === 0,
      })),
    [count],
  );
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute h-2.5 w-2.5 ${p.round ? "rounded-full" : "rounded-sm"}`}
          style={{ backgroundColor: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, -120, p.y], opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: 1.5, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
