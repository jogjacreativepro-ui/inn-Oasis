// Semua data situs untuk build statis. Tidak ada database: halaman di-render saat `npm run build`.
//   - Teks, tarif, fasilitas: src/content/seed-data.ts (bahasa Inggris + terjemahan Indonesia)
//   - Foto: src/content/photos.json (ditulis oleh `npm run media:import`, file di public/media/)
// Komponen dan halaman mengambil data hanya lewat fungsi di file ini.
import { AREAS, ID_PHRASES, PROPERTIES, type SeedArea, type SeedProperty } from "@/content/seed-data";
import photosJson from "@/content/photos.json";
import { sortPhotos } from "./format";
import type { Lang } from "./i18n";
import type { PhotoCategory } from "./photo-categories";

type PhotoEntry = { category: PhotoCategory; position: number; srcLarge: string; srcSmall: string; width: number; height: number };
const PHOTOS = photosJson as Record<string, PhotoEntry[]>;

// ---------- Terjemahan wajib lengkap ----------
// Teks Inggris tanpa padanan Indonesia membuat build gagal, supaya versi Indonesia tidak pernah setengah jadi.

function phrase(text: string, where: string) {
  const translated = ID_PHRASES[text];
  if (!translated) throw new Error(`Terjemahan Indonesia belum ada untuk "${text}" (${where}). Tambahkan di ID_PHRASES.`);
  return translated;
}

function requireId(english: string | undefined, translated: string | undefined, where: string) {
  if (english && !translated) throw new Error(`Terjemahan Indonesia belum ada untuk ${where}. Isi field \`id\` di seed-data.ts.`);
}

for (const a of AREAS) requireId(a.description, a.id?.description, `deskripsi area ${a.slug}`);
for (const p of PROPERTIES) {
  if (!AREAS.some((a) => a.slug === p.areaSlug)) throw new Error(`Area "${p.areaSlug}" untuk properti "${p.slug}" tidak ada di AREAS`);
  requireId(p.proximity, p.id?.proximity, `proximity ${p.slug}`);
  requireId(p.summary, p.id?.summary, `summary ${p.slug}`);
  requireId(p.description, p.id?.description, `description ${p.slug}`);
  for (const t of [...(p.inclusions ?? []), ...(p.paymentTerms ?? []), ...(p.roomFacilities ?? []), ...(p.sharedFacilities ?? [])]) {
    phrase(t, p.slug);
  }
  for (const r of p.rates ?? []) if (r.label) phrase(r.label, `tarif ${p.slug}`);
}

// ---------- Bentuk data untuk komponen ----------

function buildArea(a: SeedArea, lang: Lang) {
  const id = lang === "id";
  return {
    id: a.slug,
    slug: a.slug,
    name: (id && a.id?.name) || a.name,
    country: a.country,
    city: a.city,
    postcode: a.postcode ?? null,
    description: (id ? a.id?.description : a.description) ?? null,
  };
}

