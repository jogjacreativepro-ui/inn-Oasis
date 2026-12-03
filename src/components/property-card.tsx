import Link from "next/link";
import type { PropertyCardData } from "@/lib/queries";
import { fromPrice, placeLabel } from "@/lib/format";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { countries } from "@/lib/site";
import { HouseGlyph, PinIcon } from "./icons";

/**
 * Kartu foto penuh. Foto sampul = foto pertama menurut urutan galeri (FRONT dulu); tanpa foto: latar forest + rumah samar.
 * - layout "stack" (Featured, Our Homes): judul, lokasi, fakta, garis, harga, kedekatan.
 * - layout "row" ("Explore other homes"): judul dan harga sebaris, lokasi dengan negara.
 */
export function PropertyCard({
  property,
  lang,
  aspect = "aspect-[4/5]",
  layout = "stack",
}: {
  property: PropertyCardData;
  lang: Lang;
  /** Kelas rasio, misal "aspect-[3/5]" untuk baris Featured */
  aspect?: string;
  layout?: "stack" | "row";
}) {
  const { labels } = dictionaries[lang];
  const cover = property.photos[0];
  const price = fromPrice(property.rates, property.currency, labels) ?? labels.rentOnEnquiry;
  const gender = labels.gender[property.tenantGender];
  const status =
    property.status === "AVAILABLE" && property.roomsAvailable != null
      ? labels.roomsAvailable(property.roomsAvailable)
      : labels.status[property.status];
  const facts = [
    property.bedrooms != null ? labels.bedrooms(property.bedrooms) : null,
    property.type ? labels.type[property.type] : null,
  ].filter(Boolean);
  const place = placeLabel(property);

  return (
    <Link
      href={localePath(lang, `/homes/${property.slug}/`)}
      className={`group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-forest text-ivory ${aspect}`}
    >
      {cover ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover.srcSmall}
            alt={cover.alt ?? property.name}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          {/* Gradasi charcoal dari bawah untuk keterbacaan teks */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 bg-linear-to-t from-charcoal/95 via-charcoal/40 to-transparent ${
              layout === "row" ? "via-40% to-65%" : "via-45% to-72%"
            }`}
          />
        </>
      ) : (
        <HouseGlyph className="absolute top-[18%] left-1/2 -z-10 w-[56%] -translate-x-1/2 fill-sage opacity-[0.16]" />
      )}

      <span className="absolute inset-x-4 top-4 flex flex-wrap gap-1.5 text-xs">
        <span className="rounded-full bg-ivory/92 px-2.5 py-1 text-charcoal">{status}</span>
        {gender && <span className="rounded-full bg-terracotta px-2.5 py-1 text-charcoal">{gender}</span>}
      </span>

      {layout === "row" ? (
        <span className="flex flex-col gap-1.5 p-[22px]">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="stretch-wide text-[22px] leading-7 font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline">
              {property.name}
            </h3>
            <span className="text-sm font-semibold">{price}</span>
          </span>
          <span className="flex items-center gap-1.5 text-sm text-ivory/82">
            <PinIcon />
            {place} · {countries[property.area.country].label}
          </span>
        </span>
      ) : (
        <span className="flex flex-col gap-1.5 p-5">
          <h3 className="stretch-wide text-xl leading-[26px] font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline">
            {property.name}
          </h3>
          <span className="flex items-center gap-1.5 text-sm text-ivory/82">
            <PinIcon />
            {place}
          </span>
          {facts.length > 0 && <span className="text-sm text-ivory/82">{facts.join(" · ")}</span>}
          <span className="mt-1.5 border-t border-ivory/20 pt-3 text-sm font-semibold">{price}</span>
          {property.proximity && <span className="text-xs text-ivory/75">{property.proximity}</span>}
        </span>
      )}
    </Link>
  );
}
