import Link from "next/link";
import { nav, site } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { Logo } from "./logo";
import { WhatsAppIcon } from "./icons";
import { InterestForm } from "./interest-form";

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/16 bg-ivory/6 px-4 py-[9px] text-sm text-ivory hover:bg-ivory/12 focus-visible:outline-ivory";
const columnLabel = "text-xs font-semibold tracking-[0.14em] text-ivory/60 uppercase";
// Empat kolom dengan garis vertikal (desktop); di bawah 1024px bertumpuk dengan garis horizontal.
const column =
  "flex flex-col gap-4 border-t border-ivory/14 py-7 first:border-t-0 lg:border-t-0 lg:border-r lg:px-8 lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <footer className="site-footer overflow-hidden bg-charcoal text-ivory/80">
      <div className="container-page">
        <div className="footer-grid grid lg:grid-cols-4">
          <div className={column}>
            <Logo lang={lang} tone="light" />
            <p className="max-w-[300px] text-sm leading-[22px]">{t.footer.description}</p>
          </div>
          <div className={column}>
            <p className={columnLabel}>{t.footer.navigation}</p>
            <nav aria-label={t.footer.navAria} className="flex flex-wrap gap-2">
              {nav.map((n) => (
                <Link key={n.href} href={localePath(lang, n.href)} className={pill}>{t.nav[n.key]}</Link>
              ))}
            </nav>
          </div>
          <div className={column}>
            <p className={columnLabel}>{t.footer.contact}</p>
            <div className="flex flex-col items-start gap-2">
              <a href={whatsappLink()} className={pill}>
                <WhatsAppIcon />
                {site.whatsappDisplay}
              </a>
              <a href={whatsappLink(undefined, site.indonesiaNumber)} className={pill}>
                <WhatsAppIcon />
                {site.indonesiaDisplay}
              </a>
              <a href={`mailto:${site.email}`} className={`${pill} break-all`}>{site.email}</a>
            </div>
          </div>
          <div className={column}>
            <InterestForm />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ivory/14 py-2 text-[13px] leading-[18px] text-ivory/62">
          <span>&copy; {new Date().getFullYear()} {site.name} · <span className="whitespace-nowrap">ABN {site.abn}</span></span>
          <span>{site.tagline}</span>
          <span className="flex flex-wrap gap-x-5">
            <Link href={localePath(lang, "/house-rules/")} className="inline-flex min-h-11 items-center text-ivory/80 hover:text-ivory">{t.footer.houseRules}</Link>
            <Link href={localePath(lang, "/privacy/")} className="inline-flex min-h-11 items-center text-ivory/80 hover:text-ivory">{t.footer.privacy}</Link>
            <Link href={localePath(lang, "/terms/")} className="inline-flex min-h-11 items-center text-ivory/80 hover:text-ivory">{t.footer.terms}</Link>
          </span>
        </div>
      </div>

      {/* Lambang + tulisan "Inn Oasis" resmi berukuran besar (emas asli), utuh menempel dekat tepi bawah. Dekorasi saja. */}
      <div
        aria-hidden="true"
        className="flex h-[min(13.8vw,182px)] items-start justify-center gap-[2vw] overflow-hidden px-6 pt-[min(0.6vw,8px)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/logo-mark.webp" alt="" width={316} height={464} className="h-[min(12.4vw,164px)] w-auto" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/logo-script.webp" alt="" width={838} height={236} className="h-[min(12.4vw,164px)] w-auto" />
      </div>
    </footer>
  );
}
