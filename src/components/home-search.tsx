"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ROOM_OPTIONS, type LocationGroup } from "@/lib/home-filter-options";
import { SelectMenu, type MenuGroup } from "./select-menu";
import { localePath } from "@/lib/i18n";
import { SearchIcon } from "./icons";
import { useI18n } from "./lang-provider";

type Values = { location: string; rooms: string; type: string };

type Props = {
  groups: LocationGroup[];
  types: { value: string; label: string }[];
  value?: Partial<Values>;
  // Our Homes: langsung menyaring saat pilihan berubah. Home: setelah tombol cari ditekan.
  autoSubmit?: boolean;
};

/**
 * Bar pencarian Location / Rooms / Type berbentuk pil ringkas.
 * HTML awal memakai <select> biasa (jalan tanpa JavaScript sebagai form GET ke /homes);
 * setelah halaman aktif diganti dropdown bergaya (SelectMenu) dengan tampilan tombol yang sama.
 */
export function HomeSearch({ groups, types, value = {}, autoSubmit = false }: Props) {
  const router = useRouter();
  const { lang, t } = useI18n();
  const s = t.search;
  const homesPath = localePath(lang, "/homes/");
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => setEnhanced(true), []);

  const fromProps: Values = { location: value.location ?? "", rooms: value.rooms ?? "", type: value.type ?? "" };
  const [values, setValues] = useState(fromProps);
  // Ikuti URL saat berubah dari luar (misal "Clear filters")
  const propsKey = `${fromProps.location}|${fromProps.rooms}|${fromProps.type}`;
  const [syncedKey, setSyncedKey] = useState(propsKey);
  if (propsKey !== syncedKey) {
    setSyncedKey(propsKey);
    setValues(fromProps);
  }

  function go(v: Values) {
    const params = new URLSearchParams();
    for (const [key, val] of Object.entries(v)) if (val) params.set(key, val);
    const qs = params.toString();
    router.push(qs ? `${homesPath}?${qs}` : homesPath, { scroll: !autoSubmit });
  }

  function update(key: keyof Values, val: string) {
    const next = { ...values, [key]: val };
    setValues(next);
    if (autoSubmit) go(next);
  }

  const locationMenu: MenuGroup[] = [
    { options: [{ value: "", label: s.anywhere }] },
    ...groups.map((g) => ({
      label: g.label,
      options: [
        { value: g.slug, label: s.allOf(g.label), short: g.label },
        ...g.areas.map((a) => ({
          value: a.slug,
          label: a.label,
          hint: a.homeCount ? s.homes(a.homeCount) : s.soon,
          soon: !a.homeCount,
        })),
      ],
    })),
  ];
  const roomsMenu: MenuGroup[] = [
    { options: [{ value: "", label: s.anyRooms, short: s.any }, ...ROOM_OPTIONS.map((o) => ({ value: o.value, label: s.roomOptions[o.value] }))] },
  ];
  const typeMenu: MenuGroup[] = [{ options: [{ value: "", label: s.anyType, short: s.any }, ...types] }];

  return (
    <form
      action={homesPath}
      method="get"
      role="search"
      aria-label={s.aria}
      onSubmit={(e) => {
        e.preventDefault();
        go(values);
      }}
      // Bayangan: bar ini melayang di atas foto/konten, satu-satunya elemen dengan elevasi tinggi
      className="relative inline-flex max-w-full items-center gap-1 rounded-full bg-white py-1.5 pr-1.5 pl-2.5 text-left shadow-xl shadow-charcoal/10"
    >
      {enhanced ? (
        <>
          <SelectMenu label={s.location} name="location" value={values.location} groups={locationMenu} onChange={(v) => update("location", v)} />
          <SelectMenu label={s.rooms} name="rooms" value={values.rooms} groups={roomsMenu} onChange={(v) => update("rooms", v)} align="right" />
          <SelectMenu label={s.type} name="type" value={values.type} groups={typeMenu} onChange={(v) => update("type", v)} align="right" />
        </>
      ) : (
        <>
          <NativeSelect label={s.location} name="location" defaultValue={values.location}>
            {locationMenu.map((g, i) =>
              g.label ? (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </optgroup>
              ) : (
                g.options.map((o) => <option key={o.value || i} value={o.value}>{o.label}</option>)
              ),
            )}
          </NativeSelect>
          <NativeSelect label={s.rooms} name="rooms" defaultValue={values.rooms}>
            {roomsMenu[0].options.map((o) => <option key={o.value} value={o.value}>{o.short ?? o.label}</option>)}
          </NativeSelect>
          <NativeSelect label={s.type} name="type" defaultValue={values.type}>
            {typeMenu[0].options.map((o) => <option key={o.value} value={o.value}>{o.short ?? o.label}</option>)}
          </NativeSelect>
        </>
      )}

      <button
        type="submit"
        className="ml-0.5 grid size-12 shrink-0 place-items-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-forest"
        aria-label={s.submit}
      >
        <SearchIcon />
      </button>
    </form>
  );
}

/** Versi tanpa JavaScript: <select> biasa dengan tampilan tombol yang sama seperti SelectMenu. */
function NativeSelect({ label, name, defaultValue, children }: { label: string; name: string; defaultValue: string; children: ReactNode }) {
  const id = useId();
  return (
    <div className="relative min-w-[clamp(76px,10.6vw,140px)] rounded-full px-2.5 py-1.5 sm:px-4">
      <label htmlFor={id} className="block text-[11px] text-muted">{label}</label>
      <span className="relative inline-flex items-center">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          className="field-sizing-content max-w-36 appearance-none truncate bg-transparent pr-5 text-sm font-medium text-charcoal sm:max-w-52"
        >
          {children}
        </select>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="pointer-events-none absolute right-0 size-3.5 text-charcoal">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </div>
  );
}
