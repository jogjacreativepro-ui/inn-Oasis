// Ikon kecil (grid 20px) dari desain. Semua mewarisi warna teks (currentColor) dan disembunyikan dari pembaca layar.
type IconProps = { className?: string };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Panah keluar situs (WhatsApp) */
export function ArrowUpRightIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke}>
      <path d="M6 14 14 6M7.5 6H14v6.5" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke}>
      <path d="M16 10H4M9 5l-5 5 5 5" />
    </svg>
  );
}

export function MenuIcon({ className = "size-[18px]" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke}>
      <path d="M3.5 6.5h13M3.5 13.5h13" />
    </svg>
  );
}

export function SearchIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" />
    </svg>
  );
}

export function ShareIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} {...stroke} strokeWidth={1.6}>
      <circle cx="14.5" cy="5" r="2.2" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="14.5" cy="15" r="2.2" />
      <path d="m7.5 8.9 5-2.8M7.5 11.1l5 2.8" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M10 2.5c-4.4 0-8 3-8 6.8 0 2.1 1.1 4 2.9 5.2L4 17.5l3.6-1.8c.8.2 1.6.3 2.4.3 4.4 0 8-3 8-6.7S14.4 2.5 10 2.5Z" />
    </svg>
  );
}

export function PinIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M10 2a6 6 0 0 0-6 6c0 4.4 6 10 6 10s6-5.6 6-10a6 6 0 0 0-6-6Zm0 8.2A2.2 2.2 0 1 1 10 5.8a2.2 2.2 0 0 1 0 4.4Z" />
    </svg>
  );
}

export function CheckIcon({ className = "size-4 shrink-0 text-forest" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "size-3.5 shrink-0" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}

export function ImageIcon({ className = "size-[22px]" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 14.5v-9Zm3.2 8.3h7.6a.6.6 0 0 0 .5-.9l-2.3-3.5a.6.6 0 0 0-1 0l-1.5 2.2-1-1.3a.6.6 0 0 0-1 0l-1.8 2.6a.6.6 0 0 0 .5.9ZM7 8.4a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" />
    </svg>
  );
}

/** Rumah dari logo (grid 32) untuk lingkaran area, kartu tanpa foto, dsb. Warna lewat `fill-*`. */
export function HouseGlyph({ className = "size-6 fill-forest" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M9 23V14l7-5 7 5v9h-5v-5h-4v5z" />
    </svg>
  );
}

/** Lambang resmi (pohon oasis emas, latar dihapus) di ubin forest. Sumber: public/images/brand/logo-mark.webp */
export function LogoMark({ className = "size-8" }: IconProps) {
  return (
    <span aria-hidden="true" className={`inline-block shrink-0 rounded-[25%] bg-forest ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/brand/logo-mark.webp" alt="" width={316} height={464} className="size-full object-contain p-[11%]" />
    </span>
  );
}
