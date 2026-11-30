import { ALL_SYMBOLS, BY_SYMBOL, BY_Z, ELEMENTS } from "../data/elements";
import { elementInfo, elementName, translate } from "../i18n/resources";
import { getDistractors, type DistractorContext } from "./distractors";
import { pick, sample, shuffle, type Rng } from "./random";
import type {
  ElementType,
  Family,
  Locale,
  MultipleChoiceQ,
  Question,
  State,
  TemplateId,
} from "./types";

export interface TemplateContext {
  locale: Locale;
  rng: Rng;
  distractors: DistractorContext;
  idPrefix: string;
}

const FAMILY_OPTIONS: Family[] = ["alkali", "alkalineEarth", "halogen", "nobleGas"];
const TYPE_OPTIONS: ElementType[] = ["metal", "nonmetal", "metalloid", "nobleGas"];
const STATE_OPTIONS: State[] = ["solid", "liquid", "gas"];
const GROUP_OPTIONS = [1, 2, 8, 11, 12, 13, 14, 15, 16, 17, 18];
const PERIOD_OPTIONS = [1, 2, 3, 4, 5, 6];
const LETTERS = "ABCDEFGHIKLMNOPRSTUZ";

export function isCompatible(template: TemplateId, symbol: string, known: string[] = ALL_SYMBOLS): boolean {
  const el = BY_SYMBOL[symbol];
  switch (template) {
    case "buildSymbol":
      return symbol.length === 2;
    case "nextElement":
      return el.z > 1 && el.z <= 20 && known.includes(BY_Z[el.z - 1].symbol);
    case "latinOrigin":
      return Boolean(el.latin) && symbol !== "S";
    case "familyOf":
      return FAMILY_OPTIONS.includes(el.family);
    case "matchPairs":
      return false;
    default:
      return true;
  }
}

function mc(
  id: string,
  prompt: string,
  correct: string,
  wrong: string[],
  explanation: string,
  rng: Rng,
  opts: { element?: string; notes?: Record<string, string>; fixedOrder?: string[] } = {},
): MultipleChoiceQ {
  const options = opts.fixedOrder ?? shuffle([correct, ...wrong], rng);
  return {
    kind: "multipleChoice",
    id,
    prompt,
    options,
    answerIndex: options.indexOf(correct),
    explanation,
    element: opts.element,
    optionNotes: opts.notes ? options.map((o) => opts.notes![o]) : undefined,
  };
}

export function baseExplanation(locale: Locale, symbol: string): string {
  const el = BY_SYMBOL[symbol];
  const parts = [translate(locale, "explain.base", { symbol, name: elementName(locale, symbol), z: el.z })];
  if (el.latin) parts.push(translate(locale, "explain.latin", { latin: el.latin }));
  return parts.join(" ");
}

function positionExplanation(locale: Locale, symbol: string): string {
  const el = BY_SYMBOL[symbol];
  return translate(locale, "explain.position", { group: el.group, period: el.period });
}

function confusionNote(locale: Locale, symbol: string): string {
  return translate(locale, "explain.confusion", { symbol, name: elementName(locale, symbol) });
}

function nearbyNumbers(value: number, count: number, rng: Rng, min: number, max: number): string[] {
  const candidates = [value - 1, value + 1, value - 2, value + 2, value + 8, value - 8, value * 2, value + 10]
    .filter((n) => n >= min && n <= max && n !== value);
  const unique = [...new Set(candidates)];
  return sample(unique.slice(0, 6), count, rng).map(String);
}

function hiddenCells(target: string, rng: Rng): string[] {
  const el = BY_SYMBOL[target];
  const near = ELEMENTS.filter(
    (e) => e.symbol !== target && (e.group === el.group || e.period === el.period),
  ).map((e) => e.symbol);
  const picked = sample(near, 3, rng);
  if (picked.length < 3) {
    const rest = ALL_SYMBOLS.filter((s) => s !== target && !picked.includes(s));
    picked.push(...sample(rest, 3 - picked.length, rng));
  }
  return shuffle([target, ...picked], rng);
}

function buildTiles(symbol: string, rng: Rng): string[] {
  const letters = symbol.split("");
  const tiles = new Set<string>();
  letters.forEach((l) => {
    tiles.add(l);
    tiles.add(l === l.toUpperCase() ? l.toLowerCase() : l.toUpperCase());
  });
  const extraCount = 1 + Math.floor(rng() * 2);
  let guard = 0;
  while (tiles.size < Math.min(6, 4 + extraCount) && guard++ < 50) {
    const l = pick(LETTERS.split(""), rng);
    tiles.add(rng() < 0.5 ? l : l.toLowerCase());
  }
  return shuffle([...tiles], rng);
}

