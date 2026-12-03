"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { PhotoCategory } from "@/lib/photo-categories";
import { ArrowLeftIcon, ArrowRightIcon, HouseGlyph, ImageIcon, ShareIcon } from "./icons";
import { useI18n } from "./lang-provider";

export type GalleryPhoto = {
  id: string;
  category: PhotoCategory;
  srcSmall: string;
  srcLarge: string;
  width: number;
  height: number;
  alt: string | null;
};

/*
  Galeri halaman detail: foto utama (kolom kiri), strip thumbnail (ponsel), thumbnail samping (desktop)
  dan satu lightbox bersama. Urutan foto TIDAK diubah di sini: sudah dijamin query + sortPhotos():
  Front -> Living room -> Kitchen -> Bedroom -> Bathroom -> Laundry -> Facilities.
*/
type Ctx = {
  photos: GalleryPhoto[];
  name: string;
  open: (i: number) => void;
  altFor: (p: GalleryPhoto) => string;
  categoryLabel: (p: GalleryPhoto) => string;
};
const GalleryContext = createContext<Ctx | null>(null);

function useGallery() {
  const ctx = useContext(GalleryContext);
  if (!ctx) throw new Error("Gallery components must be inside <GalleryProvider>");
  return ctx;
}

export function GalleryProvider({ photos, name, children }: { photos: GalleryPhoto[]; name: string; children: ReactNode }) {
  const { t } = useI18n();
  const [index, setIndex] = useState<number | null>(null);
  const categoryLabel = (p: GalleryPhoto) => t.photoCategory[p.category];
  const altFor = (p: GalleryPhoto) => p.alt ?? `${name}, ${categoryLabel(p)}`;
  return (
    <GalleryContext.Provider value={{ photos, name, open: setIndex, altFor, categoryLabel }}>
      {children}
      {index !== null && photos.length > 0 && (
        <Lightbox photos={photos} index={index} altFor={altFor} categoryLabel={categoryLabel} onChange={setIndex} onClose={() => setIndex(null)} />
      )}
    </GalleryContext.Provider>
  );
}

const chip = "rounded-full bg-white/92 text-charcoal";

/** Foto utama: chip kategori, tombol bagikan, dan chip "Take the photo tour". */
export function GalleryMain() {
  const { photos, name, open, altFor, categoryLabel } = useGallery();
  const { t } = useI18n();
  const [main, next] = photos;

  return (
    <figure className="relative isolate m-0 aspect-[1/0.9] overflow-hidden rounded-3xl bg-sand">
      {main ? (
        <button type="button" onClick={() => open(0)} className="absolute inset-0 -z-10 block" aria-label={t.gallery.openTour(photos.length)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={main.srcLarge}
            srcSet={`${main.srcSmall} 800w, ${main.srcLarge} 1600w`}
            sizes="(min-width: 1024px) 760px, 100vw"
            alt={altFor(main)}
            width={main.width}
            height={main.height}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </button>
      ) : (
        <span className="absolute inset-0 -z-10 flex flex-col items-center justify-center gap-3 pb-[76px] text-[15px] text-muted">
          <HouseGlyph className="w-[22%] max-w-[150px] fill-sage" />
          {t.gallery.comingSoon}
        </span>
      )}

      {main && (
        <span className={`absolute top-5 left-5 px-3 py-1.5 text-[13px] leading-[18px] ${chip}`}>
          1 · {categoryLabel(main)}
        </span>
      )}
      <ShareButton title={name} />

      {main && (
        <button
          type="button"
          onClick={() => open(0)}
          className="absolute bottom-5 left-5 flex items-center gap-3.5 rounded-2xl bg-white py-2.5 pr-[22px] pl-2.5 text-left text-charcoal shadow-lg shadow-charcoal/10"
        >
          {next ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={next.srcSmall} alt="" className="h-14 w-[72px] rounded-[10px] object-cover" />
          ) : (
            <span aria-hidden="true" className="grid h-14 w-[72px] place-items-center rounded-[10px] bg-sage text-forest">
              <ImageIcon />
            </span>
          )}
          <span className="flex flex-col gap-0.5">
            <span className="stretch-wide text-lg leading-[22px] font-medium tracking-[-0.015em]">
              {t.gallery.tour} <em className="accent text-xl font-medium">{t.gallery.tourAccent}</em>
            </span>
            <span className="text-[13px] leading-[18px] text-muted">{t.gallery.order}</span>
          </span>
        </button>
      )}
    </figure>
  );
}

