import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { dictionaries } from "@/content/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LangProvider } from "@/components/lang-provider";
import { archivo, playfair } from "@/lib/fonts";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

// Kerangka halaman untuk kedua root layout: app/(en)/layout.tsx (Inggris, alamat tanpa awalan)
// dan app/(id)/layout.tsx (Indonesia, alamat /id/...). Berpindah bahasa = muat ulang halaman penuh.

export function rootMetadata(lang: Lang): Metadata {
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.shortName}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${site.name} | ${site.tagline}`,
      description: t.meta.description,
      locale: t.meta.ogLocale,
    },
  };
}

export const rootViewport: Viewport = { themeColor: "#24473d" };

export function RootLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = dictionaries[lang];
  return (
    <html lang={lang} className={`${archivo.variable} ${playfair.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:rounded focus:bg-white focus:p-2">
          {t.common.skipToContent}
        </a>
        <LangProvider lang={lang}>
          <SiteHeader lang={lang} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter lang={lang} />
        </LangProvider>
      </body>
    </html>
  );
}
