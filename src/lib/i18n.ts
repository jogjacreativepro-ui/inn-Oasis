// Dua bahasa situs: Inggris (default, alamat tanpa awalan) dan Indonesia (alamat di bawah /id/).
// Situs di-build statis, jadi bahasa ditentukan oleh alamat halaman (tidak ada cookie).
// Aman diimpor komponen client: tidak ada impor server di sini.
export const LANGS = ["en", "id"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "en";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

/** Alamat halaman dalam bahasa `lang`. `path` diawali "/" dan memakai garis miring akhir, misal "/homes/". */
export function localePath(lang: Lang, path: string) {
  return lang === "id" ? `/id${path}` : path;
}

/** Kebalikan localePath: alamat tanpa awalan bahasa ("/id/homes/" -> "/homes/"). Untuk tombol EN | ID. */
export function stripLang(pathname: string) {
  if (pathname === "/id" || pathname === "/id/") return "/";
  return pathname.startsWith("/id/") ? pathname.slice(3) : pathname;
}
