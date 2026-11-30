import type { Locale } from "../engine/types";
import { es, type Resources } from "./es";
import { pt } from "./pt";
import { conceptsEs } from "../content/concepts.es";
import { conceptsPt } from "../content/concepts.pt";

export const RESOURCES: Record<Locale, Resources> = { es, pt };
export const CONCEPTS = { es: conceptsEs, pt: conceptsPt };

type Vars = Record<string, string | number>;

/** Minimal translator for non-React code, compatible with i18next `{{var}}` syntax. */
export function translate(locale: Locale, key: string, vars: Vars = {}): string {
  let node: unknown = RESOURCES[locale];
  for (const part of key.split(".")) {
    node = (node as Record<string, unknown> | undefined)?.[part];
  }
  if (typeof node !== "string") return key;
  return node.replace(/\{\{(\w+)\}\}/g, (_, v: string) => String(vars[v] ?? ""));
}

export function elementName(locale: Locale, symbol: string): string {
  return RESOURCES[locale].elements[symbol as keyof Resources["elements"]].name;
}

export function elementInfo(locale: Locale, symbol: string) {
  return RESOURCES[locale].elements[symbol as keyof Resources["elements"]];
}
