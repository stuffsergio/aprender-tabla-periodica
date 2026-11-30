import { describe, expect, it } from "vitest";
import { LESSONS, knownElements } from "../data/lessons";
import { generateLesson, generateReview, varietyKey } from "./generateLesson";
import { seededRng } from "./random";
import { validateName, validateSymbol } from "./validate";
import { computeStars, updateStreak, visibleStreak } from "./scoring";
import type { Question } from "./types";

const appearances = (questions: Question[], symbol: string) =>
  questions.filter((q) =>
    q.kind === "matchPairs" ? q.pairs.some((p) => p.symbol === symbol) : q.element === symbol,
  ).length;

describe("generateLesson", () => {
  for (const lesson of LESSONS) {
    for (const locale of ["es", "pt"] as const) {
      for (const seed of [1, 7, 42, 1234]) {
        it(`lesson ${lesson.id} (${locale}, seed ${seed})`, () => {
          const { questions } = generateLesson(lesson.id, locale, { rng: seededRng(seed) });

          expect(questions).toHaveLength(lesson.questionCount);
          expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);

          for (const s of lesson.newElements) expect(appearances(questions, s), s).toBeGreaterThanOrEqual(2);

          expect(["multipleChoice", "trueFalse"]).toContain(questions[0].kind);
          const keys = questions.map(varietyKey);
          for (let i = 2; i < keys.length; i++) {
            const same = keys[i] === keys[i - 1] && keys[i] === keys[i - 2];
            expect(same, `three ${keys[i]} in a row`).toBe(false);
          }

          for (const q of questions) {
            expect(q.prompt).not.toMatch(/\{\{|undefined/);
            expect(q.explanation).toBeTruthy();
            if (q.kind === "multipleChoice") {
              expect([3, 4]).toContain(q.options.length);
              expect(new Set(q.options).size).toBe(q.options.length);
              expect(q.answerIndex).toBeGreaterThanOrEqual(0);
            }
            if (q.kind === "buildSymbol") expect(q.tiles.join("")).toContain(q.answer[0]);
            if (q.kind === "locateInTable") {
              expect(q.hidden).toHaveLength(4);
              expect(q.hidden).toContain(q.target);
            }
          }

          if (lesson.level === 1) {
            expect(questions.some((q) => q.kind === "typeSymbol" || q.kind === "typeName")).toBe(false);
          }
        });
      }
    }
  }

  it("uses only known elements as options in level 1", () => {
    const known = new Set(knownElements("1.1"));
    for (let seed = 0; seed < 30; seed++) {
      const { questions } = generateLesson("1.1", "es", { rng: seededRng(seed) });
      for (const q of questions) {
        if (q.kind === "multipleChoice" && q.id.includes("nameToSymbol")) {
          for (const o of q.options) expect(known.has(o), o).toBe(true);
        }
      }
    }
  });

  it("generates review questions for weak elements", () => {
    const qs = generateReview(["Na", "K", "S"], knownElements("2.5"), 2, "es", seededRng(3));
    expect(qs).toHaveLength(8);
    for (const q of qs) expect(["Na", "K", "S"]).toContain(q.element);
  });
});

describe("validate", () => {
  it("checks symbols with case sensitivity", () => {
    expect(validateSymbol("Na", "Na").status).toBe("correct");
    expect(validateSymbol(" Na ", "Na").status).toBe("correct");
    expect(validateSymbol("na", "Na").status).toBe("almost");
    expect(validateSymbol("NA", "Na").status).toBe("almost");
    expect(validateSymbol("N", "Na").status).toBe("wrong");
  });

  it("accepts names without accents and synonyms", () => {
    expect(validateName("Fósforo", ["Fósforo"])).toEqual({ status: "correct" });
    expect(validateName("fosforo", ["Fósforo"])).toEqual({ status: "correct", accentMismatch: true });
    expect(validateName("cinc", ["Zinc", "Cinc"]).status).toBe("correct");
    expect(validateName("ZINC", ["Zinc", "Cinc"]).status).toBe("correct");
    expect(validateName("nitrogénio", ["Azoto", "Nitrogénio"]).status).toBe("correct");
    expect(validateName("azoto", ["Azoto", "Nitrogénio"]).status).toBe("correct");
    expect(validateName("sodio", ["Potasio"]).status).toBe("wrong");
    expect(validateName("", ["Potasio"]).status).toBe("wrong");
  });
});

describe("scoring", () => {
  it("computes stars at the thresholds", () => {
    expect(computeStars(1)).toBe(3);
    expect(computeStars(0.9)).toBe(3);
    expect(computeStars(0.89)).toBe(2);
    expect(computeStars(0.7)).toBe(2);
    expect(computeStars(0.69)).toBe(1);
    expect(computeStars(0)).toBe(1);
  });

  it("updates the daily streak", () => {
    expect(updateStreak({ count: 0, lastDay: null }, "2026-11-30")).toEqual({ count: 1, lastDay: "2026-11-30" });
    expect(updateStreak({ count: 3, lastDay: "2026-11-30" }, "2026-11-30")).toEqual({ count: 3, lastDay: "2026-11-30" });
    expect(updateStreak({ count: 3, lastDay: "2026-11-30" }, "2026-12-01")).toEqual({ count: 4, lastDay: "2026-12-01" });
    expect(updateStreak({ count: 3, lastDay: "2026-11-28" }, "2026-12-01")).toEqual({ count: 1, lastDay: "2026-12-01" });
    expect(visibleStreak({ count: 5, lastDay: "2026-11-29" }, "2026-11-30")).toBe(5);
    expect(visibleStreak({ count: 5, lastDay: "2026-11-27" }, "2026-11-30")).toBe(0);
  });
});
