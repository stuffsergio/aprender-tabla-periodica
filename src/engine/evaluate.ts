import { elementName, translate } from "../i18n/resources";
import type { AnswerStatus, Locale, Question } from "./types";
import { validateName, validateSymbol } from "./validate";

export interface Evaluation {
  status: AnswerStatus;
  /** Correct answer to display when the student failed. */
  correctAnswer?: string;
  /** Hints specific to the answer given (case, accents, confusions). */
  notes: string[];
}

export function hasAnswer(q: Question, answer: unknown): boolean {
  if (q.kind === "matchPairs") return false;
  if (typeof answer === "string") return answer.trim().length > 0;
  return answer !== null && answer !== undefined;
}

export function evaluate(q: Question, answer: unknown, locale: Locale): Evaluation {
  const t = (key: string, vars?: Record<string, string>) => translate(locale, key, vars);
  switch (q.kind) {
    case "multipleChoice": {
      const ok = answer === q.answerIndex;
      const note = !ok && typeof answer === "number" ? q.optionNotes?.[answer] : undefined;
      return { status: ok ? "correct" : "wrong", correctAnswer: q.options[q.answerIndex], notes: note ? [note] : [] };
    }
    case "trueFalse":
      return {
        status: answer === q.answer ? "correct" : "wrong",
        correctAnswer: t(q.answer ? "tf.true" : "tf.false"),
        notes: [],
      };
    case "buildSymbol":
    case "typeSymbol": {
      const { status } = validateSymbol(String(answer ?? ""), q.answer);
      return { status, correctAnswer: q.answer, notes: status === "almost" ? [t("feedback.caseHint")] : [] };
    }
    case "typeName": {
      const { status, accentMismatch } = validateName(String(answer ?? ""), q.accepted);
      return {
        status,
        correctAnswer: q.display,
        notes: accentMismatch ? [t("feedback.accentHint", { correct: q.display })] : [],
      };
    }
    case "locateInTable":
      return {
        status: answer === q.target ? "correct" : "wrong",
        correctAnswer: `${elementName(locale, q.target)} (${q.target})`,
        notes: [],
      };
    case "matchPairs":
      return { status: "correct", notes: [] };
  }
}
