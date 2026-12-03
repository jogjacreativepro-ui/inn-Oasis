"use client";

import { usePathname } from "next/navigation";
import { LANGS, localePath, stripLang } from "@/lib/i18n";
import { useI18n } from "./lang-provider";

/**
 * Tombol EN | ID: tautan ke halaman yang sama dalam bahasa lain (Inggris tanpa awalan, Indonesia di /id/).
 * Saringan di alamat (?location=...) ikut dibawa saat diklik. size "lg" untuk panel menu ponsel (target sentuh 44px).
 */
export function LanguageSwitch({ size = "sm" }: { size?: "sm" | "lg" }) {
  const { lang, t } = useI18n();
  const base = stripLang(usePathname().replace(/\/?$/, "/"));
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-0.5">
      {LANGS.map((l) => {
        const href = localePath(l, base);
        return (
          <a
            key={l}
            href={href}
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            onClick={(e) => {
              e.currentTarget.href = href + window.location.search;
            }}
            className={`inline-flex items-center rounded-full font-semibold tracking-wide transition-colors aria-[current]:bg-forest aria-[current]:text-ivory ${
              size === "lg" ? "min-h-11 px-4 text-sm" : "min-h-9 px-3 text-xs"
            } ${l === lang ? "" : "text-charcoal/75 hover:text-forest"}`}
          >
            {/* Huruf kapital hanya di teks yang terlihat; pembaca layar membaca nama bahasa lengkap */}
            <span aria-hidden="true" className="uppercase">{l}</span>
            <span className="sr-only" lang={l}>{t.langNames[l]}</span>
          </a>
        );
      })}
    </div>
  );
}
