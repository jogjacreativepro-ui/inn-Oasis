import type { Metadata } from "next";
import { getPropertyOptions } from "@/lib/queries";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import type { Lang } from "@/lib/i18n";
import { alternates } from "./meta";
import { EnquiryForm } from "@/components/enquiry-form";
import { SectionLabel } from "@/components/cta-band";

export function contactMetadata(lang: Lang): Metadata {
  const t = dictionaries[lang];
  return { title: t.contact.metaTitle, description: t.contact.metaDescription, alternates: alternates(lang, "/contact/") };
}

export function ContactView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const c = t.contact;
  const options = getPropertyOptions(lang);

  return (
    <div className="container-page pt-10 sm:pt-14">
      <div className="text-center motion-safe:animate-fade-up">
        <SectionLabel>{c.label}</SectionLabel>
        <h1 className="mx-auto mt-4 max-w-3xl text-[2.5rem] leading-[1.08] font-semibold tracking-tight text-charcoal sm:text-6xl">
          {c.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-balance text-muted">{c.intro}</p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.5fr] lg:items-start">
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-forest p-6 text-ivory sm:p-8">
            <h2 className="text-lg font-semibold">{c.talkDirect}</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs tracking-wide text-ivory/60 uppercase">{c.whatsappAU}</dt>
                <dd className="mt-1">
                  <a href={whatsappLink()} className="inline-flex min-h-11 items-center text-xl font-semibold hover:underline">{site.whatsappDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-ivory/60 uppercase">{c.whatsappID}</dt>
                <dd className="mt-1">
                  <a href={whatsappLink(undefined, site.indonesiaNumber)} className="inline-flex min-h-11 items-center text-xl font-semibold hover:underline">{site.indonesiaDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-ivory/60 uppercase">{c.email}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-xl font-semibold break-all hover:underline">{site.email}</a>
                </dd>
              </div>
            </dl>
            <a href={whatsappLink(t.wa.ask)} className="btn-light mt-8 w-full">
              {t.common.chatWhatsApp}
            </a>
            <p className="mt-5 text-center text-xs text-ivory/60">{site.name} · <span className="whitespace-nowrap">ABN {site.abn}</span></p>
          </div>

          <div className="panel">
            <h2 className="text-lg font-semibold">{c.nextTitle}</h2>
            <ol className="mt-5 space-y-4">
              {c.nextSteps.map((s, i) => (
                <li key={s} className="flex gap-4 text-sm">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-forest">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-muted">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">{c.formTitle}</h2>
          <p className="mt-1 mb-8 text-sm text-muted">{c.formIntro}</p>
          <EnquiryForm propertyOptions={options} areaMessages={{ yogyakarta: c.yogyaMessage }} showStayLength />
        </div>
      </div>
    </div>
  );
}
