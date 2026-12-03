import { dictionaries } from "@/content/i18n";
import { nav } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { localePath, type Lang } from "@/lib/i18n";
import { Logo } from "./logo";
import { MainNav } from "./main-nav";

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    // Efek kaca: ivory transparan + blur; tanpa dukungan backdrop-filter latar dibuat lebih pekat supaya tetap terbaca
    <header className="sticky top-0 z-30 border-b border-white/40 bg-ivory/90 shadow-[0_10px_30px_-20px_color-mix(in_srgb,var(--color-charcoal)_25%,transparent)] supports-[backdrop-filter]:bg-ivory/25 supports-[backdrop-filter]:backdrop-blur-md supports-[backdrop-filter]:backdrop-saturate-150">
      <div className="container-page relative flex items-center justify-between gap-4 py-4">
        <Logo lang={lang} />
        <MainNav
          items={nav.map((n) => ({ href: localePath(lang, n.href), label: t.nav[n.key], exact: n.href === "/" }))}
          cta={{ href: whatsappLink(t.wa.enquire), label: t.nav.enquireNow }}
        />
      </div>
    </header>
  );
}
