"use client";

import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, HouseGlyph } from "./icons";
import { useI18n } from "./lang-provider";

export type MoveInStep = { title: string; text: string };

/**
 * Langkah pindah dari paymentTerms properti (lihat buildMoveInSteps di halaman detail).
 * Disembunyikan oleh halaman bila ketentuan bayar belum dikonfirmasi.
 */
export function MovingInSteps({ steps }: { steps: MoveInStep[] }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const next = steps[index + 1];
  const number = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section aria-labelledby="steps-title" className="overflow-hidden pt-32">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 id="steps-title" className="section-title leading-[1.04]">
          <span className="block">{t.steps.title}</span>
          <em className="accent block">{t.steps.titleAccent}</em>
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            aria-label={t.steps.prev}
            className="grid size-13 place-items-center rounded-full border border-control text-charcoal disabled:opacity-40"
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
            disabled={!next}
            aria-label={t.steps.next}
            className="grid size-13 place-items-center rounded-full bg-charcoal text-ivory disabled:opacity-40"
          >
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
      </div>

      <div className="mt-11 flex flex-col items-stretch gap-6 md:flex-row md:items-center md:gap-14" aria-live="polite">
        <div aria-hidden="true" className="relative aspect-video w-full flex-none overflow-hidden rounded-3xl bg-forest md:aspect-[1.15/1] md:w-[clamp(240px,30vw,380px)]">
          <span className="stretch-wide absolute bottom-2.5 left-7 text-[clamp(110px,12vw,168px)] leading-none font-light tracking-[-0.05em] text-sage">
            {number(index)}
          </span>
          <HouseGlyph className="absolute top-6 right-6 w-10 fill-ivory" />
        </div>
        <div className="flex max-w-[520px] min-w-0 flex-col gap-3.5">
          <span className="text-xs font-semibold tracking-[0.14em] text-clay uppercase">
            {t.steps.stepOf(index + 1, steps.length)}
          </span>
          <h3 className="stretch-wide text-[clamp(24px,2.4vw,30px)] leading-[1.2] font-medium tracking-[-0.02em]">{step.title}</h3>
          <p className="text-[17px] leading-[1.6]">{step.text}</p>
          {next && <p className="mt-1.5 text-sm text-muted">{t.steps.nextLabel(next.title)}</p>}
        </div>
        {next && (
          // Langkah berikutnya mengintip dari tepi kanan (desktop)
          <div aria-hidden="true" className="relative -mr-[170px] ml-auto hidden h-[220px] w-[230px] flex-none overflow-hidden rounded-3xl bg-sage md:block">
            <span className="stretch-wide absolute bottom-1.5 left-5 text-[120px] leading-none font-light tracking-[-0.05em] text-forest">
              {number(index + 1)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
