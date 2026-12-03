import { fromPrice } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import type { Lang } from "@/lib/i18n";
import type { Location, PropertyCardData } from "@/lib/queries";
import { HouseGlyph, LogoMark, MenuIcon, SearchIcon, WhatsAppIcon } from "./icons";

/**
 * Versi mini Home di bingkai ponsel ("Every home, one chat away"). Gambar statis berisi data asli
 * (foto area dan dua properti unggulan); seluruhnya satu gambar bagi pembaca layar.
 */
export function PhoneMockup({ lang, areas, homes }: { lang: Lang; areas: Location[]; homes: PropertyCardData[] }) {
  const t = dictionaries[lang];
  return (
    <div
      role="img"
      aria-label={t.phone.aria}
      className="relative z-[1] h-[572px] w-[276px] flex-none rounded-[46px] border border-line bg-white p-2.5 shadow-[0_25px_50px_-12px_color-mix(in_srgb,var(--color-charcoal)_28%,transparent)]"
    >
      <div aria-hidden="true" className="relative flex h-full flex-col gap-3.5 overflow-hidden rounded-[36px] bg-ivory px-3.5 pt-5 pb-3.5 text-left">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <LogoMark className="size-[22px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/logo-wordmark.webp" alt="" width={838} height={278} className="h-6 w-auto brightness-[.72]" />
          </span>
          <span className="grid size-[30px] place-items-center rounded-full border border-line bg-white text-charcoal">
            <MenuIcon className="size-3.5" />
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] leading-[14px] text-muted">{t.phone.welcome}</span>
          <span className="text-[21px] leading-[1.12] font-bold tracking-[-0.03em] text-charcoal">{t.phone.headline}</span>
        </div>
        <div className="flex h-9 items-center gap-2 rounded-full bg-white pr-1.5 pl-3.5 shadow-[0_8px_14px_-6px_color-mix(in_srgb,var(--color-charcoal)_16%,transparent)]">
          <span className="flex-1 text-[11px] text-muted">{t.phone.search}</span>
          <span className="grid size-[26px] place-items-center rounded-full bg-charcoal text-ivory">
            <SearchIcon className="size-3" />
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {areas.map((a, i) => (
            <span key={a.id} className="flex flex-col items-center gap-1">
              {a.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.cover.srcSmall} alt="" loading="lazy" className="size-[50px] rounded-full object-cover" />
              ) : (
                <span className={`grid size-[50px] place-items-center rounded-full ${i % 2 ? "bg-sage" : "bg-forest"}`}>
                  <HouseGlyph className={`size-[18px] ${i % 2 ? "fill-forest" : "fill-sage"}`} />
                </span>
              )}
              <span className="max-w-full truncate text-[9px] leading-3 text-charcoal">
                {a.country === "ID" ? a.city : a.name.replace(/^Melbourne /, "")}
              </span>
            </span>
          ))}
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-[13px] leading-4 font-semibold tracking-[-0.01em] text-charcoal">{t.phone.featured}</span>
          <span className="text-[10px] leading-[14px] text-forest">{t.phone.viewAll}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {homes.map((p) => {
            const cover = p.photos[0];
            return (
              <span key={p.id} className="flex min-w-0 flex-col gap-1.5">
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cover.srcSmall} alt="" loading="lazy" className="h-[118px] w-full rounded-[14px] object-cover" />
                ) : (
                  <span className="block h-[118px] rounded-[14px] bg-forest" />
                )}
                <span className="truncate text-[11px] leading-[14px] font-semibold text-charcoal">{p.name}</span>
                <span className="-mt-[3px] truncate text-[9.5px] leading-[13px] text-muted">
                  {fromPrice(p.rates, p.currency, t.labels) ?? t.labels.rentOnEnquiry}
                </span>
              </span>
            );
          })}
        </div>
        <span className="absolute inset-x-3.5 bottom-3.5 flex h-10 items-center justify-center gap-1.5 rounded-full bg-forest text-xs font-medium text-ivory shadow-[0_10px_15px_-3px_color-mix(in_srgb,var(--color-charcoal)_25%,transparent)]">
          <WhatsAppIcon className="size-3.5" />
          {t.common.chatWhatsApp}
        </span>
      </div>
    </div>
  );
}
