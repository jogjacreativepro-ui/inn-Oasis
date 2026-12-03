import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import type { Lang } from "@/lib/i18n";

const link = "text-forest underline underline-offset-4";

/** Kerangka halaman legal. Isi default: pemberitahuan "sedang disiapkan" dalam bahasa pengunjung. */
export function LegalPage({ lang, title, children }: { lang: Lang; title: string; children?: React.ReactNode }) {
  const t = dictionaries[lang];
  return (
    <div className="container-page max-w-3xl pt-12">
      <h1 className="text-3xl font-semibold tracking-tight text-forest">{title}</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted">{children ?? <p>{t.legal.pending}</p>}</div>

      {/* Identitas usaha di setiap halaman legal */}
      <address className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted not-italic">
        <p className="font-semibold text-charcoal">{site.name}</p>
        <p>ABN {site.abn}</p>
        <p className="mt-2">
          {t.legal.email} <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
        </p>
        <p>
          {t.legal.whatsapp} <a href={whatsappLink()} className={link}>{site.whatsappDisplay}</a> ({t.legal.australia}),{" "}
          <a href={whatsappLink(undefined, site.indonesiaNumber)} className={link}>{site.indonesiaDisplay}</a> ({t.legal.indonesia})
        </p>
      </address>
    </div>
  );
}
