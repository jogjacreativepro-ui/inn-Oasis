import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { dictionaries } from "@/content/i18n";
import { getLocations, getProperties, getPublishedTypes } from "@/lib/queries";
import { countries } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { localePath, type Lang } from "@/lib/i18n";
import { locationGroups, typeOptions } from "@/lib/home-filters";
import { PropertyCard } from "@/components/property-card";
import { HomesBrowser, HomesResults } from "@/components/homes-browser";
import { alternates } from "./meta";

export function homesMetadata(lang: Lang): Metadata {
  const t = dictionaries[lang];
  return { title: t.homes.metaTitle, description: t.homes.metaDescription, alternates: alternates(lang, "/homes/") };
}

export function HomesView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const locations = getLocations(lang);

  // Semua kartu dirender di sini (build); saringan Location / Rooms / Type dijalankan di browser.
  const props = {
    groups: locationGroups(locations),
    types: typeOptions(getPublishedTypes(), t.labels.type),
    areaSlugs: locations.map((l) => l.slug),
    placeNames: Object.fromEntries([
      ...Object.values(countries).map((c) => [c.slug, c.label]),
      ...locations.map((l) => [l.slug, l.name]),
    ]),
    homes: getProperties(lang).map((p) => ({
      id: p.id,
      areaId: p.areaId,
      country: p.area.country,
      bedrooms: p.bedrooms,
      type: p.type,
      card: <PropertyCard property={p} lang={lang} />,
    })),
    comingSoon: locations
      .filter((l) => l.homeCount === 0)
      .map((l) => ({
        id: l.id,
        areaId: l.slug,
        country: l.country,
        card: (
          <>
            <p className="text-2xl font-semibold tracking-tight text-clay">{t.common.comingSoon}</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-forest">{l.name}</h2>
            <p className="mt-2 text-sm text-muted">{t.homes.comingSoonText(l.name)}</p>
            <Link href={localePath(lang, `/contact/?area=${l.slug}`)} className="btn-secondary mt-6 self-start">
              {t.common.registerInterest}
            </Link>
          </>
        ),
      })),
    askHref: whatsappLink(t.wa.lookingFor),
  };

  return (
    <div className="container-page pt-10 sm:pt-16">
      <div className="text-center motion-safe:animate-fade-up">
        <p className="text-sm text-muted">{t.homes.label}</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold tracking-tight text-charcoal sm:text-6xl">{t.homes.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-balance text-muted">{t.homes.intro}</p>
      </div>

      {/* Sebelum JavaScript aktif (dan untuk mesin pencari): semua properti tanpa saringan */}
      <Suspense fallback={<HomesResults {...props} />}>
        <HomesBrowser {...props} />
      </Suspense>
    </div>
  );
}
