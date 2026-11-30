import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type Tone = "easy" | "medium" | "hard" | "correct" | "wrong" | "neutral" | "ink";

const TONES: Record<Tone, string> = {
  easy: "bg-easy border-easy-dark text-white",
  medium: "bg-medium border-medium-dark text-white",
  hard: "bg-hard border-hard-dark text-white",
  correct: "bg-correct border-green-800 text-white",
  wrong: "bg-wrong border-rose-800 text-white",
  neutral: "bg-surface border-line text-ink border-2",
  ink: "bg-ink border-black text-white",
};

interface Props extends HTMLMotionProps<"button"> {
  tone?: Tone;
  block?: boolean;
}

export function Button({ tone = "easy", block, className = "", disabled, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const colors = disabled ? "bg-line border-gray-300 text-muted" : TONES[tone];
  return (
    <motion.button
      whileTap={disabled || reduce ? undefined : { scale: 0.96 }}
      disabled={disabled}
      className={`min-h-12 rounded-2xl border-b-4 px-5 py-3 text-base font-extrabold tracking-wide uppercase transition-colors ${colors} ${block ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
