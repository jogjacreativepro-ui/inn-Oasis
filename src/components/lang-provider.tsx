"use client";

import { createContext, useContext, type ReactNode } from "react";
import { clientDictionaries } from "@/content/i18n/client";
import { DEFAULT_LANG, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>(DEFAULT_LANG);

/** Menyalurkan bahasa aktif (dari cookie, dibaca di layout) ke komponen client. */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Bahasa aktif + teks komponen client (src/content/i18n/client.ts). */
export function useI18n() {
  const lang = useContext(LangContext);
  return { lang, t: clientDictionaries[lang] };
}
