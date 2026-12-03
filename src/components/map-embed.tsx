"use client";

import { useState } from "react";
import { PinIcon } from "./icons";
import { useI18n } from "./lang-provider";

/**
 * Peta Google yang baru dimuat setelah pengunjung menekan "Show map".
 * Alasan: skrip Google Maps berat (memperlambat halaman di ponsel) dan menghubungi Google;
 * sebelum diminta, tampil peta ilustrasi seperti di desain.
 */
export function MapEmbed({ query, label }: { query: string; label: string }) {
  const { t } = useI18n();
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-2xl bg-ivory">
        <iframe
          title={t.map.title(label)}
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-video min-h-[250px] w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="relative isolate grid aspect-video min-h-[250px] place-items-center overflow-hidden rounded-2xl bg-ivory">
      {/* Peta ilustrasi (bukan lokasi sebenarnya) */}
      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full">
        <path d="M-20 300 C 120 250, 210 330, 330 280 S 560 170, 820 210 L 820 470 L -20 470 Z" className="fill-sage/45" />
        <path d="M520 -20 C 560 60, 640 90, 700 60 S 790 0, 830 20 L 830 -20 Z" className="fill-sage/45" />
        <circle cx="610" cy="330" r="70" className="fill-sage/35" />
        <g fill="none" strokeLinecap="round" className="stroke-line" strokeWidth="18">
          <path d="M-20 120 C 150 140, 260 90, 400 150 S 650 230, 820 190" />
          <path d="M240 -20 C 260 120, 300 260, 280 470" />
          <path d="M560 -20 C 530 140, 600 300, 560 470" />
        </g>
        <g fill="none" strokeLinecap="round" className="stroke-white" strokeWidth="12">
          <path d="M-20 120 C 150 140, 260 90, 400 150 S 650 230, 820 190" />
          <path d="M240 -20 C 260 120, 300 260, 280 470" />
          <path d="M560 -20 C 530 140, 600 300, 560 470" />
        </g>
      </svg>
      <div className="flex flex-col items-center gap-3 px-4 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-forest text-ivory shadow-lg shadow-charcoal/15">
          <PinIcon className="size-6" />
        </span>
        <button type="button" onClick={() => setLoaded(true)} className="btn-secondary bg-white">
          {t.map.show}
        </button>
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs text-muted">{t.map.note}</span>
      </div>
    </div>
  );
}
