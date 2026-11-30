import type { ElementType, Level } from "../engine/types";
import type { Tone } from "./Button";

export const TYPE_BG: Record<ElementType, string> = {
  metal: "bg-metal",
  nonmetal: "bg-nonmetal",
  metalloid: "bg-metalloid",
  nobleGas: "bg-noble",
};

export const LEVEL_TONE: Record<Level, Tone> = { 1: "easy", 2: "medium", 3: "hard" };

export const LEVEL_COLOR: Record<Level, string> = {
  1: "var(--color-easy)",
  2: "var(--color-medium)",
  3: "var(--color-hard)",
};

export const LEVEL_TEXT: Record<Level, string> = {
  1: "text-easy-dark",
  2: "text-medium-dark",
  3: "text-hard-dark",
};

export const LEVEL_BG: Record<Level, string> = {
  1: "bg-easy",
  2: "bg-medium",
  3: "bg-hard",
};
