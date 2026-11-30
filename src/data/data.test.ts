import { describe, expect, it } from "vitest";
import { ELEMENTS, BY_SYMBOL } from "./elements";
import { LESSONS } from "./lessons";
import { RESOURCES } from "../i18n/resources";
import { conceptsEs } from "../content/concepts.es";
import { conceptsPt } from "../content/concepts.pt";

describe("elements", () => {
  it("has 31 elements with unique Z and symbols", () => {
    expect(ELEMENTS).toHaveLength(31);
    expect(new Set(ELEMENTS.map((e) => e.z)).size).toBe(31);
    expect(new Set(ELEMENTS.map((e) => e.symbol)).size).toBe(31);
  });

  it("only references existing confusable elements", () => {
    for (const e of ELEMENTS) for (const c of e.confusableWith) expect(BY_SYMBOL[c], `${e.symbol} → ${c}`).toBeDefined();
  });

  it("has a name and fact in every locale", () => {
    for (const locale of ["es", "pt"] as const) {
      for (const e of ELEMENTS) {
        const info = RESOURCES[locale].elements[e.symbol as keyof (typeof RESOURCES)["es"]["elements"]];
        expect(info?.name, `${locale} ${e.symbol}`).toBeTruthy();
        expect(info?.fact, `${locale} ${e.symbol}`).toBeTruthy();
      }
    }
  });
});

describe("lessons", () => {
  it("has 14 lessons covering the 31 elements", () => {
    expect(LESSONS).toHaveLength(14);
    const all = new Set(LESSONS.flatMap((l) => [...l.newElements, ...l.reviewElements]));
    expect(all.size).toBe(31);
  });

  it("introduces every element only once", () => {
    const news = LESSONS.flatMap((l) => l.newElements);
    expect(new Set(news).size).toBe(news.length);
  });

  it("every lesson has concept questions in its pool", () => {
    for (const l of LESSONS) {
      const own = conceptsEs.filter((c) => c.id.startsWith(`c${l.id}.`));
      expect(own.length, l.id).toBeGreaterThan(0);
    }
  });
});

describe("concepts", () => {
  it("es and pt have the same ids, types, options and answers", () => {
    expect(conceptsPt.map((c) => c.id)).toEqual(conceptsEs.map((c) => c.id));
    conceptsEs.forEach((es, i) => {
      const pt = conceptsPt[i];
      expect(pt.type, es.id).toBe(es.type);
      if (es.type === "mc" && pt.type === "mc") {
        expect(pt.options.length, es.id).toBe(es.options.length);
        expect(new Set(pt.options).size, es.id).toBe(pt.options.length);
      }
      if (es.type === "tf" && pt.type === "tf") expect(pt.answer, es.id).toBe(es.answer);
    });
  });

  it("has unique ids and 4 unique options per multiple choice", () => {
    expect(new Set(conceptsEs.map((c) => c.id)).size).toBe(conceptsEs.length);
    for (const c of conceptsEs) {
      if (c.type === "mc") {
        expect(c.options, c.id).toHaveLength(4);
        expect(new Set(c.options).size, c.id).toBe(4);
      }
    }
  });
});

describe("ui strings", () => {
  it("pt has every key that es has", () => {
    const keys = (o: object, prefix = ""): string[] =>
      Object.entries(o).flatMap(([k, v]) =>
        v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
      );
    expect(keys(RESOURCES.pt).sort()).toEqual(keys(RESOURCES.es).sort());
  });
});
