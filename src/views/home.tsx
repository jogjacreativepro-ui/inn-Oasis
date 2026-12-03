import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProperties, getLocations, getPublishedTypes } from "@/lib/queries";
import { countries, site } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { alternates } from "./meta";
import { locationGroups, typeOptions } from "@/lib/home-filters";
import { reviews } from "@/content/reviews";
import { PropertyCard } from "@/components/property-card";
import { HomeSearch } from "@/components/home-search";
import { CtaBand, SectionLabel } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { PhoneMockup } from "@/components/phone-mockup";
import { TenantReviews } from "@/components/tenant-reviews";
import { ArrowUpRightIcon, HouseGlyph, LogoMark, WhatsAppIcon } from "@/components/icons";

// Spesifikasi visual: docs/design-handoff/HANDOFF.md bagian 4 dan design/home.html.

export function homeMetadata(lang: Lang): Metadata {
  return { alternates: alternates(lang, "/") };
}

export function HomeView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const locations = getLocations(lang);
  const types = getPublishedTypes();
  const featured = getFeaturedProperties(lang, 4);
  const totalHomes = locations.reduce((n, l) => n + l.homeCount, 0);
  const areasWithHomes = locations.filter((l) => l.homeCount > 0);
  const comingSoon = locations.filter((l) => l.homeCount === 0);
  const areaSummary = t.home.areaSummary(totalHomes, areasWithHomes.length, comingSoon.map((l) => l.name));
  const sampleHome = featured[0];

  // Data SEO identitas usaha (nama, kontak, ABN)
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    email: site.email,
    taxID: site.abn,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer service", telephone: `+${site.whatsappNumber}`, areaServed: "AU" },
      { "@type": "ContactPoint", contactType: "customer service", telephone: `+${site.indonesiaNumber}`, areaServed: "ID" },
    ],
  };

  // Mockup ponsel: empat area (tiga di Australia, satu di Indonesia) dan dua properti unggulan
  const au = areasWithHomes.filter((l) => l.country === "AU");
  const mockAreas = [au[0], au[2], au[4], areasWithHomes.find((l) => l.country === "ID")].filter((l) => l !== undefined);
  // Dua foto di samping mockup (desktop): sampul properti Australia pertama dan foto malam kota
  const sidePhoto = featured.find((p) => p.area.country === "AU" && p.photos[0])?.photos[0];
  // Dua foto paling luar: sampul area lain yang belum tampil di mockup maupun di foto samping (tidak ada foto dobel)
  const shown = new Set([sidePhoto?.id, ...mockAreas.map((l) => l.cover?.id), ...featured.slice(0, 2).map((p) => p.photos[0]?.id)]);
  const outerPhotos = locations.flatMap((l) => (l.cover && !shown.has(l.cover.id) ? [l.cover] : [])).slice(0, 2);

  // Ikon + tombol tiap langkah "cara kerja" (satu objek per langkah, urutan sama dengan t.home.steps)
  const stepVisuals = [
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="40" cy="14" r="9" className="fill-terracotta" />
          <path d="M26 6C17.7 6 11 12.5 11 20.6 11 31.5 26 48 26 48s15-16.5 15-27.4C41 12.5 34.3 6 26 6Zm0 20.6a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" className="fill-forest" />
          <rect x="12" y="50" width="28" height="3" rx="1.5" className="fill-sage" />
        </svg>
      ),
      cta: (
        <Link href="#areas" className="btn-secondary mt-2">{t.home.steps[0].cta}</Link>
      ),
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="42" cy="13" r="9" className="fill-terracotta" />
          <path d="M9 48V25.5L28 11l19 14.5V48H35.5V35.5h-15V48Z" className="fill-forest" />
          <rect x="24" y="22" width="8" height="7" rx="1.5" className="fill-ivory" />
          <rect x="9" y="50" width="38" height="3" rx="1.5" className="fill-sage" />
        </svg>
      ),
      cta: (
        <Link href={localePath(lang, sampleHome ? `/homes/${sampleHome.slug}/` : "/homes/")} className="btn-secondary mt-2">{t.home.steps[1].cta}</Link>
      ),
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="44" cy="11" r="9" className="fill-terracotta" />
          <path d="M15 9h26a8 8 0 0 1 8 8v13a8 8 0 0 1-8 8H27.5L17 46.5V38h-2a8 8 0 0 1-8-8V17a8 8 0 0 1 8-8Z" className="fill-forest" />
          <circle cx="19.5" cy="23.5" r="2.6" className="fill-ivory" />
          <circle cx="28" cy="23.5" r="2.6" className="fill-ivory" />
          <circle cx="36.5" cy="23.5" r="2.6" className="fill-ivory" />
          <rect x="7" y="50" width="42" height="3" rx="1.5" className="fill-sage" />
        </svg>
      ),
      cta: (
        <a href={whatsappLink(t.wa.ask)} className="btn-secondary mt-2 gap-1.5">
          {t.home.steps[2].cta}
          <ArrowUpRightIcon />
        </a>
      ),
    },
  ];

  return (
    <>
      {/* 1-2. Hero + About di atas foto yang memudar */}
      <section aria-labelledby="hero-title" className="relative isolate">
        <div className="container-page relative z-20 flex flex-col items-center pt-11 text-center">
          <p className="stretch-wide text-muted motion-safe:animate-fade-up">{t.home.welcome}</p>
          <h1
            id="hero-title"
            className="stretch-normal mt-3.5 text-[clamp(40px,6.1vw,78px)] leading-[1.06] font-bold tracking-[-0.035em] text-balance text-charcoal motion-safe:animate-fade-up motion-safe:[animation-delay:100ms]"
          >
            <span className="block">{t.home.hero.line1}</span>
            <span className="block">
              {t.home.hero.before}{" "}
              <LogoMark className="mx-[0.04em] size-[0.8em] align-[-0.08em] shadow-[0_12px_20px_-6px_color-mix(in_srgb,var(--color-charcoal)_28%,transparent),0_4px_8px_-4px_color-mix(in_srgb,var(--color-charcoal)_20%,transparent)]" />{" "}
              {t.home.hero.after}
            </span>
          </h1>
          <div className="mt-9 max-w-full motion-safe:animate-fade-up motion-safe:[animation-delay:220ms]">
            <HomeSearch groups={locationGroups(locations)} types={typeOptions(types, t.labels.type)} />
          </div>
        </div>

        {/* Foto ditarik naik sampai di belakang judul (--lift) supaya pudarnya panjang; tinggi ikut ditambah agar tepi bawah tetap */}
        <div className="relative z-[1] -mt-[var(--lift)] h-[calc(clamp(380px,50vw,660px)+var(--lift)-104px)] overflow-hidden [--lift:clamp(180px,20vw,300px)] motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-melbourne.webp"
            srcSet="/images/hero-melbourne-sm.webp 960w, /images/hero-melbourne.webp 1920w"
            sizes="100vw"
            alt={t.home.heroAlt}
            fetchPriority="high"
            className="block h-full w-full object-cover object-[50%_60%]"
          />
          <div aria-hidden="true" className="hero-fade absolute inset-0" />
        </div>

        <Reveal className="container-page relative z-10 -mt-[clamp(76px,13vw,168px)] flex flex-col items-center gap-[18px] text-center">
          <h2>
            <SectionLabel>{t.home.aboutLabel}</SectionLabel>
          </h2>
          <p className="stretch-wide max-w-[960px] text-[clamp(21px,2.4vw,30px)] leading-[1.4] font-medium tracking-[-0.015em] text-balance">
            {t.home.statement}
          </p>
        </Reveal>
      </section>

      {/* 3. Cara kerja */}
      <section aria-label={t.home.howAria} className="container-page pt-[88px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-14 border-t border-line pt-14">
          {t.home.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 120} className="flex flex-col items-center gap-3 text-center">
              {stepVisuals[i].icon}
              <h2 className="stretch-wide mt-2 text-[21px] leading-7 font-semibold tracking-[-0.02em]">{step.title}</h2>
              <p className="max-w-[330px] text-[15px] leading-6 text-pretty text-muted">{step.text}</p>
              {stepVisuals[i].cta}
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Area */}
      <section id="areas" aria-labelledby="areas-title" className="container-page scroll-mt-24 pt-32">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <h2 id="areas-title" className="section-title">{t.home.areasTitle}</h2>
          <p className="text-muted">{areaSummary}</p>
        </Reveal>
        <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(max(148px,22%),100%),1fr))] gap-[clamp(16px,2.6vw,32px)]">
          {locations.map((l, i) => {
            const label = l.country === "ID" && l.city !== l.name ? l.city : l.name;
            const count = t.labels.homes(l.homeCount);
            const country = countries[l.country].label;
            // Tanpa foto: lingkaran forest dan sage bergantian
            const solid = i % 2 === 0 ? "forest" : "sage";
            const nameClass = "stretch-wide text-[clamp(17px,1.8vw,23px)] leading-[1.15] font-semibold tracking-[-0.02em]";
            const eyebrow = "text-[11px] leading-4 font-semibold tracking-[0.14em] uppercase";
            return (
              <Reveal as="li" key={l.id} delay={(i % 4) * 90}>
                {l.homeCount === 0 ? (
                  <Link
                    href={localePath(lang, `/contact/?area=${l.slug}`)}
                    className="grid aspect-square place-items-center rounded-full border border-dashed border-control bg-sand p-3 text-center"
                  >
                    <span className="flex flex-col items-center gap-1">
                      <span className={`${eyebrow} text-muted`}>{country}</span>
                      <span className={nameClass}>{label}</span>
                      <span className="mt-1.5 rounded-full bg-white px-2.5 py-[3px] text-xs font-medium text-clay">{t.common.comingSoon}</span>
                    </span>
                  </Link>
                ) : l.cover ? (
                  <Link
                    href={localePath(lang, `/homes/?location=${l.slug}`)}
                    className="group relative isolate grid aspect-square place-items-center overflow-hidden rounded-full bg-charcoal p-3 text-center text-ivory"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={l.cover.srcSmall}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal/45" />
                    <span className="flex flex-col items-center gap-1">
                      <span className={`${eyebrow} text-ivory/85`}>{country}</span>
                      <span className={nameClass}>{label}</span>
                      <span className="text-sm text-ivory/88">{count}</span>
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={localePath(lang, `/homes/?location=${l.slug}`)}
                    className={`grid aspect-square place-items-center rounded-full p-3 text-center ${
                      solid === "forest" ? "bg-forest text-ivory" : "bg-sage text-charcoal"
                    }`}
                  >
                    <span className="flex flex-col items-center gap-1">
                      <HouseGlyph className={`mb-1.5 size-6 ${solid === "forest" ? "fill-sage" : "fill-forest"}`} />
                      <span className={`${eyebrow} ${solid === "forest" ? "text-sage" : "text-charcoal"}`}>{country}</span>
                      <span className={nameClass}>{label}</span>
                      <span className={`text-sm ${solid === "forest" ? "text-ivory/88" : "text-charcoal"}`}>{count}</span>
                    </span>
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* 5. Properti unggulan */}
      {featured.length > 0 && (
        <section aria-labelledby="featured-title" className="container-page pt-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
              <h2 id="featured-title" className="section-title">{t.home.featuredTitle}</h2>
              <p className="text-muted">{t.home.featuredText}</p>
            </div>
            <Link href={localePath(lang, "/homes/")} className="btn-secondary">{t.home.viewAll(totalHomes)}</Link>
          </Reveal>
          {/* Ponsel: baris geser (kartu 80%); 768-1023px: dua kolom; desktop: empat kolom */}
          <div className="mt-10 grid snap-x snap-mandatory auto-cols-[80%] grid-flow-col gap-5 overflow-x-auto pb-1.5 md:auto-cols-auto md:grid-flow-row md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 90} className="snap-start">
                <PropertyCard property={p} lang={lang} aspect="aspect-[3/5]" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 6. Satu nomor WhatsApp */}
      <section aria-labelledby="chat-title" className="overflow-hidden pt-[136px]">
        <Reveal className="container-page text-center">
          <h2 id="chat-title" className="section-title">{t.home.chatTitle}</h2>
        </Reveal>
        <div className="mt-[52px] flex items-center justify-center gap-4 px-6">
          <div aria-hidden="true" className="hidden items-center gap-4 md:flex">
            <OuterPhoto photo={outerPhotos[0]} />
            {sidePhoto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sidePhoto.srcSmall} alt="" loading="lazy" className="h-[330px] w-[220px] rounded-3xl object-cover opacity-92" />
            )}
          </div>
          <PhoneMockup lang={lang} areas={mockAreas} homes={featured.slice(0, 2)} />
          <div aria-hidden="true" className="hidden items-center gap-4 md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/cta-night.webp" alt="" loading="lazy" className="h-[330px] w-[220px] rounded-3xl object-cover object-[45%_50%] opacity-92" />
            <OuterPhoto photo={outerPhotos[1]} />
          </div>
        </div>
        <Reveal className="container-page mt-[52px] flex flex-col items-center gap-7 text-center">
          <p className="stretch-wide max-w-[860px] text-[clamp(18px,2vw,24px)] leading-[1.5] font-medium tracking-[-0.01em] text-balance">
            <span className="tracking-[0.01em] text-clay uppercase">{t.home.chatHighlight}</span>
            {t.home.chatRest}
          </p>
          <div className="flex flex-col items-center gap-2.5">
            <a
              href={whatsappLink(t.wa.ask)}
              className="btn-primary min-h-13 gap-2.5 px-7 py-3.5 text-[15px] shadow-lg shadow-charcoal/18"
            >
              <WhatsAppIcon className="size-[18px]" />
              {t.common.chatWhatsApp}
              <ArrowUpRightIcon />
            </a>
            <span className="text-sm text-muted">{site.whatsappDisplay}</span>
          </div>
        </Reveal>
      </section>

      {/* 7. Ulasan penyewa: tidak tampil sampai ada ulasan asli (src/content/reviews.ts) */}
      <TenantReviews reviews={reviews} />

      {/* 8. Ajakan penutup, menyambung ke footer */}
      <CtaBand lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

/** Foto kecil paling luar di samping mockup ponsel (dekorasi); tanpa foto: blok sage. */
function OuterPhoto({ photo }: { photo?: { srcSmall: string } }) {
  if (!photo) return <div className="h-[250px] w-[150px] rounded-3xl bg-sage/50" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={photo.srcSmall} alt="" loading="lazy" className="h-[250px] w-[150px] rounded-3xl object-cover opacity-92" />;
}
