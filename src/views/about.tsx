import type { Metadata } from "next";
import Link from "next/link";
import { getLocations } from "@/lib/queries";
import { countries } from "@/lib/site";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { alternates } from "./meta";
import { aboutContent } from "@/content/about";
import { CtaBand, SectionLabel } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";

export function aboutMetadata(lang: Lang): Metadata {
  const t = dictionaries[lang];
  return { title: t.about.metaTitle, description: t.about.metaDescription, alternates: alternates(lang, "/about/") };
}

// Tinggi foto kolase, bertingkat ke tengah
const collageHeights = ["lg:h-72", "lg:h-96", "lg:h-[28rem]", "lg:h-96", "lg:h-72"];

export function AboutView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const a = t.about;
  const { story, mission, values } = aboutContent[lang];
  const locations = getLocations(lang);
  const totalHomes = locations.reduce((n, l) => n + l.homeCount, 0);

  // Kolase: foto sampul area asli. Semarang di tengah, area Melbourne di kiri-kanan.
  const withCover = locations.filter((l) => l.cover);
  const au = withCover.filter((l) => l.country === "AU");
  const id = withCover.filter((l) => l.country === "ID");
  const collage = [au[0], au[2], id[0], au[4], au[5]].filter((l) => l !== undefined);

  const countryCards = (["AU", "ID"] as const).map((code) => {
    const areas = locations.filter((l) => l.country === code);
    return {
      code,
      title: [...new Set(areas.map((a) => a.city))].join(" & "),
      areas,
      image: code === "AU" ? "/images/hero-melbourne-sm.webp" : areas.find((a) => a.cover)?.cover?.srcLarge,
    };
  });

  return (
    <>
      {/* Pembuka */}
      <section className="container-page pt-10 text-center motion-safe:animate-fade-up sm:pt-14">
        <SectionLabel>{a.label}</SectionLabel>
        <h1 className="mx-auto mt-4 max-w-4xl text-[2.5rem] leading-[1.08] font-semibold tracking-tight text-charcoal sm:text-6xl lg:text-[4.4rem]">
          {a.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-balance text-muted">{t.meta.description}</p>
      </section>

      {/* Kolase foto properti asli */}
      {collage.length > 0 && (
        <section className="mt-12 sm:mt-16" aria-label={a.collageAria}>
          <ul className="container-page flex snap-x items-center gap-3 overflow-x-auto pb-2 sm:gap-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {collage.map((l, i) => (
              <Reveal as="li" key={l.id} delay={i * 90} className={`relative h-72 w-56 shrink-0 snap-center overflow-hidden rounded-3xl bg-sage/30 lg:w-auto ${collageHeights[i]}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.cover!.srcSmall}
                  alt={a.collageAlt(l.name)}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-charcoal">
                  {l.country === "ID" ? l.city : l.name}
                </span>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {/* Cerita pemilik (src/content/about.ts) + angka dari data properti */}
      {/* TODO(pemilik): foto tim */}
      <section className="container-page mt-24" aria-labelledby="story">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{a.storyLabel}</SectionLabel>
            <h2 id="story" className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">{story.heading}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:pt-10">
            {story.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg leading-relaxed" : "mt-4 leading-relaxed text-muted"}>
                {p}
              </p>
            ))}
            <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
            {[
              [totalHomes, a.stats.homes],
              [locations.filter((l) => l.homeCount > 0).length, a.stats.areas],
              [Object.keys(countries).length, a.stats.countries],
            ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse px-4 py-6 first:pl-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-4xl font-semibold text-forest">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Garis waktu, ringkasan cerita di atas */}
        <ol aria-label={a.journeyAria} className="mt-16 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5 lg:border-t-2 lg:border-forest/20 lg:pt-10">
          {story.milestones.map((m, i) => (
            <Reveal as="li" key={m.label} delay={i * 90} className="relative border-t border-line pt-5 lg:border-0 lg:pt-0">
              {/* Titik di garis waktu (desktop). Warna tanah liat menandai masa sulit pandemi. */}
              <span
                aria-hidden="true"
                className={`absolute -top-[calc(2.5rem+6px)] left-0 hidden size-3 rounded-full ring-4 ring-ivory lg:block ${m.setback ? "bg-clay" : "bg-forest"}`}
              />
              <p className={`text-3xl font-semibold tracking-tight ${m.setback ? "text-clay" : "text-forest"}`}>{m.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Misi */}
      <section className="container-page mt-24" aria-labelledby="mission">
        <Reveal className="rounded-[2rem] bg-sand px-6 py-14 text-center sm:px-16 sm:py-20">
          <h2 id="mission">
            <SectionLabel>{a.missionLabel}</SectionLabel>
          </h2>
          <p className="mx-auto mt-6 max-w-4xl text-2xl leading-snug font-medium text-balance text-charcoal sm:text-[2rem]">
            {mission}
          </p>
        </Reveal>
      </section>

      {/* Nilai dari pemilik */}
      <section className="mt-24 bg-forest text-ivory" aria-labelledby="values">
        <div className="container-page py-16 sm:py-24">
          <Reveal>
            <SectionLabel tone="light">{a.valuesLabel}</SectionLabel>
            <h2 id="values" className="mt-4 max-w-xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {a.valuesTitle}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 100} className="bg-forest p-6 sm:p-8">
                {/* Lingkaran kosong, mengikuti penanda "○" di teks nilai dari pemilik */}
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-sage/50">
                  <span className="size-3 rounded-full border-2 border-sage" />
                </span>
                <h3 className="mt-8 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Negara & area */}
      <section className="container-page mt-24" aria-labelledby="where">
        <Reveal className="text-center">
          <SectionLabel>{a.whereLabel}</SectionLabel>
          <h2 id="where" className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{a.whereTitle}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {countryCards.map((c, i) => (
            <Reveal key={c.code} delay={i * 120}>
            <Link
              href={localePath(lang, `/homes/?location=${countries[c.code].slug}`)}
              className="group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest p-6 text-ivory sm:min-h-[30rem] sm:p-10"
            >
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal/95 via-charcoal/45 to-transparent" />
              <p className="text-sm text-ivory/75">{countries[c.code].label}</p>
              <h3 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{c.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {c.areas.map((area) => (
                  <li key={area.id} className="rounded-full bg-ivory/15 px-3 py-1">
                    {area.name} · {a.areaCount(area.homeCount)}
                  </li>
                ))}
              </ul>
              <span className="mt-6 text-sm font-medium underline-offset-4 group-hover:underline">
                {a.seeHomesIn(countries[c.code].label)} <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Alur */}
      <section className="container-page mt-24 grid gap-12 lg:grid-cols-[1fr_2fr]" aria-labelledby="how">
        <Reveal>
          <SectionLabel>{a.howLabel}</SectionLabel>
          <h2 id="how" className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">{a.howTitle}</h2>
          <p className="mt-4 max-w-sm text-muted">{a.howText}</p>
        </Reveal>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {a.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 120} className="border-t-2 border-charcoal pt-5">
              <p className="text-sm font-semibold text-clay">{a.stepLabel(i + 1)}</p>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
