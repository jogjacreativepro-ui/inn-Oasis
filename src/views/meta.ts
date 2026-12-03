import type { Metadata } from "next";
import { localePath, type Lang } from "@/lib/i18n";

/**
 * Alamat kanonis + pasangan bahasa (hreflang) untuk satu halaman, supaya Google tahu
 * innoasisstay.com/homes/ dan innoasisstay.com/id/homes/ adalah halaman yang sama dalam dua bahasa.
 * `path` tanpa awalan bahasa, misal "/homes/".
 */
export function alternates(lang: Lang, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(lang, path),
    languages: { en: path, id: localePath("id", path), "x-default": path },
  };
}
