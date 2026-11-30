import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../components/Button";
import { TYPE_BG } from "../components/colors";
import { ElementTile } from "../components/ElementTile";
import { PeriodicGrid } from "../components/PeriodicGrid";
import { BY_SYMBOL } from "../data/elements";
import type { ElementType } from "../engine/types";
import { unlockedElements, useAppStore } from "../store/useAppStore";

const TYPES: ElementType[] = ["metal", "nonmetal", "metalloid", "nobleGas"];

export function TableScreen() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const progress = useAppStore((s) => s.progress);
  const unlocked = useMemo(() => unlockedElements(progress), [progress]);
  const [selected, setSelected] = useState<string | null>(null);
  const el = selected ? BY_SYMBOL[selected] : null;

  return (
    <div className="mx-auto max-w-md px-4 pt-6 pb-32">
      <h1 className="text-2xl font-extrabold">{t("table.title")}</h1>
      <p className="mb-5 font-bold text-muted">{t("table.subtitle")}</p>

      <PeriodicGrid
        onCellClick={setSelected}
        dimmed={(s) => !unlocked.has(s)}
        ariaLabel={(s) => t(`elements.${s}.name`)}
      />

      <h2 className="mt-6 mb-2 text-sm font-extrabold tracking-widest text-muted uppercase">{t("table.legend")}</h2>
      <ul className="grid grid-cols-2 gap-2">
        {TYPES.map((type) => (
          <li key={type} className="flex items-center gap-2 font-bold">
            <span className={`h-5 w-5 rounded-md border border-black/10 ${TYPE_BG[type]}`} />
            {t(`type.${type}`)}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{t("table.lockedHint")}</p>

      <AnimatePresence>
        {el && selected && (
          <motion.div
            className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal
              aria-label={t(`elements.${selected}.name`)}
              className="w-full max-w-md rounded-t-3xl bg-surface px-6 pt-6 pb-8 sm:rounded-3xl"
              initial={reduce ? { opacity: 0 } : { y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: 60, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center gap-4">
                <ElementTile symbol={selected} size="md" showName={false} />
                <div>
                  <h2 className="text-2xl font-extrabold">{t(`elements.${selected}.name`)}</h2>
                  <p className="font-bold text-muted">{t(`type.${el.type}`)}</p>
                </div>
              </div>
              <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <Info label={t("table.z")} value={el.z} />
                <Info label={t("table.group")} value={el.group} />
                <Info label={t("table.period")} value={el.period} />
                <Info label={t("table.state")} value={t(`state.${el.state}`)} />
                <Info label={t("table.family")} value={t(`family.${el.family}`)} />
              </dl>
              <p className="mb-6 text-lg">{t(`elements.${selected}.fact`)}</p>
              <Button tone="neutral" block onClick={() => setSelected(null)} autoFocus>
                {t("table.close")}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="font-bold text-muted">{label}</dt>
      <dd className="text-base font-extrabold">{value}</dd>
    </div>
  );
}
