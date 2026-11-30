import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import type { Evaluation } from "../engine/evaluate";
import { Button } from "./Button";
import { CheckIcon, CloseIcon } from "./Icons";

interface Props {
  evaluation: Evaluation;
  explanation: string;
  /** Title override, e.g. for match-pairs questions. */
  title?: string;
  onContinue: () => void;
}

export function FeedbackSheet({ evaluation, explanation, title, onContinue }: Props) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const ok = evaluation.status === "correct";
  const almost = evaluation.status === "almost";

  const heading =
    title ?? (ok ? t("feedback.correct") : almost ? t("feedback.almost") : t("feedback.wrong"));

  return (
    <motion.section
      initial={reduce ? { opacity: 0 } : { y: "100%" }}
      animate={reduce ? { opacity: 1 } : { y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 z-40 border-t-2 ${
        ok ? "border-green-200 bg-correct-soft" : "border-rose-200 bg-wrong-soft"
      }`}
    >
      <div className="mx-auto flex max-w-md flex-col gap-3 px-5 pt-4 pb-6">
        <div className={`flex items-start gap-3 ${ok ? "text-green-800" : "text-rose-800"}`}>
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${
              ok ? "bg-correct" : "bg-wrong"
            }`}
          >
            {ok ? <CheckIcon className="h-5 w-5" /> : <CloseIcon className="h-5 w-5" />}
          </span>
          <div className="min-w-0">
            <p className="text-xl font-extrabold">
              {heading}
              {!ok && !title && evaluation.correctAnswer && <span className="ml-1">{evaluation.correctAnswer}</span>}
            </p>
            {evaluation.notes.map((n) => (
              <p key={n} className="mt-1 font-bold">
                {n}
              </p>
            ))}
            {explanation && <p className="mt-1 text-ink/80">{explanation}</p>}
          </div>
        </div>
        <Button tone={ok ? "correct" : "wrong"} block onClick={onContinue} autoFocus>
          {t("lesson.continue")}
        </Button>
      </div>
    </motion.section>
  );
}
