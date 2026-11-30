import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { useAppStore } from "../store/useAppStore";
import type { Locale } from "../engine/types";
import { RESOURCES } from "./resources";

const HTML_LANG: Record<Locale, string> = { es: "es", pt: "pt-PT" };

function applyLocale(locale: Locale) {
  document.documentElement.lang = HTML_LANG[locale];
  document.title = RESOURCES[locale].app.title;
}

const initial = useAppStore.getState().locale;

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: RESOURCES.es },
    pt: { translation: RESOURCES.pt },
  },
  lng: initial,
  fallbackLng: "es",
  interpolation: { escapeValue: false },
  returnObjects: false,
});
applyLocale(initial);

useAppStore.subscribe((state, prev) => {
  if (state.locale !== prev.locale) {
    i18n.changeLanguage(state.locale);
    applyLocale(state.locale);
  }
});

export default i18n;
