import { z } from "zod";
import type { clientDictionaries } from "@/content/i18n/client";

/** Tautan dengan hash ini (tombol "Book a viewing") memilih jenis INSPECTION di form enquiry dan menggulir ke sana. */
export const BOOK_VIEWING_HASH = "#book-viewing";

type Messages = (typeof clientDictionaries)["en"]["validation"];

/**
 * Skema form enquiry, dicek di browser sebelum dikirim (pesan error mengikuti bahasa halaman).
 * public/api/enquiry.php mengecek ulang di server sebelum mengirim email.
 */
export function enquirySchema(m: Messages) {
  return z.object({
    kind: z.enum(["QUESTION", "INSPECTION"]).default("QUESTION"),
    name: z.string().trim().min(2, m.name).max(120),
    email: z.email(m.email).max(200),
    phone: z.string().trim().max(40).optional().transform((v) => v || undefined),
    // Slug properti (halaman detail atau pilihan di form Contact)
    propertyId: z.string().max(120).optional().transform((v) => v || undefined),
    moveInDate: z
      .string()
      .optional()
      .transform((v) => v || undefined)
      .refine((v) => !v || !Number.isNaN(new Date(v).getTime()), m.date),
    stayLength: z.string().trim().max(60).optional().transform((v) => v || undefined),
    message: z.string().trim().min(5, m.message).max(2000),
    // Persetujuan wajib
    consent: z.literal("on", m.consent),
  });
}

export type EnquiryInput = z.infer<ReturnType<typeof enquirySchema>>;

// Form "Yogyakarta is coming soon" di footer: hanya email.
export function interestSchema(m: Messages) {
  return z.object({
    email: z.email(m.email).max(200),
  });
}

export type InterestState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; email?: string };

export type EnquiryState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
      // Nilai yang dikirim, supaya isian tidak hilang saat validasi gagal (React me-reset form setelah action).
      values?: Record<string, string>;
    };
