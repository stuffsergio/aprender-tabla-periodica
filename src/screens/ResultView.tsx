import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Button, type Tone } from "../components/Button";
import { Confetti } from "../components/Confetti";
import { BoltIcon, StarIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import type { Stars } from "../engine/scoring";

interface Props {
  stars: Stars;
  accuracy: number;
  xp: number;
  review: boolean;
  tone: Tone;
  onContinue: () => void;
  onRetry: () => void;
}

export function ResultView({ stars, accuracy, xp, review, tone, onContinue, onRetry }: Props) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-6 overflow-hidden px-6 text-center">
      {stars === 3 && !review && <Confetti />}
      <Mascot mood="cheer" size={120} />
      <h1 className="text-3xl font-extrabold">{review ? t("result.reviewTitle") : t("result.title")}</h1>

      {!review && (
        <div className="flex gap-2" aria-label={`${stars}/3`}>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -30 }}
              animate={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }}
              transition={{ delay: 0.2 + i * 0.25, type: "spring", stiffness: 300, damping: 15 }}
            >
              <StarIcon className="h-14 w-14" filled={i < stars} />
            </motion.span>
          ))}
        </div>
      )}

      <div className="grid w-full grid-cols-2 gap-3">
        <div className="rounded-2xl border-2 border-line bg-surface p-4">
          <p className="text-sm font-bold text-muted">{t("result.accuracy")}</p>
          <p className="text-3xl font-extrabold">{Math.round(accuracy * 100)}%</p>
        </div>
        <div className="rounded-2xl border-2 border-line bg-surface p-4">
          <p className="text-sm font-bold text-muted">{t("result.xp")}</p>
          <p className="flex items-center justify-center gap-1 text-3xl font-extrabold">
            <BoltIcon className="h-7 w-7" />
            {xp}
          </p>
        </div>
      </div>

      {!review && <p className="text-lg font-bold text-muted">{t(`result.msg${stars}`)}</p>}

      <div className="flex w-full flex-col gap-3">
        <Button tone={tone} block onClick={onContinue} autoFocus>
          {t("result.continue")}
        </Button>
        <Button tone="neutral" block onClick={onRetry}>
          {t("result.retry")}
        </Button>
      </div>
    </div>
  );
}