function buildProperty(p: SeedProperty, lang: Lang) {
  const id = lang === "id";
  const tr = (text: string) => (id ? phrase(text, p.slug) : text);
  const facilities = [
    ...(p.roomFacilities ?? []).map((label) => ({ group: "ROOM" as const, label })),
    ...(p.sharedFacilities ?? []).map((label) => ({ group: "SHARED" as const, label })),
  ];
  return {
    id: p.slug,
    slug: p.slug,
    name: (id && p.id?.name) || p.name,
    addressLine: p.addressLine,
    suburb: p.suburb,
    postcode: p.postcode ?? null,
    areaId: p.areaSlug,
    area: buildArea(AREAS.find((a) => a.slug === p.areaSlug)!, lang),
    type: p.type ?? null,
    status: p.status ?? "ON_ENQUIRY",
    tenantGender: p.tenantGender ?? "ANY",
    proximity: (id ? p.id?.proximity : p.proximity) ?? null,
    summary: (id ? p.id?.summary : p.summary) ?? null,
    description: (id ? p.id?.description : p.description) ?? null,
    currency: p.currency,
    bedrooms: p.bedrooms ?? null,
    roomsAvailable: p.roomsAvailable ?? null,
    inclusions: (p.inclusions ?? []).map(tr),
    paymentTerms: (p.paymentTerms ?? []).map(tr),
    // Teks Inggris asli ketentuan bayar, untuk logika langkah pindah (deposit/bond/minimum stay)
    paymentTermsEn: p.paymentTerms ?? [],
    isFeatured: p.isFeatured ?? false,
    rates: (p.rates ?? []).map((r, j) => ({
      id: `${p.slug}-rate-${j}`,
      amount: r.amount,
      period: r.period,
      isAddon: r.isAddon ?? false,
      label: r.label ? tr(r.label) : null,
    })),
    facilities: facilities.map((f, j) => ({ id: `${p.slug}-facility-${j}`, group: f.group, label: tr(f.label) })),
    // Urutan baku galeri dijamin sortPhotos() (FRONT dulu); foto sampul kartu = foto pertama
    photos: sortPhotos((PHOTOS[p.slug] ?? []).map((ph) => ({ ...ph, id: ph.srcLarge, alt: null as string | null }))),
  };
}

export type PropertyData = ReturnType<typeof buildProperty>;
export type PropertyCardData = PropertyData;
export type PropertyDetail = PropertyData;

const cache = new Map<Lang, PropertyData[]>();
/** Semua properti dalam urutan seed-data (= urutan tampil). */
export function getProperties(lang: Lang) {
  if (!cache.has(lang)) cache.set(lang, PROPERTIES.map((p) => buildProperty(p, lang)));
  return cache.get(lang)!;
}

/** Semua area + jumlah properti + foto sampul area (sampul properti pertama yang punya foto). Area kosong tetap ikut (Coming soon). */
export function getLocations(lang: Lang) {
  const homes = getProperties(lang);
  return AREAS.map((a) => {
    const list = homes.filter((p) => p.areaId === a.slug);
    return { ...buildArea(a, lang), homeCount: list.length, cover: list.find((p) => p.photos.length)?.photos[0] ?? null };
  });
}
export type Location = ReturnType<typeof getLocations>[number];

/** Tipe hunian yang benar-benar ada, untuk isi dropdown "Type". */
export function getPublishedTypes() {
  return [...new Set(PROPERTIES.flatMap((p) => (p.type ? [p.type] : [])))];
}

/** Properti unggulan dulu; dilengkapi properti lain yang sudah berfoto, lalu sisanya. */
export function getFeaturedProperties(lang: Lang, limit = 6) {
  const homes = getProperties(lang);
  const featured = homes.filter((p) => p.isFeatured);
  const rest = homes.filter((p) => !p.isFeatured).sort((a, b) => Number(b.photos.length > 0) - Number(a.photos.length > 0));
  return [...featured, ...rest].slice(0, limit);
}

/**
 * Properti lain untuk "Explore other homes": area yang sama dulu, lalu negara yang sama, lalu negara lain
 * (kos Semarang belum punya tetangga di Indonesia). Yang berfoto didahulukan di tiap kelompok.
 */
export function getSimilarProperties(property: { id: string; areaId: string; country: "AU" | "ID" }, lang: Lang, limit = 3) {
  const rank = (p: PropertyData) =>
    (p.areaId === property.areaId ? 0 : p.area.country === property.country ? 2 : 4) + (p.photos.length ? 0 : 1);
  return getProperties(lang)
    .filter((p) => p.id !== property.id)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

export function getPropertyBySlug(slug: string, lang: Lang) {
  return getProperties(lang).find((p) => p.slug === slug) ?? null;
}

/** Slug semua properti, untuk generateStaticParams halaman detail. */
export function getPropertySlugs() {
  return PROPERTIES.map((p) => p.slug);
}

/** Pilihan "Home you're interested in" di form Contact. */
export function getPropertyOptions(lang: Lang) {
  return getProperties(lang).map((p) => ({ id: p.id, name: p.name, suburb: p.suburb }));
}
