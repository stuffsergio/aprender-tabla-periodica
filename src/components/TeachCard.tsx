import { useTranslation } from "react-i18next";
import { BY_SYMBOL } from "../data/elements";
import { ElementTile } from "./ElementTile";
import { PeriodicGrid } from "./PeriodicGrid";

export function TeachCard({ symbol }: { symbol: string }) {
  const { t } = useTranslation();
  const el = BY_SYMBOL[symbol];
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <p className="text-sm font-extrabold tracking-widest text-sky-600 uppercase">{t("teach.newElement")}</p>
      <ElementTile symbol={symbol} size="lg" />
      <div>
        <h2 className="text-3xl font-extrabold">{t(`elements.${symbol}.name`)}</h2>
        <p className="mt-1 font-bold text-muted">
          Z = {el.z} · {t("teach.group", { n: el.group })} · {t("teach.period", { n: el.period })}
        </p>
      </div>
      <p className="max-w-sm text-lg">{t(`elements.${symbol}.fact`)}</p>
      {el.latin && symbol !== "S" && (
        <p className="rounded-xl bg-amber-50 px-4 py-2 font-bold text-amber-800">
          {symbol} ← {t("teach.latin", { latin: el.latin })}
        </p>
      )}
    </div>
  );
}

/** Renders text with **bold** segments. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <p className="max-w-sm text-lg">
      {parts.map((p, i) => (i % 2 ? <strong key={i} className="font-extrabold">{p}</strong> : p))}
    </p>
  );
}

const CARD_GRID: Record<string, { groups?: number[]; periods?: number[] }> = {
  "3.1": { groups: [1], periods: [3] },
  "3.2": { groups: [1, 2] },
  "3.4": {},
};

export function ConceptCard({ lessonId }: { lessonId: string }) {
  const { t } = useTranslation();
  const key = `l${lessonId.replace(".", "_")}`;
  const grid = CARD_GRID[lessonId] ?? {};
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-extrabold">{t(`lessons.${key}`)}</h2>
      <PeriodicGrid highlightGroups={grid.groups} highlightPeriods={grid.periods} />
      <RichText text={t(`conceptCards.${key}`)} />
    </div>
  );
}
