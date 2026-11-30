import type { ChemElement } from "../engine/types";

export const ELEMENTS: ChemElement[] = [
  { z: 1, symbol: "H", group: 1, period: 1, type: "nonmetal", family: "hydrogen", state: "gas", confusableWith: ["He", "Hg"] },
  { z: 2, symbol: "He", group: 18, period: 1, type: "nobleGas", family: "nobleGas", state: "gas", confusableWith: ["H", "Hg"] },
  { z: 3, symbol: "Li", group: 1, period: 2, type: "metal", family: "alkali", state: "solid", confusableWith: ["Be", "Na"] },
  { z: 4, symbol: "Be", group: 2, period: 2, type: "metal", family: "alkalineEarth", state: "solid", confusableWith: ["B", "Br"] },
  { z: 5, symbol: "B", group: 13, period: 2, type: "metalloid", family: "boronGroup", state: "solid", confusableWith: ["Be", "Br"] },
  { z: 6, symbol: "C", group: 14, period: 2, type: "nonmetal", family: "carbonGroup", state: "solid", confusableWith: ["Ca", "Cl", "Cu"] },
  { z: 7, symbol: "N", group: 15, period: 2, type: "nonmetal", family: "nitrogenGroup", state: "gas", confusableWith: ["Na", "Ne"] },
  { z: 8, symbol: "O", group: 16, period: 2, type: "nonmetal", family: "oxygenGroup", state: "gas", confusableWith: ["Au"] },
  { z: 9, symbol: "F", group: 17, period: 2, type: "nonmetal", family: "halogen", state: "gas", confusableWith: ["Fe"] },
  { z: 10, symbol: "Ne", group: 18, period: 2, type: "nobleGas", family: "nobleGas", state: "gas", confusableWith: ["N", "Na"] },
  { z: 11, symbol: "Na", group: 1, period: 3, type: "metal", family: "alkali", state: "solid", latin: "natrium", confusableWith: ["S", "N", "Ne"] },
  { z: 12, symbol: "Mg", group: 2, period: 3, type: "metal", family: "alkalineEarth", state: "solid", confusableWith: ["Hg"] },
  { z: 13, symbol: "Al", group: 13, period: 3, type: "metal", family: "boronGroup", state: "solid", confusableWith: ["Ag", "Ar"] },
  { z: 14, symbol: "Si", group: 14, period: 3, type: "metalloid", family: "carbonGroup", state: "solid", confusableWith: ["S", "Na"] },
  { z: 15, symbol: "P", group: 15, period: 3, type: "nonmetal", family: "nitrogenGroup", state: "solid", confusableWith: ["K", "Pb"] },
  { z: 16, symbol: "S", group: 16, period: 3, type: "nonmetal", family: "oxygenGroup", state: "solid", confusableWith: ["Si", "Na"] },
  { z: 17, symbol: "Cl", group: 17, period: 3, type: "nonmetal", family: "halogen", state: "gas", confusableWith: ["C", "Ca"] },
  { z: 18, symbol: "Ar", group: 18, period: 3, type: "nobleGas", family: "nobleGas", state: "gas", confusableWith: ["Ag", "Al"] },
  { z: 19, symbol: "K", group: 1, period: 4, type: "metal", family: "alkali", state: "solid", latin: "kalium", confusableWith: ["P", "Kr", "Ca"] },
  { z: 20, symbol: "Ca", group: 2, period: 4, type: "metal", family: "alkalineEarth", state: "solid", confusableWith: ["C", "K", "Cl"] },
  { z: 26, symbol: "Fe", group: 8, period: 4, type: "metal", family: "transition", state: "solid", latin: "ferrum", confusableWith: ["F"] },
  { z: 29, symbol: "Cu", group: 11, period: 4, type: "metal", family: "transition", state: "solid", latin: "cuprum", confusableWith: ["C", "Ca"] },
  { z: 30, symbol: "Zn", group: 12, period: 4, type: "metal", family: "transition", state: "solid", confusableWith: [] },
  { z: 35, symbol: "Br", group: 17, period: 4, type: "nonmetal", family: "halogen", state: "liquid", confusableWith: ["B", "Be"] },
  { z: 36, symbol: "Kr", group: 18, period: 4, type: "nobleGas", family: "nobleGas", state: "gas", confusableWith: ["K"] },
  { z: 47, symbol: "Ag", group: 11, period: 5, type: "metal", family: "transition", state: "solid", latin: "argentum", confusableWith: ["Au", "Ar", "Al"] },
  { z: 53, symbol: "I", group: 17, period: 5, type: "nonmetal", family: "halogen", state: "solid", confusableWith: [] },
  { z: 54, symbol: "Xe", group: 18, period: 5, type: "nobleGas", family: "nobleGas", state: "gas", confusableWith: [] },
  { z: 79, symbol: "Au", group: 11, period: 6, type: "metal", family: "transition", state: "solid", latin: "aurum", confusableWith: ["Ag", "O"] },
  { z: 80, symbol: "Hg", group: 12, period: 6, type: "metal", family: "transition", state: "liquid", latin: "hydrargyrum", confusableWith: ["H", "He", "Mg"] },
  { z: 82, symbol: "Pb", group: 14, period: 6, type: "metal", family: "carbonGroup", state: "solid", latin: "plumbum", confusableWith: ["P"] },
];

export const BY_SYMBOL: Record<string, ChemElement> = Object.fromEntries(
  ELEMENTS.map((e) => [e.symbol, e]),
);

export const BY_Z: Record<number, ChemElement> = Object.fromEntries(ELEMENTS.map((e) => [e.z, e]));

export const ALL_SYMBOLS = ELEMENTS.map((e) => e.symbol);
