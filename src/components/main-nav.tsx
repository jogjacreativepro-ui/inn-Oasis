"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, MenuIcon } from "./icons";
import { LanguageSwitch } from "./language-switch";
import { useI18n } from "./lang-provider";

/** `exact`: hanya aktif di alamat itu sendiri (Home), bukan di semua halaman di bawahnya */
type Item = { href: string; label: string; exact?: boolean };

// Pil kaca di header: putih tembus pandang di atas header yang juga transparan
const pill = "flex items-center rounded-full border border-white/60 bg-white/60 shadow-sm shadow-charcoal/5";

/**
 * Menu utama: pil putih di tengah (desktop) dan tombol "Menu" dengan panel lipat (di bawah 768px).
 * Item aktif: latar sand, teks forest, titik terracotta. Tombol bahasa EN | ID di kanan "Contact".
 */
export function MainNav({ items, cta }: { items: readonly Item[]; cta: Item }) {
  // Alamat selalu diakhiri "/" (trailingSlash) supaya cocok dengan href menu
  const pathname = usePathname().replace(/\/?$/, "/");
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const activeItem = (item: Item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href));
  const isActive = (href: string) => {
    const item = items.find((i) => i.href === href);
    return item ? activeItem(item) : false;
  };

  return (
    <>
      <div className={`hidden p-1 text-sm md:flex ${pill}`}>
        <nav aria-label={t.nav.mainAria} className="flex items-center">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 ${active ? "bg-sand font-medium text-forest" : "text-charcoal/80 hover:text-forest"}`}
              >
                {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-terracotta" />}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Kanan: pil bahasa EN | ID terpisah dari menu, lalu CTA (CTA mulai 1024px; di 768-1023px header terlalu sempit) */}
      <div className="hidden items-center gap-2 md:flex">
        <div className={`p-1 ${pill}`}>
          <LanguageSwitch />
        </div>
        <a href={cta.href} className={`btn hidden gap-1.5 px-5 text-charcoal hover:bg-white lg:inline-flex ${pill}`}>
          {cta.label}
          <ArrowUpRightIcon />
        </a>
      </div>

      {/* Ponsel */}
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 bg-white/60 px-[18px] py-2.5 text-sm font-medium md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <MenuIcon />
        {open ? t.nav.close : t.nav.menu}
      </button>
      {open && (
        <div
          id="mobile-menu"
          // Padat (bukan kaca): blur tidak bekerja di dalam header yang sudah ber-blur, teks halaman akan tembus
          className="absolute inset-x-0 top-full border-b border-line bg-ivory px-6 pb-6 shadow-lg shadow-charcoal/10 md:hidden"
        >
          <nav aria-label={t.nav.mainAria} className="flex flex-col divide-y divide-line">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`py-3 text-lg ${isActive(item.href) ? "font-semibold text-forest" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="text-sm text-muted">{t.nav.language}</span>
            <LanguageSwitch size="lg" />
          </div>
          <a href={cta.href} className="btn mt-4 w-full gap-1.5 bg-white text-charcoal hover:bg-sand">
            {cta.label}
            <ArrowUpRightIcon />
          </a>
        </div>
      )}
    </>
  );
}
