import { PHOTO_CATEGORIES, type PhotoCategory } from "./photo-categories";
import type { Dict } from "@/content/i18n";
import { site } from "./site";

type Currency = "AUD" | "IDR";
type RatePeriod = "WEEK" | "MONTH" | "SEMESTER" | "YEAR";

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "IDR" ? "id-ID" : "en-AU", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Label teks (periode, status, tipe, jumlah kamar, dll.) ada di kamus src/content/i18n (t.labels).

/** Lokasi singkat untuk kartu dan breadcrumb: "Melbourne CBD, 3000", atau "Gunung Pati, Semarang" bila tanpa kode pos. */
export function placeLabel(p: { addressLine: string; suburb: string; postcode: string | null; area: { name: string } }) {
  return p.postcode ? `${p.area.name}, ${p.postcode}` : `${p.addressLine}, ${p.suburb}`;
}

const categoryRank = new Map(PHOTO_CATEGORIES.map((c, i) => [c, i]));

/** Pengaman kedua (selain ORDER BY di database): galeri selalu urut kategori lalu position. */
export function sortPhotos<T extends { category: PhotoCategory; position: number }>(photos: T[]): T[] {
  return [...photos].sort(
    (a, b) => categoryRank.get(a.category)! - categoryRank.get(b.category)! || a.position - b.position,
  );
}

/** Default nomor admin pusat. `number` hanya untuk menautkan nomor kontak Indonesia di daftar kontak. */
export function whatsappLink(message?: string, number: string = site.whatsappNumber) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Tarif utama termurah untuk label "From ... / week" (kamus menentukan bahasanya). */
export function fromPrice(
  rates: { amount: number; period: RatePeriod; isAddon: boolean }[],
  currency: Currency,
  labels: Dict["labels"],
) {
  const main = rates.filter((r) => !r.isAddon);
  if (!main.length) return null;
  // Bandingkan per tahun supaya "per semester" dan "per tahun" adil.
  const perYear = { WEEK: 52, MONTH: 12, SEMESTER: 2, YEAR: 1 } as const;
  const cheapest = main.reduce((a, b) => (a.amount * perYear[a.period] <= b.amount * perYear[b.period] ? a : b));
  return labels.from(formatMoney(cheapest.amount, currency), labels.period[cheapest.period]);
}
