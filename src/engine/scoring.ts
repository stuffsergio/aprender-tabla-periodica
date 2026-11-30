export type Stars = 1 | 2 | 3;

export function computeStars(accuracy: number): Stars {
  if (accuracy >= 0.9) return 3;
  if (accuracy >= 0.7) return 2;
  return 1;
}

export const XP_FIRST_TRY = 10;
export const XP_RETRY = 5;
export const XP_LESSON_BONUS = 20;

export function computeXp(firstTry: number, retry: number, completedLesson: boolean): number {
  return firstTry * XP_FIRST_TRY + retry * XP_RETRY + (completedLesson ? XP_LESSON_BONUS : 0);
}

export function localDay(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function dayDiff(a: string, b: string): number {
  const [ya, ma, da] = a.split("-").map(Number);
  const [yb, mb, db] = b.split("-").map(Number);
  return Math.round((Date.UTC(yb, mb - 1, db) - Date.UTC(ya, ma - 1, da)) / 86_400_000);
}

export interface Streak {
  count: number;
  lastDay: string | null;
}

export function updateStreak(streak: Streak, today: string): Streak {
  if (!streak.lastDay) return { count: 1, lastDay: today };
  const diff = dayDiff(streak.lastDay, today);
  if (diff <= 0) return streak;
  if (diff === 1) return { count: streak.count + 1, lastDay: today };
  return { count: 1, lastDay: today };
}

/** Streak shown to the user: it is lost if the last completed day is before yesterday. */
export function visibleStreak(streak: Streak, today: string): number {
  if (!streak.lastDay) return 0;
  return dayDiff(streak.lastDay, today) <= 1 ? streak.count : 0;
}
