import type { Metadata } from "next";
import Link from "next/link";
import { dictionaries } from "@/content/i18n";
import { LegalPage } from "@/components/legal-page";
import { localePath, type Lang } from "@/lib/i18n";
import { alternates } from "./meta";

export type LegalKind = "houseRules" | "privacy" | "terms";
const PATHS: Record<LegalKind, string> = { houseRules: "/house-rules/", privacy: "/privacy/", terms: "/terms/" };

export function legalMetadata(lang: Lang, kind: LegalKind): Metadata {
  return { title: dictionaries[lang].legal[kind], alternates: alternates(lang, PATHS[kind]) };
}

// TODO(pemilik): ganti dengan teks resmi (dua bahasa) yang sudah disetujui pengelola.
export function LegalView({ lang, kind }: { lang: Lang; kind: LegalKind }) {
  return <LegalPage lang={lang} title={dictionaries[lang].legal[kind]} />;
}

/** Halaman tidak ditemukan. Ditampilkan hosting lewat ErrorDocument di public/.htaccess (dan public/id/.htaccess). */
export function notFoundMetadata(lang: Lang): Metadata {
  return { title: dictionaries[lang].notFound.title, robots: { index: false } };
}

export function NotFoundView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-semibold text-forest">{t.notFound.title}</h1>
      <p className="mt-3 text-muted">{t.notFound.text}</p>
      <Link href={localePath(lang, "/homes/")} className="btn-primary mt-8">{t.notFound.browse}</Link>
    </div>
  );
}
