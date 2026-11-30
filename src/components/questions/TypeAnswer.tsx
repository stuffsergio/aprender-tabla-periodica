import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { AnswerStatus } from "../../engine/types";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  result: AnswerStatus | null;
  mode: "symbol" | "name";
}

export function TypeAnswer({ value, onChange, onSubmit, result, mode }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const style =
    result === "correct"
      ? "border-correct bg-correct-soft"
      : result
        ? "border-wrong bg-wrong-soft"
        : "border-line bg-surface focus:border-sky-500";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={result !== null}
        maxLength={mode === "symbol" ? 3 : 24}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
        aria-label={mode === "symbol" ? t("input.symbolPlaceholder") : t("input.placeholder")}
        placeholder={mode === "symbol" ? t("input.symbolPlaceholder") : t("input.placeholder")}
        className={`w-full rounded-2xl border-2 px-5 py-4 font-extrabold outline-none ${
          mode === "symbol" ? "text-center text-5xl" : "text-2xl"
        } ${style}`}
      />
    </form>
  );
}
