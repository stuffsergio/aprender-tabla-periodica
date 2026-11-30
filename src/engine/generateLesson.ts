import { knownElements, LESSON_BY_ID, LEVEL_TEMPLATES } from "../data/lessons";
import { CONCEPTS, translate } from "../i18n/resources";
import { shuffle, type Rng } from "./random";
import { buildFromTemplate, buildMatchPairs, isCompatible, type TemplateContext } from "./templates";
import type { ConceptDef, Lesson, Level, Locale, Question, QuestionKind, TemplateId } from "./types";

export interface GeneratedLesson {
  lessonId: string;
  questions: Question[];
  teach: string[];
  conceptCard: boolean;
}

const TYPING: QuestionKind[] = ["typeSymbol", "typeName"];

export function conceptToQuestion(c: ConceptDef, locale: Locale, rng: Rng): Question {
  if (c.type === "tf") {
    return { kind: "trueFalse", id: c.id, prompt: c.prompt, answer: c.answer, explanation: c.explanation };
  }
  const correct = c.options[0];
  const options = shuffle(c.options, rng);
  return {
    kind: "multipleChoice",
    id: c.id,
    prompt: c.prompt,
    options,
    answerIndex: options.indexOf(correct),
    explanation: c.explanation || translate(locale, "feedback.correct"),
  };
}

function conceptsFor(lesson: Lesson, locale: Locale): ConceptDef[] {
  return CONCEPTS[locale].filter((c) => lesson.conceptPool.some((p) => c.id.startsWith(`c${p}.`)));
}

/**
 * Questions with the same key look alike to the student. Multiple choice is split by
 * template (or "concept") so lessons dominated by multiple choice can still be varied.
 */
export function varietyKey(q: Question): string {
  if (q.kind !== "multipleChoice") return q.kind;
  const [, template] = q.id.split(":");
  return template ? `mc:${template}` : "mc:concept";
}

/** Orders questions so no variety key appears more than twice in a row and the opening is easy. */
export function orderQuestions(questions: Question[], level: Level, rng: Rng): Question[] {
  const fits = (seq: Question[], q: Question) => {
    const i = seq.length;
    if (i === 0 && q.kind !== "multipleChoice" && q.kind !== "trueFalse") return false;
    if (level === 2 && i < 2 && TYPING.includes(q.kind)) return false;
    const key = varietyKey(q);
    return !(i >= 2 && varietyKey(seq[i - 1]) === key && varietyKey(seq[i - 2]) === key);
  };

  let best: Question[] = [];
  for (let attempt = 0; attempt < 200; attempt++) {
    const remaining = shuffle(questions, rng);
    const seq: Question[] = [];
    while (remaining.length) {
      const idx = remaining.findIndex((q) => fits(seq, q));
      if (idx === -1) break;
      seq.push(remaining.splice(idx, 1)[0]);
    }
    if (seq.length === questions.length) return seq;
    if (seq.length > best.length) best = [...seq, ...remaining];
  }
  return best;
}

interface Options {
  rng: Rng;
  weak?: string[];
}

export function generateLesson(lessonId: string, locale: Locale, { rng, weak = [] }: Options): GeneratedLesson {
  const lesson = LESSON_BY_ID[lessonId];
  const known = knownElements(lessonId);
  const lessonElements = [...lesson.newElements, ...lesson.reviewElements];
  const ctx: TemplateContext = {
    locale,
    rng,
    idPrefix: lessonId,
    distractors: { lessonElements, known, allowUnknown: lesson.level > 1 },
  };

  const generated: Question[] = [];
  const usePairs = lesson.templates.includes("matchPairs") && lessonElements.length >= 4;

  // Required appearances: every new element twice. A match-pairs question covers four of them once.
  let singles: string[] = [...lesson.newElements, ...lesson.newElements];
  if (usePairs) {
    const pairSource = lesson.newElements.length >= 4 ? lesson.newElements : lessonElements;
    const pairEls = shuffle(pairSource, rng).slice(0, 4);
    generated.push(buildMatchPairs(pairEls, ctx));
    for (const s of pairEls) {
      const i = singles.indexOf(s);
      if (i !== -1) singles.splice(i, 1);
    }
  }

  const minGenerated = singles.length + generated.length;
  const targetConcepts = Math.round(lesson.questionCount * lesson.conceptRatio);
  const generatedCount = Math.max(lesson.questionCount - targetConcepts, minGenerated);

  // Fill the remaining slots with review elements, weak ones first.
  const review = lesson.reviewElements.length ? lesson.reviewElements : lesson.newElements;
  const weakFirst = [
    ...shuffle(review.filter((s) => weak.includes(s)), rng),
    ...shuffle(review.filter((s) => !weak.includes(s)), rng),
  ];
  let cursor = 0;
  while (singles.length + generated.length < generatedCount) {
    singles.push(weakFirst[cursor % weakFirst.length]);
    cursor++;
  }

  const singleTemplates = lesson.templates.filter((tpl) => tpl !== "matchPairs");
  const usage = new Map<TemplateId, number>(singleTemplates.map((tpl) => [tpl, 0]));
  const usedPairs = new Set<string>();

  for (const symbol of shuffle(singles, rng)) {
    const compatible = singleTemplates.filter((tpl) => isCompatible(tpl, symbol, known));
    const fresh = compatible.filter((tpl) => !usedPairs.has(`${tpl}:${symbol}`));
    const candidates = fresh.length ? fresh : compatible;
    if (!candidates.length) continue;
    const minUse = Math.min(...candidates.map((tpl) => usage.get(tpl) ?? 0));
    const least = shuffle(candidates.filter((tpl) => (usage.get(tpl) ?? 0) === minUse), rng);
    const tpl = least[0];
    usage.set(tpl, (usage.get(tpl) ?? 0) + 1);
    usedPairs.add(`${tpl}:${symbol}`);
    const q = buildFromTemplate(tpl, symbol, ctx);
    if (generated.some((g) => g.id === q.id)) q.id = `${q.id}#${generated.length}`;
    generated.push(q);
  }

  const conceptCount = Math.max(0, lesson.questionCount - generated.length);
  const concepts = shuffle(conceptsFor(lesson, locale), rng)
    .slice(0, conceptCount)
    .map((c) => conceptToQuestion(c, locale, rng));

  return {
    lessonId,
    questions: orderQuestions([...generated, ...concepts], lesson.level, rng),
    teach: lesson.newElements,
    conceptCard: Boolean(lesson.conceptCard),
  };
}

export function generateReview(
  weak: string[],
  known: string[],
  unlockedLevel: Level,
  locale: Locale,
  rng: Rng,
  count = 8,
): Question[] {
  const templates = LEVEL_TEMPLATES[unlockedLevel].filter((tpl) => tpl !== "matchPairs");
  const ctx: TemplateContext = {
    locale,
    rng,
    idPrefix: "review",
    distractors: { lessonElements: weak, known, allowUnknown: false },
  };
  const questions: Question[] = [];
  const els = shuffle(weak, rng);
  for (let i = 0; i < count; i++) {
    const symbol = els[i % els.length];
    const compatible = shuffle(templates.filter((tpl) => isCompatible(tpl, symbol, known)), rng);
    const q = buildFromTemplate(compatible[0], symbol, ctx);
    q.id = `${q.id}#${i}`;
    questions.push(q);
  }
  return orderQuestions(questions, unlockedLevel, rng);
}
