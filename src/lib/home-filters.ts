// Filter halaman Our Homes (dropdown Location / Rooms / Type) lewat query string:
//   /homes?location=clayton&rooms=3-4&type=shared-house
// location = slug negara ("australia") atau slug area ("clayton").
import { countries } from "./site";
import type { Dict } from "@/content/i18n";
import { ROOM_OPTIONS, type LocationGroup } from "./home-filter-options";

type PropertyType = keyof Dict["labels"]["type"];
type CountryCode = keyof typeof countries;

export const TYPE_SLUGS: Record<PropertyType, string> = {
  APARTMENT: "apartment",
  SHARED_HOUSE: "shared-house",
  HOUSE: "whole-house",
  KOS: "kos",
  OTHER: "other",
};

export type HomeFilters = {
  location?: { kind: "country"; code: CountryCode; slug: string } | { kind: "area"; slug: string };
  rooms?: (typeof ROOM_OPTIONS)[number];
  type?: PropertyType;
};

export type RawFilters = { location?: string; rooms?: string; type?: string; country?: string };

/** Baca query string. Nilai yang tidak dikenal diabaikan (dianggap "semua"). */
export function parseHomeFilters(raw: RawFilters, areaSlugs: string[]): HomeFilters {
  const filters: HomeFilters = {};
  // ?country= dari tautan lama tetap didukung
  const location = raw.location || raw.country;
  const countryCode = (Object.keys(countries) as CountryCode[]).find((c) => countries[c].slug === location);
  if (countryCode) filters.location = { kind: "country", code: countryCode, slug: countries[countryCode].slug };
  else if (location && areaSlugs.includes(location)) filters.location = { kind: "area", slug: location };

  filters.rooms = ROOM_OPTIONS.find((o) => o.value === raw.rooms);
  filters.type = (Object.keys(TYPE_SLUGS) as PropertyType[]).find((t) => TYPE_SLUGS[t] === raw.type);
  return filters;
}

export function hasActiveFilters(f: HomeFilters) {
  return Boolean(f.location || f.rooms || f.type);
}

type LocationInput = { slug: string; name: string; city: string; country: CountryCode; homeCount: number };

/** Isi dropdown Location: negara sebagai grup, area di dalamnya. Area kosong tetap ada (Coming soon). */
export function locationGroups(locations: LocationInput[]): LocationGroup[] {
  return (Object.keys(countries) as CountryCode[]).map((code) => ({
    slug: countries[code].slug,
    label: countries[code].label,
    areas: locations
      .filter((l) => l.country === code)
      // Area Indonesia diberi nama kota supaya jelas ("Semarang, Gunung Pati (UNNES)")
      .map((l) => ({
        slug: l.slug,
        label: code === "ID" && l.city !== l.name ? `${l.city}, ${l.name}` : l.name,
        homeCount: l.homeCount,
      })),
  }));
}

/** Saringan dropdown Our Homes. Dijalankan di browser (homes-browser.tsx). */
export function matchesFilters(
  p: { areaId: string; country: "AU" | "ID"; bedrooms: number | null; type: string | null },
  filters: HomeFilters,
) {
  const loc = filters.location;
  if (loc && (loc.kind === "country" ? p.country !== loc.code : p.areaId !== loc.slug)) return false;
  if (filters.type && p.type !== filters.type) return false;
  // Properti tanpa jumlah kamar (null) tidak ikut saat filter Rooms dipakai
  if (filters.rooms) {
    const { min, max } = filters.rooms;
    if (p.bedrooms == null || p.bedrooms < min || (max != null && p.bedrooms > max)) return false;
  }
  return true;
}

export function typeOptions(types: PropertyType[], typeLabel: Dict["labels"]["type"]) {
  return (Object.keys(TYPE_SLUGS) as PropertyType[])
    .filter((t) => types.includes(t))
    .map((t) => ({ value: TYPE_SLUGS[t], label: typeLabel[t] }));
}