export function buildFromTemplate(template: TemplateId, symbol: string, ctx: TemplateContext): Question {
  const { locale, rng } = ctx;
  const el = BY_SYMBOL[symbol];
  const name = elementName(locale, symbol);
  const id = `${ctx.idPrefix}:${template}:${symbol}`;
  const t = (key: string, vars: Record<string, string | number> = {}) => translate(locale, key, vars);
  const explanation = baseExplanation(locale, symbol);
  const distractors = () => getDistractors(symbol, ctx.distractors, rng);
  const nameNotes = (syms: string[]) =>
    Object.fromEntries(syms.map((s) => [elementName(locale, s), confusionNote(locale, s)]));
  const symbolNotes = (syms: string[]) => Object.fromEntries(syms.map((s) => [s, confusionNote(locale, s)]));

  switch (template) {
    case "symbolToName": {
      const d = distractors();
      return mc(id, t("tpl.symbolToName", { symbol }), name, d.map((s) => elementName(locale, s)), explanation, rng, {
        element: symbol,
        notes: nameNotes(d),
      });
    }
    case "nameToSymbol": {
      const d = distractors();
      return mc(id, t("tpl.nameToSymbol", { name }), symbol, d, explanation, rng, {
        element: symbol,
        notes: symbolNotes(d),
      });
    }
    case "latinOrigin": {
      const d = distractors();
      return mc(
        id,
        t("tpl.latinOrigin", { symbol, latin: el.latin! }),
        name,
        d.map((s) => elementName(locale, s)),
        explanation,
        rng,
        { element: symbol, notes: nameNotes(d) },
      );
    }
    case "zToElement": {
      const d = distractors();
      return mc(id, t("tpl.zToElement", { z: el.z }), name, d.map((s) => elementName(locale, s)), explanation, rng, {
        element: symbol,
        notes: Object.fromEntries(
          d.map((s) => [
            elementName(locale, s),
            t("explain.confusionZ", { symbol: s, name: elementName(locale, s), z: BY_SYMBOL[s].z }),
          ]),
        ),
      });
    }
    case "elementToZ":
      return mc(id, t("tpl.elementToZ", { name }), String(el.z), nearbyNumbers(el.z, 3, rng, 1, 82), explanation, rng, {
        element: symbol,
      });
    case "nextElement": {
      const prev = BY_Z[el.z - 1].symbol;
      const d = getDistractors(symbol, ctx.distractors, rng).filter((s) => s !== prev).slice(0, 2);
      d.push(prev);
      return mc(
        id,
        t("tpl.nextElement", { name: elementName(locale, prev), z: el.z - 1 }),
        name,
        d.map((s) => elementName(locale, s)),
        t("explain.next", { z: el.z - 1, next: el.z, name }),
        rng,
        { element: symbol },
      );
    }
    case "trueFalseSymbol": {
      const isTrue = rng() < 0.5;
      const shown = isTrue ? symbol : distractors()[0];
      const exp = isTrue ? explanation : `${explanation} ${confusionNote(locale, shown)}`;
      return { kind: "trueFalse", id, prompt: t("tpl.trueFalseSymbol", { symbol: shown, name }), answer: isTrue, explanation: exp, element: symbol };
    }
    case "buildSymbol":
      return { kind: "buildSymbol", id, prompt: t("tpl.buildSymbol", { name }), tiles: buildTiles(symbol, rng), answer: symbol, explanation, element: symbol };
    case "typeSymbol":
      return { kind: "typeSymbol", id, prompt: t("tpl.typeSymbol", { name }), answer: symbol, explanation, element: symbol };
    case "typeName": {
      const info = elementInfo(locale, symbol);
      return {
        kind: "typeName",
        id,
        prompt: t("tpl.typeName", { symbol }),
        accepted: [info.name, ...info.synonyms],
        display: info.name,
        explanation,
        element: symbol,
      };
    }
    case "groupOf": {
      const wrong = sample(GROUP_OPTIONS.filter((g) => g !== el.group), 3, rng).map(String);
      return mc(id, t("tpl.groupOf", { name }), String(el.group), wrong, `${positionExplanation(locale, symbol)}`, rng, { element: symbol });
    }
    case "periodOf": {
      const wrong = sample(PERIOD_OPTIONS.filter((p) => p !== el.period), 3, rng).map(String);
      return mc(id, t("tpl.periodOf", { name }), String(el.period), wrong, positionExplanation(locale, symbol), rng, { element: symbol });
    }
    case "familyOf": {
      const labels = FAMILY_OPTIONS.map((f) => t(`family.${f}`));
      const correct = t(`family.${el.family}`);
      return mc(
        id,
        t("tpl.familyOf", { name }),
        correct,
        labels.filter((l) => l !== correct),
        `${t("explain.family", { family: correct })} ${positionExplanation(locale, symbol)}`,
        rng,
        { element: symbol },
      );
    }
    case "typeOf": {
      const labels = TYPE_OPTIONS.map((x) => t(`type.${x}`));
      const correct = t(`type.${el.type}`);
      return mc(id, t("tpl.typeOf", { name }), correct, labels.filter((l) => l !== correct), t("explain.type", { type: correct.toLowerCase() }), rng, {
        element: symbol,
        fixedOrder: labels,
      });
    }
    case "stateOf": {
      const labels = STATE_OPTIONS.map((x) => t(`state.${x}`));
      const correct = t(`state.${el.state}`);
      return mc(id, t("tpl.stateOf", { name }), correct, labels.filter((l) => l !== correct), t("explain.state", { state: correct.toLowerCase() }), rng, {
        element: symbol,
        fixedOrder: labels,
      });
    }
    case "locateInTable":
      return {
        kind: "locateInTable",
        id,
        prompt: t("tpl.locateInTable", { name }),
        target: symbol,
        hidden: hiddenCells(symbol, rng),
        explanation: `${explanation} ${positionExplanation(locale, symbol)}`,
        element: symbol,
      };
    case "matchPairs":
      throw new Error("matchPairs is built with buildMatchPairs");
  }
}

export function buildMatchPairs(symbols: string[], ctx: TemplateContext): Question {
  const pairs = symbols.map((s) => ({ symbol: s, name: elementName(ctx.locale, s) }));
  return {
    kind: "matchPairs",
    id: `${ctx.idPrefix}:matchPairs:${symbols.join("-")}`,
    prompt: translate(ctx.locale, "tpl.matchPairs"),
    pairs,
    explanation: translate(ctx.locale, "explain.match", {
      pairs: pairs.map((p) => `${p.symbol} = ${p.name}`).join(", "),
    }),
  };
}
