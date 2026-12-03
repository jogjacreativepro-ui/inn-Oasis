"use client";

import { useEffect, useId, useRef, useState } from "react";

export type MenuOption = {
  value: string;
  label: string;
  /** Teks pendek di tombol (misal "Any" untuk "Any number of rooms") */
  short?: string;
  /** Info di sisi kanan opsi, misal "6 homes" */
  hint?: string;
  soon?: boolean;
};
export type MenuGroup = { label?: string; options: MenuOption[] };

/**
 * Dropdown bergaya (pengganti popup <select> bawaan browser) dengan pola ARIA listbox:
 * panah atas/bawah, Home/End, Enter/Spasi untuk memilih, Esc untuk menutup, klik di luar untuk menutup.
 * Nilai dikirim lewat input hidden supaya tetap ikut form.
 */
export function SelectMenu({
  label,
  name,
  value,
  groups,
  onChange,
  align = "left",
}: {
  label: string;
  name: string;
  value: string;
  groups: MenuGroup[];
  onChange: (value: string) => void;
  align?: "left" | "right";
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const flat = groups.flatMap((g) => g.options);
  const selectedIndex = Math.max(0, flat.findIndex((o) => o.value === value));
  const selected = flat[selectedIndex];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const optionId = (i: number) => `${id}-opt-${i}`;

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const close = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // Opsi aktif selalu terlihat saat bergerak dengan keyboard
  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  function openMenu() {
    setActive(selectedIndex);
    setOpen(true);
  }

  function choose(i: number) {
    setOpen(false);
    buttonRef.current?.focus();
    if (flat[i].value !== value) onChange(flat[i].value);
  }

  function onListKeyDown(e: React.KeyboardEvent) {
    const last = flat.length - 1;
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive((i) => Math.min(last, i + 1)),
      ArrowUp: () => setActive((i) => Math.max(0, i - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => {
        setOpen(false);
        buttonRef.current?.focus();
      },
    };
    if (e.key === "Tab") return setOpen(false);
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  }

  let index = -1;
  const renderOption = (o: MenuOption) => {
    index += 1;
    const i = index;
    const isSelected = i === selectedIndex;
    return (
      <div
        key={o.value || "any"}
        id={optionId(i)}
        role="option"
        aria-selected={isSelected}
        onPointerMove={() => setActive(i)}
        onClick={() => choose(i)}
        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm ${
          i === active ? "bg-sand" : ""
        } ${isSelected ? "font-semibold text-forest" : "text-charcoal"}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`size-4 shrink-0 ${isSelected ? "" : "invisible"}`}>
            <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
          </svg>
          <span className="truncate">{o.label}</span>
        </span>
        {o.hint && (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ${
              o.soon ? "bg-terracotta/20 font-medium text-clay" : "bg-ivory text-muted"
            }`}
          >
            {o.hint}
          </span>
        )}
      </div>
    );
  };

  return (
    // Ponsel: panel menempel ke bar pencarian (form harus `relative`) supaya tidak keluar layar.
    // Layar sm ke atas: panel menempel ke tombolnya sendiri.
    <div ref={rootRef} className="min-w-0 sm:relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            openMenu();
          }
        }}
        className="flex max-w-full min-w-[clamp(76px,10.6vw,140px)] flex-col items-start rounded-full px-2.5 py-1.5 text-left hover:bg-sand/60 aria-expanded:bg-sand sm:px-4"
      >
        <span id={`${id}-label`} className="text-[11px] text-muted">{label}</span>
        <span className="inline-flex max-w-36 items-center gap-1 sm:max-w-52">
          <span id={`${id}-value`} className="truncate text-sm font-medium text-charcoal">
            {selected.short ?? selected.label}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className={`size-3.5 shrink-0 text-charcoal transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </button>
      <input type="hidden" name={name} value={value} />

      {open && (
        <div
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={optionId(active)}
          onKeyDown={onListKeyDown}
          className={`absolute top-full left-0 z-50 mt-3 max-h-80 w-64 max-w-[calc(100vw-2rem)] origin-top overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-1.5 text-left shadow-2xl shadow-charcoal/15 outline-none motion-safe:animate-menu-in ${
            align === "right" ? "sm:right-0 sm:left-auto sm:origin-top-right" : "sm:origin-top-left"
          }`}
        >
          {groups.map((g, gi) =>
            g.label ? (
              <div key={g.label} role="group" aria-labelledby={`${id}-group-${gi}`} className={gi > 0 ? "mt-1 border-t border-line pt-1" : ""}>
                <div id={`${id}-group-${gi}`} role="presentation" className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-muted uppercase">
                  {g.label}
                </div>
                {g.options.map(renderOption)}
              </div>
            ) : (
              g.options.map(renderOption)
            ),
          )}
        </div>
      )}
    </div>
  );
}
