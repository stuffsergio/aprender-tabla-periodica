import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../components/Button";
import type { Locale } from "../engine/types";
import { useAppStore } from "../store/useAppStore";

const LANGUAGES: { id: Locale; label: string }[] = [
  { id: "es", label: "Español" },
  { id: "pt", label: "Português" },
];

export function SettingsScreen() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);
  const soundOn = useAppStore((s) => s.soundOn);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const [confirming, setConfirming] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="mx-auto max-w-md px-5 pt-6 pb-32">
      <h1 className="mb-6 text-2xl font-extrabold">{t("settings.title")}</h1>

      <section className="mb-6 rounded-2xl border-2 border-line bg-surface p-5">
        <h2 id="lang-label" className="mb-3 font-extrabold">
          {t("settings.language")}
        </h2>
        <div role="radiogroup" aria-labelledby="lang-label" className="grid grid-cols-2 gap-2 rounded-2xl bg-bg p-1">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              role="radio"
              aria-checked={locale === lang.id}
              lang={lang.id === "pt" ? "pt-PT" : "es"}
              onClick={() => setLocale(lang.id)}
              className={`rounded-xl py-3 font-extrabold ${
                locale === lang.id ? "bg-surface text-sky-600 shadow-sm ring-2 ring-sky-500" : "text-muted"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-6 flex items-center justify-between rounded-2xl border-2 border-line bg-surface p-5">
        <div>
          <h2 className="font-extrabold">{t("settings.sound")}</h2>
          <p className="text-sm text-muted">{soundOn ? t("settings.soundOn") : t("settings.soundOff")}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={soundOn}
          aria-label={t("settings.sound")}
          onClick={toggleSound}
          className={`relative h-8 w-14 rounded-full transition-colors ${soundOn ? "bg-easy" : "bg-line"}`}
        >
          <span
            className={`absolute top-1 left-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${
              soundOn ? "translate-x-6" : ""
            }`}
          />
        </button>
      </section>

      <section className="rounded-2xl border-2 border-line bg-surface p-5">
        {confirming ? (
          <>
            <p className="mb-4 font-bold">{t("settings.resetConfirm")}</p>
            <div className="grid grid-cols-2 gap-3">
              <Button tone="neutral" onClick={() => setConfirming(false)}>
                {t("settings.cancel")}
              </Button>
              <Button
                tone="wrong"
                onClick={() => {
                  resetProgress();
                  setConfirming(false);
                  setResetDone(true);
                }}
              >
                {t("settings.confirm")}
              </Button>
            </div>
          </>
        ) : (
          <Button
            tone="neutral"
            block
            className="text-wrong"
            onClick={() => {
              setResetDone(false);
              setConfirming(true);
            }}
          >
            {t("settings.reset")}
          </Button>
        )}
        {resetDone && (
          <p className="mt-3 text-center font-bold text-correct" role="status">
            {t("settings.resetDone")}
          </p>
        )}
      </section>

      <p className="mt-8 text-center text-sm text-muted">
        {t("app.title")} · {t("app.version")}
      </p>
    </div>
  );
}
