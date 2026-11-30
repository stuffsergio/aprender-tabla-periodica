import { ELEMENTS } from "../data/elements";
import { TYPE_BG } from "./colors";

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);
const PERIODS = [1, 2, 3, 4, 5, 6];

export type CellState = "correct" | "wrong" | "selected";

interface Props {
  /** Symbols rendered as blank "?" cells (locate mode). */
  hidden?: string[];
  /** Called when a clickable cell is pressed. */
  onCellClick?: (symbol: string) => void;
  /** Which cells are clickable. Defaults to all visible cells, or only hidden ones in locate mode. */
  clickable?: (symbol: string) => boolean;
  dimmed?: (symbol: string) => boolean;
  cellState?: (symbol: string) => CellState | undefined;
  highlightGroups?: number[];
  highlightPeriods?: number[];
  ariaLabel?: (symbol: string) => string;
}

const STATE_CLASS: Record<CellState, string> = {
  correct: "bg-correct text-white border-green-800",
  wrong: "bg-wrong text-white border-rose-800",
  selected: "bg-sky-200 border-sky-600",
};

export function PeriodicGrid({
  hidden = [],
  onCellClick,
  clickable,
  dimmed,
  cellState,
  highlightGroups = [],
  highlightPeriods = [],
  ariaLabel,
}: Props) {
  const isHidden = (s: string) => hidden.includes(s);
  const canClick = (s: string) => Boolean(onCellClick) && (clickable ? clickable(s) : hidden.length ? isHidden(s) : true);
  const highlighting = highlightGroups.length > 0 || highlightPeriods.length > 0;

  return (
    <div className="w-full overflow-x-auto pb-1">
      <div
        className="mx-auto grid min-w-[380px] gap-[2px] text-center"
        style={{ gridTemplateColumns: "1rem repeat(18, minmax(1.25rem, 1fr))" }}
      >
        {GROUPS.map((g) => (
          <div
            key={`g${g}`}
            className={`text-[9px] font-bold ${highlightGroups.includes(g) ? "text-ink" : "text-muted"}`}
            style={{ gridColumn: g + 1, gridRow: 1 }}
          >
            {g}
          </div>
        ))}
        {PERIODS.map((p) => (
          <div
            key={`p${p}`}
            className={`flex items-center justify-center text-[9px] font-bold ${highlightPeriods.includes(p) ? "text-ink" : "text-muted"}`}
            style={{ gridColumn: 1, gridRow: p + 1 }}
          >
            {p}
          </div>
        ))}
        {highlightGroups.map((g) => (
          <div
            key={`hg${g}`}
            aria-hidden
            className="rounded-md bg-sky-100"
            style={{ gridColumn: g + 1, gridRow: "2 / span 6" }}
          />
        ))}
        {highlightPeriods.map((p) => (
          <div
            key={`hp${p}`}
            aria-hidden
            className="rounded-md bg-sky-100"
            style={{ gridColumn: "2 / span 18", gridRow: p + 1 }}
          />
        ))}
        {ELEMENTS.map((el) => {
          const hide = isHidden(el.symbol);
          const state = cellState?.(el.symbol);
          const active = canClick(el.symbol);
          const inHighlight =
            !highlighting || highlightGroups.includes(el.group) || highlightPeriods.includes(el.period);
          const faded = dimmed?.(el.symbol) || !inHighlight;
          const base = hide
            ? "border-2 border-dashed border-muted bg-surface text-muted"
            : `${TYPE_BG[el.type]} border border-black/10`;
          const content = hide && (state === undefined || state === "selected") ? "?" : el.symbol;
          const Tag = active ? "button" : "div";
          return (
            <Tag
              key={el.symbol}
              type={active ? "button" : undefined}
              onClick={active ? () => onCellClick?.(el.symbol) : undefined}
              aria-label={ariaLabel?.(el.symbol)}
              className={`relative z-10 flex aspect-square items-center justify-center rounded-[4px] text-[10px] leading-none font-extrabold sm:text-xs ${
                state ? STATE_CLASS[state] : base
              } ${faded ? "opacity-30" : ""} ${active ? "hover:brightness-95" : ""}`}
              style={{ gridColumn: el.group + 1, gridRow: el.period + 1 }}
            >
              {content}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
