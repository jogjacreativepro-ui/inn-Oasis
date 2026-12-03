"use client";

import { useState } from "react";
import type { TenantReview } from "@/content/reviews";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { useI18n } from "./lang-provider";

/** "What our tenants say": satu ulasan per kali dengan tombol sebelumnya/berikutnya. Tidak tampil tanpa ulasan. */
export function TenantReviews({ reviews }: { reviews: TenantReview[] }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  if (!reviews.length) return null;

  const review = reviews[index];
  const next = reviews[(index + 1) % reviews.length];
  const go = (step: number) => setIndex((i) => (i + step + reviews.length) % reviews.length);

  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden pt-[136px]">
      <div className="container-page">
        <h2 id="reviews-title" className="section-title">{t.reviews.title}</h2>
        <p className="mt-3 text-muted">{t.reviews.text}</p>

        <div className="mt-11 flex flex-col items-stretch gap-7 md:flex-row md:items-center md:gap-14" aria-live="polite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={review.photo}
            alt={review.photoAlt}
            className="aspect-[4/3] w-full flex-none rounded-3xl object-cover md:aspect-[4/5] md:w-[clamp(220px,25vw,320px)]"
          />
          <figure className="m-0 flex max-w-[540px] min-w-0 flex-col gap-6">
            <blockquote className="stretch-wide text-[clamp(19px,1.9vw,23px)] leading-[1.5] font-medium tracking-[-0.01em]">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="flex flex-col gap-0.5">
              <span className="font-semibold">{review.name}</span>
              <span className="text-sm text-muted">{review.role}</span>
            </figcaption>
          </figure>
          {reviews.length > 1 && (
            // Kartu berikutnya mengintip dari tepi kanan (desktop)
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={next.photo}
              alt=""
              aria-hidden="true"
              className="-mr-[150px] ml-auto hidden h-[270px] w-[210px] flex-none rounded-3xl object-cover md:block"
            />
          )}
        </div>

        {reviews.length > 1 && (
          <div className="mt-7 flex justify-end gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={t.reviews.prev} className="grid size-13 place-items-center rounded-full border border-control">
              <ArrowLeftIcon />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.reviews.next} className="grid size-13 place-items-center rounded-full bg-charcoal text-ivory">
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
