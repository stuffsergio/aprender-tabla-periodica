import type { Lesson, Level, TemplateId } from "../engine/types";
import { ALL_SYMBOLS } from "./elements";

const L1_BASE: TemplateId[] = ["symbolToName", "nameToSymbol", "trueFalseSymbol", "matchPairs"];
const L1_FULL: TemplateId[] = [...L1_BASE, "buildSymbol"];
const L2_21: TemplateId[] = [...L1_FULL, "zToElement", "elementToZ", "nextElement", "typeSymbol"];
const L2_22: TemplateId[] = [...L2_21, "typeName"];
const L2_FULL: TemplateId[] = [...L2_22, "latinOrigin"];
const ALL_TEMPLATES: TemplateId[] = [
  ...L2_FULL,
  "groupOf",
  "periodOf",
  "familyOf",
  "typeOf",
  "stateOf",
  "locateInTable",
];

const LEVEL1 = ["H", "O", "C", "N", "He", "Ne", "Li", "Mg", "Fe", "Cu", "Ag", "Au", "Al"];
const FIRST_10 = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne"];
const LEVEL2 = [...LEVEL1, "Be", "B", "F", "Na", "Si", "P", "S", "Cl", "Ar", "K", "Hg", "Pb", "Ca", "Zn"];

export const LESSONS: Lesson[] = [
  { id: "1.1", level: 1, newElements: ["H", "O", "C", "N"], reviewElements: [], questionCount: 10, templates: L1_BASE, conceptPool: ["1.1"], conceptRatio: 0.4 },
  { id: "1.2", level: 1, newElements: ["He", "Ne", "Li", "Mg"], reviewElements: ["H", "O", "C", "N"], questionCount: 10, templates: L1_FULL, conceptPool: ["1.2"], conceptRatio: 0.4 },
  { id: "1.3", level: 1, newElements: ["Fe", "Cu", "Ag", "Au", "Al"], reviewElements: ["H", "O", "C", "N", "He", "Ne", "Li", "Mg"], questionCount: 10, templates: L1_FULL, conceptPool: ["1.3"], conceptRatio: 0.4 },
  { id: "1.4", level: 1, newElements: [], reviewElements: LEVEL1, questionCount: 10, templates: L1_FULL, conceptPool: ["1.1", "1.2", "1.3", "1.4"], conceptRatio: 0.4 },

  { id: "2.1", level: 2, newElements: ["Be", "B", "F"], reviewElements: FIRST_10.filter((s) => !["Be", "B", "F"].includes(s)), questionCount: 10, templates: L2_21, conceptPool: ["2.1"], conceptRatio: 0.4 },
  { id: "2.2", level: 2, newElements: ["Na", "Si", "P", "S", "Cl", "Ar"], reviewElements: ["Mg", "Al"], questionCount: 12, templates: L2_22, conceptPool: ["2.2"], conceptRatio: 0.3 },
  { id: "2.3", level: 2, newElements: ["K", "Hg", "Pb"], reviewElements: ["Na", "Fe", "Cu", "Ag", "Au"], questionCount: 10, templates: L2_FULL, conceptPool: ["2.3"], conceptRatio: 0.4 },
  { id: "2.4", level: 2, newElements: ["Ca", "Zn"], reviewElements: ["K", "Hg", "Pb", "Fe", "Cu"], questionCount: 10, templates: L2_FULL, conceptPool: ["2.4"], conceptRatio: 0.4 },
  { id: "2.5", level: 2, newElements: [], reviewElements: LEVEL2, questionCount: 10, templates: L2_FULL, conceptPool: ["2.1", "2.2", "2.3", "2.4", "2.5"], conceptRatio: 0.4 },

  { id: "3.1", level: 3, newElements: [], reviewElements: LEVEL2, questionCount: 10, templates: ["groupOf", "periodOf", "locateInTable", "typeSymbol"], conceptPool: ["3.1"], conceptRatio: 0.4, conceptCard: true },
  { id: "3.2", level: 3, newElements: [], reviewElements: ["Li", "Na", "K", "Be", "Mg", "Ca", "H"], questionCount: 10, templates: ["familyOf", "groupOf", "locateInTable", "typeName"], conceptPool: ["3.2"], conceptRatio: 0.4, conceptCard: true },
  { id: "3.3", level: 3, newElements: ["Br", "I", "Kr", "Xe"], reviewElements: ["F", "Cl", "He", "Ne", "Ar"], questionCount: 10, templates: ["familyOf", "nameToSymbol", "typeSymbol", "locateInTable"], conceptPool: ["3.3"], conceptRatio: 0.4 },
  { id: "3.4", level: 3, newElements: [], reviewElements: ALL_SYMBOLS, questionCount: 10, templates: ["typeOf", "stateOf", "locateInTable"], conceptPool: ["3.4"], conceptRatio: 0.4, conceptCard: true },
  { id: "3.5", level: 3, newElements: [], reviewElements: ALL_SYMBOLS, questionCount: 15, templates: ALL_TEMPLATES, conceptPool: ["3.1", "3.2", "3.3", "3.4", "3.5"], conceptRatio: 0.4 },
];

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

export const LEVELS: Level[] = [1, 2, 3];

export const LEVEL_TEMPLATES: Record<Level, TemplateId[]> = {
  1: L1_FULL,
  2: L2_FULL,
  3: ALL_TEMPLATES,
};

/** Elements the student has seen up to and including the given lesson. */
export function knownElements(lessonId: string): string[] {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  const set = new Set<string>();
  for (const l of LESSONS.slice(0, idx + 1)) {
    l.newElements.forEach((s) => set.add(s));
    l.reviewElements.forEach((s) => set.add(s));
  }
  return [...set];
}

export function nextLessonId(lessonId: string): string | undefined {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  return LESSONS[idx + 1]?.id;
}

export const lessonKey = (id: string) => `l${id.replace(".", "_")}`;
