import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocations, getPropertyBySlug, getSimilarProperties } from "@/lib/queries";
import { formatMoney, placeLabel, whatsappLink } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { alternates } from "./meta";
import { countries, site } from "@/lib/site";
import type { Dict } from "@/content/i18n";
import { GalleryMain, GalleryProvider, GallerySide, GalleryStrip } from "@/components/gallery";
import { EnquiryForm } from "@/components/enquiry-form";
import { BOOK_VIEWING_HASH } from "@/lib/enquiry-schema";
import { PropertyCard } from "@/components/property-card";
import { MovingInSteps, type MoveInStep } from "@/components/moving-in-steps";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { MapEmbed } from "@/components/map-embed";
import { Reveal } from "@/components/reveal";
import { ArrowUpRightIcon, CheckIcon, HouseGlyph, LogoMark, PinIcon, WhatsAppIcon } from "@/components/icons";

// Spesifikasi visual: docs/design-handoff/HANDOFF.md bagian 5 dan design/property.html.

export function propertyMetadata(lang: Lang, slug: string): Metadata {
  const t = dictionaries[lang];
  const p = getPropertyBySlug(slug, lang);
  if (!p) return { title: t.property.notFound };
  const description = p.summary ?? t.property.metaFallback(p.name, p.suburb);
  return {
    title: `${p.name}, ${p.suburb}`,
    description,
    alternates: alternates(lang, `/homes/${p.slug}/`),
    openGraph: { title: `${p.name}, ${p.suburb}`, description, images: p.photos[0] ? [p.photos[0].srcLarge] : undefined },
  };
}

/**
 * Langkah pindah dari ketentuan bayar yang SUDAH dikonfirmasi pemilik. Tanpa ketentuan deposit/bond: null (bagian disembunyikan).
 * Kos Semarang: viewing gratis -> deposit Rp 2.000.000 -> pelunasan saat masuk. Melbourne: viewing -> bond -> minimum stay.
 * Jenis langkah dibaca dari teks Inggris (`termsEn`), teks yang ditampilkan dari `terms` (bahasa pengunjung, urutan sama).
 */
function buildMoveInSteps(termsEn: string[], terms: string[], t: Dict["property"]): MoveInStep[] | null {
  const find = (pattern: RegExp, skip = -1) => termsEn.findIndex((term, i) => i !== skip && pattern.test(term));
  const deposit = find(/deposit|bond/i);
  if (deposit < 0) return null;
  const freeViewing = termsEn.some((term) => /free viewing/i.test(term));
  const balance = find(/balance|move-in/i, deposit);
  const moveIn = balance >= 0 ? balance : find(/minimum stay/i);
  const steps: MoveInStep[] = [
    { title: freeViewing ? t.bookFree : t.book, text: t.steps.bookText },
    { title: /bond/i.test(termsEn[deposit]) ? t.steps.payBond : t.steps.payDeposit, text: `${terms[deposit]}.` },
  ];
  if (moveIn >= 0) steps.push({ title: t.steps.moveIn, text: `${terms[moveIn]}.` });
  return steps;
}

