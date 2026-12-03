"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TYPE_SLUGS, hasActiveFilters, matchesFilters, parseHomeFilters, type RawFilters } from "@/lib/home-filters";
import type { LocationGroup } from "@/lib/home-filter-options";
import { localePath } from "@/lib/i18n";
import { HomeSearch } from "./home-search";
import { useI18n } from "./lang-provider";
import { Reveal } from "./reveal";

type Country = "AU" | "ID";
/** Satu properti: data untuk saringan + kartu yang sudah dirender di server */
export type HomeItem = { id: string; areaId: string; country: Country; bedrooms: number | null; type: string | null; card: ReactNode };
/** Area tanpa properti (Yogyakarta): kartu "Coming soon" */
export type ComingSoonItem = { id: string; areaId: string; country: Country; card: ReactNode };

type Props = {
  groups: LocationGroup[];
  types: { value: string; label: string }[];
  areaSlugs: string[];
  /** Nama tampil untuk slug negara/area di judul hasil ("16 homes in Australia") */
  placeNames: Record<string, string>;
  homes: HomeItem[];
  comingSoon: ComingSoonItem[];
  askHref: string;
};

/** Our Homes: saringan dibaca dari alamat (?location=&rooms=&type=) dan dihitung di browser (situs statis). */
export function HomesBrowser(props: Props) {
  const params = useSearchParams();
  const raw: RawFilters = {
    location: params.get("location") ?? undefined,
    rooms: params.get("rooms") ?? undefined,
    type: params.get("type") ?? undefined,
    country: params.get("country") ?? undefined,
  };
  return <HomesResults {...props} raw={raw} />;
}

/** Tampilan hasil. Tanpa `raw` = semua properti (isi awal sebelum JavaScript aktif, juga yang dibaca mesin pencari). */
export function HomesResults({ raw = {}, groups, types, areaSlugs, placeNames, homes, comingSoon, askHref }: Props & { raw?: RawFilters }) {
  const { lang, t } = useI18n();
  const filters = parseHomeFilters(raw, areaSlugs);
  const loc = filters.location;
  const shown = homes.filter((h) => matchesFilters(h, filters));
  // Area tanpa properti tetap tampil "Coming soon", kecuali sedang menyaring kamar/tipe.
  const soon =
    filters.rooms || filters.type
      ? []
      : comingSoon.filter((c) => !loc || (loc.kind === "country" ? c.country === loc.code : c.areaId === loc.slug));
  const placeName = loc ? placeNames[loc.slug] : null;
  const homesPath = localePath(lang, "/homes/");

  return (
    <>
      {/* Bar pencarian lebarnya mengikuti isi, jadi diratakan ke tengah dengan flex */}
      <div className="mt-8 flex justify-center">
        <HomeSearch
          autoSubmit
          groups={groups}
          types={types}
          value={{ location: loc?.slug, rooms: filters.rooms?.value, type: filters.type && TYPE_SLUGS[filters.type] }}
        />
      </div>

      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-2" aria-live="polite">
        <h2 className="text-sm font-normal text-muted">
          <span className="font-semibold text-charcoal">{shown.length}</span> {t.homes.countSuffix(shown.length, placeName)}
        </h2>
        {hasActiveFilters(filters) && (
          <Link href={homesPath} className="text-sm text-forest underline underline-offset-4">{t.homes.clearFilters}</Link>
        )}
      </div>

      {shown.length > 0 || soon.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((h, i) => (
            <Reveal key={h.id} delay={(i % 3) * 90}>
              {h.card}
            </Reveal>
          ))}
          {soon.map((c) => (
            <Reveal key={c.id} className="flex aspect-[4/5] flex-col justify-end rounded-3xl border border-dashed border-forest/30 bg-sand p-6">
              {c.card}
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="panel mt-4 text-center">
          <p className="font-semibold">{t.homes.noResultsTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.homes.noResultsText}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={homesPath} className="btn-secondary">{t.homes.clearFilters}</Link>
            <a href={askHref} className="btn-primary">
              {t.homes.askWhatsApp}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