function ShareButton({ title }: { title: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Dibatalkan pengguna: tidak perlu apa-apa
    }
  }

  return (
    <span className="absolute top-4 right-4 flex items-center gap-2">
      <span aria-live="polite" className={copied ? `px-3 py-1.5 text-[13px] ${chip}` : "sr-only"}>
        {copied ? t.gallery.copied : ""}
      </span>
      <button
        type="button"
        onClick={share}
        aria-label={t.gallery.share}
        className="grid size-12 place-items-center rounded-full bg-white text-charcoal shadow-sm shadow-charcoal/8"
      >
        <ShareIcon />
      </button>
    </span>
  );
}

/** Ponsel/tablet: strip thumbnail di bawah foto utama. */
export function GalleryStrip() {
  const { photos, open, altFor, categoryLabel } = useGallery();
  const { t } = useI18n();
  if (photos.length < 2) return null;
  return (
    <div className="-mt-3 flex gap-2 overflow-x-auto pb-0.5 lg:hidden">
      {photos.slice(1).map((p, i) => (
        <button
          key={p.id}
          type="button"
          onClick={() => open(i + 1)}
          className="relative h-[72px] w-24 flex-none overflow-hidden rounded-xl bg-sand"
          aria-label={t.gallery.openPhoto(i + 2, categoryLabel(p))}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.srcSmall} alt={altFor(p)} loading="lazy" className="h-full w-full object-cover" />
        </button>
      ))}
    </div>
  );
}

/** Desktop: foto 2 dan 3 besar, tiga foto kecil, lalu ubin "All photos". */
export function GallerySide() {
  const { photos, open, altFor, categoryLabel } = useGallery();
  const { t } = useI18n();
  if (photos.length < 2) return null;
  const big = photos.slice(1, 3);
  const small = photos.slice(3, 6);

  return (
    <div className="hidden flex-col gap-2 lg:flex">
      <div className="grid grid-cols-2 gap-2">
        {big.map((p, i) => (
          <button key={p.id} type="button" onClick={() => open(i + 1)} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.srcSmall} alt={altFor(p)} loading="lazy" className="h-full w-full object-cover" />
            <span className={`absolute bottom-2.5 left-2.5 px-2.5 py-1 text-xs ${chip}`}>
              {i + 2} · {categoryLabel(p)}
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {small.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => open(i + 3)}
            className="aspect-[1/0.82] overflow-hidden rounded-xl bg-sand"
            aria-label={t.gallery.openPhoto(i + 4, categoryLabel(p))}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.srcSmall} alt={altFor(p)} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => open(0)}
          className="grid aspect-[1/0.82] place-items-center rounded-xl bg-charcoal text-center text-[13px] leading-4 font-medium text-ivory"
        >
          <span>
            {t.gallery.allPhotos[0]}
            <br />
            {t.gallery.allPhotos[1]}
          </span>
        </button>
      </div>
    </div>
  );
}

function Lightbox({
  photos,
  index,
  altFor,
  categoryLabel,
  onChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  altFor: (p: GalleryPhoto) => string;
  categoryLabel: (p: GalleryPhoto) => string;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const photo = photos[index];
  const go = (step: number) => onChange((index + step + photos.length) % photos.length);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-charcoal/90"
      aria-label={t.gallery.dialog}
    >
      <div className="flex h-dvh w-screen flex-col items-center justify-center gap-4 p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.srcLarge} alt={altFor(photo)} className="max-h-[80dvh] max-w-full rounded-2xl object-contain" />
        <div className="flex items-center gap-3 text-ivory">
          <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full border border-ivory/60" aria-label={t.gallery.prev}>
            <ArrowLeftIcon />
          </button>
          <p className="min-w-40 text-center text-sm">
            {categoryLabel(photo)} · {index + 1} / {photos.length}
          </p>
          <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center rounded-full bg-ivory text-charcoal" aria-label={t.gallery.next}>
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
        <button type="button" onClick={() => ref.current?.close()} className="btn-light absolute top-4 right-4">
          {t.gallery.close}
        </button>
      </div>
    </dialog>
  );
}
