"use client";

import { createElement, useEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";

/**
 * Animasi muncul saat discroll: fade + geser ke atas, sekali saja.
 * Tujuan: menuntun mata ke bagian yang baru masuk layar.
 * - Elemen yang sudah terlihat saat halaman dibuka tidak disembunyikan (tidak ada kedip).
 * - Pengguna dengan "reduce motion" tidak mendapat animasi.
 * - Tanpa JavaScript konten tetap tampil normal (state disimpan di atribut data-reveal, lihat globals.css).
 */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: "div" | "li" | "section";
  /** Jeda dalam ms, untuk efek bertingkat pada kartu dalam satu baris */
  delay?: number;
  className?: string;
  children: ReactNode;
} & Pick<HTMLAttributes<HTMLElement>, "id" | "aria-labelledby" | "aria-label">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;
  return createElement(as, { ref, className, style, ...rest }, children);
}
