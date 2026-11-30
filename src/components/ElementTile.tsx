import { useTranslation } from "react-i18next";
import { BY_SYMBOL } from "../data/elements";
import { TYPE_BG } from "./colors";

const SIZES = {
  sm: { box: "h-14 w-14 rounded-xl", z: "text-[10px]", symbol: "text-xl", name: "text-[9px]" },
  md: { box: "h-24 w-24 rounded-2xl", z: "text-xs", symbol: "text-4xl", name: "text-xs" },
  lg: { box: "h-40 w-40 rounded-3xl", z: "text-base", symbol: "text-7xl", name: "text-base" },
};

export function ElementTile({ symbol, size = "md", showName = true }: { symbol: string; size?: keyof typeof SIZES; showName?: boolean }) {
  const { t } = useTranslation();
  const el = BY_SYMBOL[symbol];
  const s = SIZES[size];
  return (
    <div className={`relative flex flex-col items-center justify-center border-2 border-black/10 ${TYPE_BG[el.type]} ${s.box}`}>
      <span className={`absolute top-1.5 left-2 font-bold text-ink/70 ${s.z}`}>{el.z}</span>
      <span className={`leading-none font-extrabold ${s.symbol}`}>{symbol}</span>
      {showName && <span className={`mt-1 truncate px-1 font-bold text-ink/80 ${s.name}`}>{t(`elements.${symbol}.name`)}</span>}
    </div>
  );
}
