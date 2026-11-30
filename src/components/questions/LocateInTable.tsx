import { useTranslation } from "react-i18next";
import { BY_SYMBOL } from "../../data/elements";
import type { AnswerStatus, LocateQ } from "../../engine/types";
import { PeriodicGrid } from "../PeriodicGrid";

interface Props {
  question: LocateQ;
  selected: string | null;
  onSelect: (symbol: string) => void;
  result: AnswerStatus | null;
}

export function LocateInTable({ question, selected, onSelect, result }: Props) {
  const { t } = useTranslation();
  const locked = result !== null;
  return (
    <PeriodicGrid
      hidden={question.hidden}
      onCellClick={locked ? undefined : onSelect}
      ariaLabel={(s) =>
        question.hidden.includes(s)
          ? `? · ${t("table.group")} ${BY_SYMBOL[s].group} · ${t("table.period")} ${BY_SYMBOL[s].period}`
          : t(`elements.${s}.name`)
      }
      cellState={(s) => {
        if (locked && s === question.target) return "correct";
        if (locked && s === selected) return "wrong";
        if (!locked && s === selected) return "selected";
        return undefined;
      }}
    />
  );
}
