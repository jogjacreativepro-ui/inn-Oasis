import Link from "next/link";
import { site } from "@/lib/site";
import { dictionaries } from "@/content/i18n";
import { localePath, type Lang } from "@/lib/i18n";
import { LogoMark } from "./icons";

/**
 * Logo: lambang di ubin forest + wordmark resmi "Inn Oasis accommodation" (gambar, latar dihapus).
 * tone="light" untuk latar gelap (footer) memakai emas asli; di latar terang emasnya digelapkan supaya terbaca.
 */
export function Logo({ lang, tone = "dark" }: { lang: Lang; tone?: "dark" | "light" }) {
  const t = dictionaries[lang];
  return (
    <Link href={localePath(lang, "/")} className="inline-flex min-h-11 items-center gap-2.5" aria-label={`${site.name}, ${t.nav.home.toLowerCase()}`}>
      <LogoMark className="size-10" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/logo-wordmark.webp"
        alt=""
        width={838}
        height={278}
        className={`h-11 w-auto ${tone === "light" ? "" : "brightness-[.72]"}`}
      />
    </Link>
  );
}