export function PropertyView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = dictionaries[lang];
  const p = getPropertyBySlug(slug, lang);
  if (!p) notFound();
  const similar = getSimilarProperties({ id: p.id, areaId: p.areaId, country: p.area.country }, lang);
  const locations = getLocations(lang);

  const { labels } = t;
  const country = countries[p.area.country];
  const mainRates = p.rates.filter((r) => !r.isAddon);
  const addons = p.rates.filter((r) => r.isAddon);
  const roomFacilities = p.facilities.filter((f) => f.group === "ROOM");
  const sharedFacilities = p.facilities.filter((f) => f.group === "SHARED");
  const gender = labels.gender[p.tenantGender];
  const status =
    p.status === "AVAILABLE" && p.roomsAvailable != null ? labels.roomsAvailable(p.roomsAvailable) : labels.status[p.status];
  const facts = [p.type ? labels.type[p.type] : null, p.bedrooms != null ? labels.bedrooms(p.bedrooms) : null].filter(
    (f): f is string => Boolean(f),
  );
  const fullAddress = [p.addressLine, p.suburb, p.postcode].filter(Boolean).join(", ");
  const mapQuery = `${fullAddress}, ${country.label}`;
  const waMessage = t.wa.property(p.name, p.suburb);
  // Catatan listrik dipisah dari ketentuan bayar lainnya (dikenali dari teks Inggris)
  const isElectricity = (i: number) => /^electricity/i.test(p.paymentTermsEn[i] ?? "");
  const electricity = p.paymentTerms.filter((_, i) => isElectricity(i));
  const payment = p.paymentTerms.filter((_, i) => !isElectricity(i));
  const freeViewing = p.paymentTermsEn.some((term) => /free viewing/i.test(term));
  const steps = buildMoveInSteps(p.paymentTermsEn, p.paymentTerms, t.property);
  const comingSoon = locations.find((l) => l.homeCount === 0);
  const others = similar.slice(0, comingSoon ? 2 : 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    name: p.name,
    description: p.summary ?? undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: p.addressLine,
      addressLocality: p.area.city,
      postalCode: p.postcode ?? undefined,
      addressCountry: p.area.country,
    },
    image: p.photos.slice(0, 5).map((ph) => `${site.url}${ph.srcLarge}`),
  };

  return (
    <>
      <div className="container-page">
        <nav aria-label={t.property.breadcrumbAria} className="flex flex-wrap items-center gap-x-2 pb-2 text-sm text-muted">
          <Link href={localePath(lang, "/homes/")} className="inline-flex min-h-11 items-center hover:text-forest">{t.nav.homes}</Link>
          <span aria-hidden="true">/</span>
          <Link href={localePath(lang, `/homes/?location=${country.slug}`)} className="inline-flex min-h-11 items-center hover:text-forest">{country.label}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-charcoal">{placeLabel(p).replace(/, \d+$/, "")}</span>
        </nav>

        <GalleryProvider
          name={p.name}
          photos={p.photos.map((ph) => ({
            id: ph.id,
            category: ph.category,
            srcSmall: ph.srcSmall,
            srcLarge: ph.srcLarge,
            width: ph.width,
            height: ph.height,
            alt: ph.alt,
          }))}
        >
          <div className="flex flex-wrap items-start gap-6">
            {/* Kolom kiri: foto, judul, panel */}
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
              <GalleryMain />
              <GalleryStrip />

              <header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 pt-2">
                <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
                  <h1 className="stretch-wide text-[clamp(34px,4vw,50px)] leading-[1.04] font-medium tracking-[-0.035em]">{p.name}</h1>
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[15px] leading-[22px] text-muted">
                      <PinIcon className="size-[18px] shrink-0" />
                      {fullAddress}, {country.label}
                    </span>
                    {gender && <span className="rounded-full bg-terracotta px-3 py-1 text-[13px] leading-[18px]">{gender}</span>}
                    <span className="rounded-full bg-sage/40 px-3 py-1 text-[13px] leading-[18px]">{status}</span>
                    {facts.map((f) => (
                      <span key={f} className="rounded-full bg-sage/40 px-3 py-1 text-[13px] leading-[18px]">{f}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {mainRates.length ? (
                    <>
                      <p className="text-[clamp(26px,2.6vw,32px)] leading-[1.15] font-semibold tracking-[-0.025em]">
                        {formatMoney(mainRates[0].amount, p.currency)}{" "}
                        <span className="text-[15px] font-normal tracking-normal text-muted">/ {labels.period[mainRates[0].period]}</span>
                      </p>
                      {mainRates[1] && (
                        <p className="text-sm text-muted">
                          {t.property.or} {formatMoney(mainRates[1].amount, p.currency)} / {labels.period[mainRates[1].period]}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-[clamp(22px,2.2vw,26px)] leading-[1.15] font-semibold">{labels.rentOnEnquiry}</p>
                  )}
                </div>
              </header>

              <Reveal as="section" className="panel" aria-labelledby="about-title">
                <h2 id="about-title" className="panel-title">{t.property.aboutTitle}</h2>
                <div className="mt-5 flex flex-col gap-3.5 border-t border-line pt-5 leading-[26px]">
                  {(p.description ?? t.property.descriptionFallback)
                    .split(/\n\s*\n/)
                    .map((para, i) => (
                      <p key={i} className="max-w-[680px]">{para}</p>
                    ))}
                </div>
              </Reveal>

              {(roomFacilities.length > 0 || sharedFacilities.length > 0) && (
                <Reveal as="section" className="panel" aria-labelledby="features-title">
                  <h2 id="features-title" className="panel-title">{t.property.featuresTitle}</h2>
                  <div className="mt-5 border-t border-line pt-1">
                    <ChipGroup title={t.property.inYourRoom} items={roomFacilities.map((f) => f.label)} />
                    <ChipGroup title={t.property.sharedFacilities} items={sharedFacilities.map((f) => f.label)} />
                  </div>
                </Reveal>
              )}

              <Reveal as="section" className="panel" aria-labelledby="rent-title">
                <h2 id="rent-title" className="panel-title">{t.property.rentTitle}</h2>
                <div className="mt-5 flex flex-col gap-6 border-t border-line pt-5">
                  {mainRates.length ? (
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3">
                      {mainRates.map((r) => (
                        <div key={r.id} className="flex flex-col gap-1.5 rounded-2xl bg-white p-5">
                          <span className="text-[13px] leading-[18px] text-muted">{labels.perPeriod[r.period]}</span>
                          <span className="text-[26px] leading-8 font-semibold tracking-[-0.02em] text-forest">
                            {formatMoney(r.amount, p.currency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[15px]">{t.property.rentOnEnquiryLong}</p>
                  )}

                  {addons.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold">{t.property.addons}</h3>
                      <ul className="mt-2 text-[15px] leading-[22px]">
                        {addons.map((r) => (
                          <li key={r.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-line py-3">
                            <span>{r.label}</span>
                            <span className="font-semibold">
                              + {formatMoney(r.amount, p.currency)} / {labels.period[r.period]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(p.inclusions.length > 0 || electricity.length > 0) && (
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-5">
                      {p.inclusions.length > 0 && (
                        <div className="flex flex-col gap-2.5">
                          <h3 className="text-sm font-semibold">{t.property.included}</h3>
                          <Chips items={p.inclusions} />
                        </div>
                      )}
                      {electricity.length > 0 && (
                        <div className="flex flex-col gap-2.5">
                          <h3 className="text-sm font-semibold">{t.property.electricity}</h3>
                          {electricity.map((term) => (
                            <p key={term} className="text-[15px] leading-[22px]">{term}.</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {payment.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-line pt-5">
                      <h3 className="text-sm font-semibold">{t.property.payment}</h3>
                      <ul className="flex flex-col gap-1 text-[15px] leading-[22px]">
                        {payment.map((term) => (
                          <li key={term}>{term}.</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Reveal>

              <Reveal as="section" className="panel" aria-labelledby="location-title">
                <h2 id="location-title" className="panel-title">{t.property.locationTitle}</h2>
                <p className="mt-1.5 text-[15px] leading-[22px] text-muted">{fullAddress}, {country.label}</p>
                <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5">
                  {p.proximity && (
                    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white py-[7px] pr-3.5 pl-2.5 text-sm">
                      <PinIcon className="size-4 shrink-0 text-forest" />
                      {p.proximity}
                    </span>
                  )}
                  <MapEmbed query={mapQuery} label={fullAddress} />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
                    className="inline-flex min-h-11 items-center self-start text-sm text-forest underline underline-offset-4"
                  >
                    {t.property.openInMaps}
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Kolom kanan: thumbnail (desktop), kontak tim, form. Turun ke bawah panel di layar sempit. */}
            <aside aria-label={t.property.asideAria} className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
              <GallerySide />
              <div className="flex flex-col gap-4 lg:sticky lg:top-24">
                <section aria-labelledby="team-title" className="flex flex-col gap-[18px] rounded-3xl bg-white p-6">
                  <h2 id="team-title" className="stretch-wide text-xl leading-[26px] font-semibold tracking-[-0.02em]">{t.property.teamTitle}</h2>
                  <div className="flex items-center gap-3">
                    <LogoMark className="size-12" />
                    <span className="flex flex-col gap-0.5">
                      <span className="leading-[22px] font-semibold">{t.property.admin}</span>
                      <span className="text-sm text-muted">WhatsApp {site.whatsappDisplay}</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <a href={BOOK_VIEWING_HASH} className="btn-secondary min-h-12">
                      {freeViewing ? t.property.bookFree : t.property.book}
                    </a>
                    <a href={whatsappLink(waMessage)} className="btn-primary min-h-12">
                      <WhatsAppIcon />
                      {t.common.chatWhatsApp}
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </section>

                <section id="enquire" aria-labelledby="enquiry-title" className="relative flex flex-col gap-4 rounded-3xl bg-white p-6">
                  {/* Target tautan "Book a viewing": memilih jenis viewing di form */}
                  <span id={BOOK_VIEWING_HASH.slice(1)} className="absolute -top-28" aria-hidden="true" />
                  <div className="flex items-center justify-between gap-3">
                    <h2 id="enquiry-title" className="stretch-wide text-xl leading-[26px] font-semibold tracking-[-0.02em]">{t.common.sendEnquiry}</h2>
                    <LogoMark className="size-7" />
                  </div>
                  <EnquiryForm propertyId={p.id} propertyLabel={`${p.name}, ${p.suburb}`} defaultPhoneCode={p.area.country === "ID" ? "+62" : "+61"} />
                </section>
              </div>
            </aside>
          </div>
        </GalleryProvider>

        {(others.length > 0 || comingSoon) && (
          <section aria-labelledby="other-title" className="pt-32">
            <h2 id="other-title" className="section-title leading-[1.04]">
              <span className="block">{t.property.otherTitle}</span>
              <em className="accent block">{t.property.otherAccent}</em>
            </h2>
            <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
              {others.map((s, i) => (
                <Reveal key={s.id} delay={i * 90}>
                  <PropertyCard property={s} lang={lang} layout="row" />
                </Reveal>
              ))}
              {comingSoon && (
                <Reveal delay={others.length * 90}>
                  <div className="flex aspect-[4/5] h-full flex-col justify-end gap-3 rounded-3xl border border-dashed border-control bg-sand p-7">
                    <HouseGlyph className="mb-auto size-11 fill-sage" />
                    <span className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      {t.property.comingSoonLabel(countries[comingSoon.country].label)}
                    </span>
                    <h3 className="stretch-wide text-[26px] leading-8 font-semibold tracking-[-0.02em]">{comingSoon.name}</h3>
                    <p className="text-[15px] leading-[22px]">{t.property.comingSoonText}</p>
                    <Link href={localePath(lang, `/contact/?area=${comingSoon.slug}`)} className="btn-secondary mt-2 self-start">
                      {t.common.registerInterest}
                    </Link>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {steps && <MovingInSteps steps={steps} />}
      </div>

      <WhatsAppFloat message={waMessage} label={t.common.chatWhatsApp} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((label) => (
        <li key={label} className="flex items-center gap-1.5 rounded-full bg-white py-[7px] pr-3.5 pl-2.5 text-sm">
          <CheckIcon />
          {label}
        </li>
      ))}
    </ul>
  );
}

function ChipGroup({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h3 className="mt-5 text-sm font-semibold">{title}</h3>
      <div className="mt-3">
        <Chips items={items} />
      </div>
    </>
  );
}
