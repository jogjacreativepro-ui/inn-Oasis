import { whatsappLink } from "@/lib/format";
import { ArrowUpRightIcon, WhatsAppIcon } from "./icons";

/**
 * Ponsel (di bawah 768px): pil "Chat on WhatsApp" yang menempel di bawah layar, satu nomor admin pusat.
 * Atribut data-floating-cta memberi footer ruang ekstra supaya tidak tertutup (globals.css).
 */
export function WhatsAppFloat({ message, label }: { message: string; label: string }) {
  return (
    <a
      href={whatsappLink(message)}
      data-floating-cta
      className="stretch-wide fixed inset-x-4 bottom-4 z-40 flex min-h-13 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-[15px] font-medium text-ivory shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-ivory)_28%,transparent),0_10px_15px_-3px_color-mix(in_srgb,var(--color-charcoal)_25%,transparent)] md:hidden"
    >
      <WhatsAppIcon className="size-[18px]" />
      {label}
      <ArrowUpRightIcon />
    </a>
  );
}
