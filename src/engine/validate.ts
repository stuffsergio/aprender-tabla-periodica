import type { AnswerStatus } from "./types";

export const normalize = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/\s+/g, " ");

export interface ValidationResult {
  status: AnswerStatus;
  /** The input was accepted but its accents differ from the correct spelling. */
  accentMismatch?: boolean;
}

export function validateSymbol(input: string, symbol: string): ValidationResult {
  const value = input.trim();
  if (value === symbol) return { status: "correct" };
  if (value.toLowerCase() === symbol.toLowerCase()) return { status: "almost" };
  return { status: "wrong" };
}

export function validateName(input: string, accepted: string[]): ValidationResult {
  const value = input.trim().replace(/\s+/g, " ").toLowerCase();
  if (accepted.some((a) => a.toLowerCase() === value)) return { status: "correct" };
  const n = normalize(input);
  if (n && accepted.some((a) => normalize(a) === n)) return { status: "correct", accentMismatch: true };
  return { status: "wrong" };
}
