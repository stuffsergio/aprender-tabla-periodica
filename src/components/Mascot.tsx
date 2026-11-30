import { motion, useReducedMotion } from "motion/react";

export type Mood = "happy" | "think" | "cheer";

/** "Ato": a friendly atom used as the app mascot. */
export function Mascot({ mood = "happy", size = 96 }: { mood?: Mood; size?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      animate={reduce || mood !== "cheer" ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#8b5cf6" strokeWidth="4" transform="rotate(30 50 50)" />
      <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#22c55e" strokeWidth="4" transform="rotate(-30 50 50)" />
      <circle cx="50" cy="50" r="24" fill="#f59e0b" />
      <circle cx="42" cy="46" r="3.5" fill="#1f2937" />
      <circle cx="58" cy="46" r="3.5" fill="#1f2937" />
      {mood === "think" ? (
        <path d="M43 59 h14" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M41 56 q9 9 18 0" fill="none" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
      )}
      <circle cx="36" cy="54" r="3" fill="#fb7185" opacity="0.6" />
      <circle cx="64" cy="54" r="3" fill="#fb7185" opacity="0.6" />
    </motion.svg>
  );
}
