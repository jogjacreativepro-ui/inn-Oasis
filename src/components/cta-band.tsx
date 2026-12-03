import Link from "next/link";
import { whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";
import { Reveal } from "./reveal";

/**
 * Ajakan penutup selebar layar di atas foto malam kota (Home, About).
 * Kelas `cta-band` membuat footer menyambung tanpa celah bila ini elemen terakhir halaman (globals.css).
 */
export function CtaBand({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <section aria-labelledby="cta-title" className="cta-band relative isolate mt-[136px] overflow-hidden bg-charcoal">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/cta-night.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_38%] opacity-72"
      />
      {/* Dua scrim: dari bawah menyatu dengan footer, dari kiri untuk keterbacaan teks */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-charcoal)_0%,transparent_45%),linear-gradient(to_right,color-mix(in_srgb,var(--color-charcoal)_90%,transparent)_0%,color-mix(in_srgb,var(--color-charcoal)_55%,transparent)_55%,color-mix(in_srgb,var(--color-charcoal)_15%,transparent)_100%)]"
      />
      <Reveal className="container-page flex flex-col items-start gap-5 pt-32 pb-[136px]">
        <h2
          id="cta-title"
          className="stretch-wide max-w-[700px] text-[clamp(38px,5vw,66px)] leading-[1.04] font-normal tracking-[-0.035em] text-ivory"
        >
          {t.cta.titleBefore} <em className="accent text-terracotta">{t.cta.titleAccent}</em>
        </h2>
        <p className="max-w-[520px] text-[17px] leading-[1.6] text-ivory/82">{t.cta.text}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href={localePath(lang, "/contact/")} className="btn-light min-h-12 px-6">
            {t.common.sendEnquiry}
            <ArrowRightIcon />
          </Link>
          <a href={whatsappLink(t.wa.ask)} className="btn-outline-light min-h-12 gap-1.5 px-6">
            {t.common.chatWhatsApp}
            <ArrowUpRightIcon />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/** Label kecil di atas judul bagian ("◉ About Inn Oasis"). */
export function SectionLabel({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <span className={`stretch-wide inline-flex items-center gap-1.5 text-sm ${light ? "text-ivory/75" : "text-muted"}`}>
      <span aria-hidden="true" className={`grid size-4 place-items-center rounded-full border ${light ? "border-ivory/75" : "border-muted"}`}>
        <span className={`size-1.5 rounded-full ${light ? "bg-ivory/75" : "bg-muted"}`} />
      </span>
      {children}
    </span>
  );
}
