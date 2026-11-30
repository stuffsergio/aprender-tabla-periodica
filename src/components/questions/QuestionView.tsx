import { useTranslation } from "react-i18next";
import type { AnswerStatus, Question } from "../../engine/types";
import { BuildSymbol } from "./BuildSymbol";
import { LocateInTable } from "./LocateInTable";
import { MatchPairs } from "./MatchPairs";
import { OptionList } from "./OptionList";
import { TypeAnswer } from "./TypeAnswer";

export type AnswerValue = number | boolean | string | null;

interface Props {
  question: Question;
  answer: AnswerValue;
  onAnswer: (value: AnswerValue) => void;
  onSubmit: () => void;
  onMatchComplete: (mistakes: number) => void;
  result: AnswerStatus | null;
}

export function QuestionView({ question: q, answer, onAnswer, onSubmit, onMatchComplete, result }: Props) {
  const { t } = useTranslation();

  switch (q.kind) {
    case "multipleChoice":
      return (
        <OptionList
          options={q.options}
          selected={typeof answer === "number" ? answer : null}
          onSelect={onAnswer}
          correctIndex={q.answerIndex}
          result={result}
        />
      );
    case "trueFalse":
      return (
        <OptionList
          options={[t("tf.true"), t("tf.false")]}
          selected={answer === null ? null : answer ? 0 : 1}
          onSelect={(i) => onAnswer(i === 0)}
          correctIndex={q.answer ? 0 : 1}
          result={result}
          columns={2}
        />
      );
    case "matchPairs":
      return <MatchPairs question={q} onComplete={onMatchComplete} />;
    case "buildSymbol":
      return <BuildSymbol question={q} onChange={onAnswer} result={result} />;
    case "typeSymbol":
    case "typeName":
      return (
        <TypeAnswer
          value={typeof answer === "string" ? answer : ""}
          onChange={onAnswer}
          onSubmit={onSubmit}
          result={result}
          mode={q.kind === "typeSymbol" ? "symbol" : "name"}
        />
      );
    case "locateInTable":
      return (
        <LocateInTable
          question={q}
          selected={typeof answer === "string" ? answer : null}
          onSelect={onAnswer}
          result={result}
        />
      );
  }
}
