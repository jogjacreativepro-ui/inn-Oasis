// Konstanta filter yang juga dipakai komponen client (home-search.tsx).
// Jangan impor modul server/database dari sini supaya tidak ikut ke bundle browser.
// Label opsi kamar ada di kamus client (search.roomOptions).

export const ROOM_OPTIONS = [
  { value: "1-2", min: 1, max: 2 },
  { value: "3-4", min: 3, max: 4 },
  { value: "5+", min: 5, max: undefined },
] as const;

export type LocationGroup = {
  slug: string;
  label: string;
  areas: { slug: string; label: string; homeCount: number }[];
};
