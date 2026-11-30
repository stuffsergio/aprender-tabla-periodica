export type Locale = "es" | "pt";
export type ElementType = "metal" | "nonmetal" | "metalloid" | "nobleGas";
export type Family =
  | "alkali"
  | "alkalineEarth"
  | "transition"
  | "boronGroup"
  | "carbonGroup"
  | "nitrogenGroup"
  | "oxygenGroup"
  | "halogen"
  | "nobleGas"
  | "hydrogen";
export type State = "solid" | "liquid" | "gas";

export interface ChemElement {
  z: number;
  symbol: string;
  group: number;
  period: number;
  type: ElementType;
  family: Family;
  state: State;
  latin?: string;
  confusableWith: string[];
}

export type TemplateId =
  | "symbolToName"
  | "nameToSymbol"
  | "trueFalseSymbol"
  | "matchPairs"
  | "buildSymbol"
  | "typeSymbol"
  | "typeName"
  | "zToElement"
  | "elementToZ"
  | "nextElement"
  | "latinOrigin"
  | "groupOf"
  | "periodOf"
  | "familyOf"
  | "typeOf"
  | "stateOf"
  | "locateInTable";

export type Level = 1 | 2 | 3;

export interface Lesson {
  id: string;
  level: Level;
  newElements: string[];
  reviewElements: string[];
  questionCount: number;
  templates: TemplateId[];
  /** Lesson ids whose concept questions can appear in this lesson. */
  conceptPool: string[];
  conceptRatio: number;
  conceptCard?: boolean;
}

export type QuestionKind =
  | "multipleChoice"
  | "trueFalse"
  | "matchPairs"
  | "buildSymbol"
  | "typeSymbol"
  | "typeName"
  | "locateInTable";

interface BaseQuestion {
  id: string;
  prompt: string;
  explanation: string;
  /** Element the question is about (used to track weak elements). */
  element?: string;
}

export interface MultipleChoiceQ extends BaseQuestion {
  kind: "multipleChoice";
  options: string[];
  answerIndex: number;
  /** Extra hint shown when a given wrong option is chosen. */
  optionNotes?: (string | undefined)[];
}

export interface TrueFalseQ extends BaseQuestion {
  kind: "trueFalse";
  answer: boolean;
}

export interface MatchPairsQ extends BaseQuestion {
  kind: "matchPairs";
  pairs: { symbol: string; name: string }[];
}

export interface BuildSymbolQ extends BaseQuestion {
  kind: "buildSymbol";
  tiles: string[];
  answer: string;
}

export interface TypeSymbolQ extends BaseQuestion {
  kind: "typeSymbol";
  answer: string;
}

export interface TypeNameQ extends BaseQuestion {
  kind: "typeName";
  accepted: string[];
  display: string;
}

export interface LocateQ extends BaseQuestion {
  kind: "locateInTable";
  target: string;
  hidden: string[];
}

export type Question =
  | MultipleChoiceQ
  | TrueFalseQ
  | MatchPairsQ
  | BuildSymbolQ
  | TypeSymbolQ
  | TypeNameQ
  | LocateQ;

export type ConceptDef =
  | { id: string; type: "mc"; prompt: string; options: string[]; explanation: string }
  | { id: string; type: "tf"; prompt: string; answer: boolean; explanation: string };

export type AnswerStatus = "correct" | "almost" | "wrong";
