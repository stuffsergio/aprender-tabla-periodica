import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LESSONS } from "../data/lessons";
import { localDay, updateStreak, type Stars, type Streak } from "../engine/scoring";
import type { Level, Locale } from "../engine/types";

export interface LessonProgress {
  stars: Stars;
  completedAt: string;
}

const REVIEW_HITS_TO_CLEAR = 2;

interface AppState {
  locale: Locale;
  soundOn: boolean;
  progress: Record<string, LessonProgress>;
  xp: number;
  streak: Streak;
  /** Symbol → correct answers still needed in review mode to clear it. */
  weakElements: Record<string, number>;
  setLocale: (locale: Locale) => void;
  toggleSound: () => void;
  completeLesson: (id: string, stars: Stars, xpGained: number, failed: string[]) => void;
  completeReview: (xpGained: number, correct: string[], failed: string[]) => void;
  resetProgress: () => void;
}

const detectLocale = (): Locale =>
  typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "es";

const markWeak = (weak: Record<string, number>, failed: string[]) => {
  const next = { ...weak };
  for (const s of failed) next[s] = REVIEW_HITS_TO_CLEAR;
  return next;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      locale: detectLocale(),
      soundOn: true,
      progress: {},
      xp: 0,
      streak: { count: 0, lastDay: null },
      weakElements: {},
      setLocale: (locale) => set({ locale }),
      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
      completeLesson: (id, stars, xpGained, failed) =>
        set((s) => {
          const prev = s.progress[id];
          return {
            progress: {
              ...s.progress,
              [id]: { stars: Math.max(prev?.stars ?? 0, stars) as Stars, completedAt: new Date().toISOString() },
            },
            xp: s.xp + xpGained,
            streak: updateStreak(s.streak, localDay()),
            weakElements: markWeak(s.weakElements, failed),
          };
        }),
      completeReview: (xpGained, correct, failed) =>
        set((s) => {
          const weak = markWeak(s.weakElements, failed);
          for (const sym of correct) {
            if (failed.includes(sym) || weak[sym] === undefined) continue;
            weak[sym] -= 1;
            if (weak[sym] <= 0) delete weak[sym];
          }
          return { xp: s.xp + xpGained, streak: updateStreak(s.streak, localDay()), weakElements: weak };
        }),
      resetProgress: () =>
        set({ progress: {}, xp: 0, streak: { count: 0, lastDay: null }, weakElements: {} }),
    }),
    { name: "tabla-periodica:v1", version: 1 },
  ),
);

export function isUnlocked(lessonId: string, progress: Record<string, LessonProgress>): boolean {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  return Boolean(progress[LESSONS[idx - 1].id]);
}

/** Highest level with at least one unlocked lesson. */
export function unlockedLevel(progress: Record<string, LessonProgress>): Level {
  const unlocked = LESSONS.filter((l) => isUnlocked(l.id, progress));
  return unlocked[unlocked.length - 1].level;
}

export function unlockedElements(progress: Record<string, LessonProgress>): Set<string> {
  const set = new Set<string>();
  for (const l of LESSONS) {
    if (!isUnlocked(l.id, progress)) break;
    l.newElements.forEach((s) => set.add(s));
    l.reviewElements.forEach((s) => set.add(s));
  }
  return set;
}
