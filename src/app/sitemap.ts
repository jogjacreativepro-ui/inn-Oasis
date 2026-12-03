import type { MetadataRoute } from "next";
import { getPropertySlugs } from "@/lib/queries";
import { localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Semua halaman dalam dua bahasa, masing-masing dengan pasangan bahasanya (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/homes/", "/about/", "/contact/", ...getPropertySlugs().map((slug) => `/homes/${slug}/`)];
  return paths.flatMap((path) => {
    const languages = { en: `${site.url}${path}`, id: `${site.url}${localePath("id", path)}` };
    return [
      { url: languages.en, changeFrequency: "weekly" as const, alternates: { languages } },
      { url: languages.id, changeFrequency: "weekly" as const, alternates: { languages } },
    ];
  });
}
