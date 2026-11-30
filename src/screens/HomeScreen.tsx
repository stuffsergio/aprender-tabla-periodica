import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { LEVEL_BG, LEVEL_TEXT, LEVEL_TONE } from "../components/colors";
import { ElementTile } from "../components/ElementTile";
import { BoltIcon, CheckIcon, FlameIcon, LockIcon, StarIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { LESSONS, LEVELS, lessonKey } from "../data/lessons";
import { localDay, visibleStreak } from "../engine/scoring";
import type { Lesson } from "../engine/types";
import { isUnlocked, useAppStore } from "../store/useAppStore";

const REVIEW_MIN = 3;
// Zig-zag offsets for the lesson path, in rem.
const OFFSETS = [0, 3, 4.5, 3, 0, -3, -4.5, -3];

export function HomeScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const progress = useAppStore((s) => s.progress);
  const xp = useAppStore((s) => s.xp);
  const streak = useAppStore((s) => s.streak);
  const weakCount = useAppStore((s) => Object.keys(s.weakElements).length);
  const [selected, setSelected] = useState<Lesson | null>(null);

  const streakDays = visibleStreak(streak, localDay());
  const current = LESSONS.find((l) => isUnlocked(l.id, progress) && !progress[l.id]);

  return (
    <div className="mx-auto max-w-md px-5 pt-5 pb-32">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Mascot size={52} />
          <p className="text-lg leading-tight font-extrabold">{t("home.greeting")}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1 text-sm font-extrabold">
          <span className="flex items-center gap-1 text-orange-500">
            <FlameIcon /> {t("home.streak", { count: streakDays })}
          </span>
          <span className="flex items-center gap-1 text-yellow-600">
            <BoltIcon /> {t("home.xp", { count: xp })}
          </span>
        </div>
      </header>

      {weakCount >= REVIEW_MIN && (
        <Button tone="neutral" block className="mb-6 normal-case" onClick={() => navigate("/review")}>
          {t("home.reviewButton", { count: weakCount })}
        </Button>
      )}

      {LEVELS.map((level) => {
        const lessons = LESSONS.filter((l) => l.level === level);
        return (
          <section key={level} className="mb-10">
            <div className={`mb-6 rounded-2xl px-5 py-4 text-white ${LEVEL_BG[level]}`}>
              <p className="text-sm font-extrabold tracking-widest uppercase opacity-90">{t(`level.${level}.name`)}</p>
              <h2 className="text-xl font-extrabold">{t(`level.${level}.title`)}</h2>
            </div>
            <ol className="flex flex-col items-center gap-5">
              {lessons.map((lesson, i) => {
                const unlocked = isUnlocked(lesson.id, progress);
                const stars = progress[lesson.id]?.stars ?? 0;
                const isCurrent = current?.id === lesson.id;
                return (
                  <li key={lesson.id} className="flex flex-col items-center" style={{ transform: `translateX(${OFFSETS[i % OFFSETS.length]}rem)` }}>
                    <motion.button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => setSelected(lesson)}
                      whileTap={unlocked && !reduce ? { scale: 0.92 } : undefined}
                      animate={isCurrent && !reduce ? { scale: [1, 1.06, 1] } : undefined}
                      transition={isCurrent ? { duration: 2, repeat: Infinity } : undefined}
                      aria-label={`${lesson.id} · ${t(`lessons.${lessonKey(lesson.id)}`)}${unlocked ? "" : ` · ${t("home.locked")}`}`}
                      className={`flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] text-2xl font-extrabold ${
                        unlocked ? `${LEVEL_BG[level]} border-black/20 text-white` : "border-gray-300 bg-line text-muted"
                      }`}
                    >
                      {!unlocked ? <LockIcon className="h-8 w-8" /> : stars ? <CheckIcon className="h-9 w-9" /> : lesson.id}
                    </motion.button>
                    <div className="mt-1 flex h-5 gap-0.5">
                      {stars > 0 && [0, 1, 2].map((s) => <StarIcon key={s} className="h-5 w-5" filled={s < stars} />)}
                    </div>
                    <p className={`max-w-40 text-center text-sm font-bold ${unlocked ? "text-ink" : "text-muted"}`}>
                      {t(`lessons.${lessonKey(lesson.id)}`)}
                    </p>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-40 flex items-end justify-center bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal
              className="w-full max-w-md rounded-t-3xl bg-surface px-6 pt-6 pb-8"
              initial={reduce ? { opacity: 0 } : { y: "100%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className={`text-sm font-extrabold tracking-widest uppercase ${LEVEL_TEXT[selected.level]}`}>
                {t(`level.${selected.level}.name`)} · {selected.id}
              </p>
              <h3 className="mb-4 text-2xl font-extrabold">{t(`lessons.${lessonKey(selected.id)}`)}</h3>
              <p className="mb-2 text-sm font-bold text-muted">
                {selected.newElements.length ? t("home.newElements") : t("home.noNewElements")}
              </p>
              {selected.newElements.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {selected.newElements.map((s) => (
                    <ElementTile key={s} symbol={s} size="sm" />
                  ))}
                </div>
              )}
              <Button tone={LEVEL_TONE[selected.level]} block autoFocus onClick={() => navigate(`/lesson/${selected.id}`)}>
                {t("lesson.start")}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
