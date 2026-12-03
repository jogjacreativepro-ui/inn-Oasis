"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { BOOK_VIEWING_HASH, enquirySchema, type EnquiryState } from "@/lib/enquiry-schema";
import { sendForm } from "@/lib/send-form";
import { useI18n } from "./lang-provider";

type Option = { id: string; name: string; suburb: string };
type Kind = "QUESTION" | "INSPECTION";

export function EnquiryForm({
  propertyId,
  propertyLabel,
  propertyOptions,
  defaultKind = "QUESTION",
  areaMessages = {},
  defaultPhoneCode = "+61",
  showStayLength = false,
}: {
  /** Halaman detail: slug + nama properti yang ditanyakan */
  propertyId?: string;
  propertyLabel?: string;
  propertyOptions?: Option[];
  defaultKind?: Kind;
  /** Pesan awal per area dari alamat ?area=..., misal { yogyakarta: "Hi, I'm interested in ..." } */
  areaMessages?: Record<string, string>;
  /** Kode negara awal untuk nomor WhatsApp: +61 (Australia) atau +62 (Indonesia) */
  defaultPhoneCode?: "+61" | "+62";
  showStayLength?: boolean;
}) {
  const { lang, t: dict } = useI18n();
  const t = dict.enquiry;
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Validasi di browser, lalu kirim ke PHP di hosting. Saat gagal, isian dikembalikan lewat `values`.
  async function submit(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
    const raw = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, String(v)]));
    // Honeypot: field tersembunyi yang hanya diisi bot
    if (raw.company) return { status: "success" };
    // Gabungkan kode negara dengan nomor ("+62 812 3456 7890"), kecuali nomor sudah diawali "+"
    const { phoneCode, company: _company, ...fields } = raw;
    const phone = fields.phone?.trim();
    const parsed = enquirySchema(dict.validation).safeParse({
      ...fields,
      phone: phone && phoneCode && !phone.startsWith("+") ? `${phoneCode} ${phone}` : phone,
    });
    if (!parsed.success) {
      return { status: "error", message: dict.validation.checkFields, fieldErrors: z.flattenError(parsed.error).fieldErrors, values: raw };
    }
    const d = parsed.data;
    const option = propertyOptions?.find((o) => o.id === d.propertyId);
    const result = await sendForm({
      form: "enquiry",
      lang,
      kind: d.kind,
      name: d.name,
      email: d.email,
      phone: d.phone,
      property: propertyLabel ?? (option ? `${option.name}, ${option.suburb}` : undefined),
      moveInDate: d.moveInDate,
      stayLength: d.stayLength,
      message: d.message,
      consent: d.consent,
    });
    if (result === "ok") return { status: "success" };
    return { status: "error", message: result === "rate_limited" ? dict.validation.tooMany : dict.validation.serverError, values: raw };
  }

  const [state, action, pending] = useActionState<EnquiryState, FormData>(submit, { status: "idle" });
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const [kind, setKind] = useState<Kind>((values.kind as Kind) ?? defaultKind);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === BOOK_VIEWING_HASH) setKind("INSPECTION");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // Pesan awal dari ?area=... (misal tautan "Register your interest" Yogyakarta), hanya bila kotak pesan masih kosong
  useEffect(() => {
    const area = new URLSearchParams(window.location.search).get("area");
    const message = area ? areaMessages[area] : undefined;
    if (message && messageRef.current && !messageRef.current.value) messageRef.current.value = message;
  }, [areaMessages]);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl bg-sage/30 p-6 text-sm">
        <p className="font-semibold text-forest">{t.successTitle}</p>
        <p className="mt-1 text-charcoal">{t.successText}</p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {/* Honeypot anti-spam: disembunyikan dari manusia */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/*
        Jenis enquiry: dua tombol bersegmen + input tersembunyi. Bukan radio, karena React mereset form
        setelah server action dan radio yang dikontrol state ikut kosong.
      */}
      <input type="hidden" name="kind" value={kind} />
      <div role="group" aria-label={t.kindGroup} className="grid grid-cols-2 gap-1 rounded-full bg-sand p-1">
        {(
          [
            ["QUESTION", t.ask],
            ["INSPECTION", t.book],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={kind === value}
            onClick={() => setKind(value)}
            className="min-h-11 rounded-full px-2 text-sm font-medium aria-pressed:bg-forest aria-pressed:text-ivory"
          >
            {label}
          </button>
        ))}
      </div>

      <Field label={t.fullName} name="name" placeholder={t.namePlaceholder} defaultValue={values.name} error={errors.name} required autoComplete="name" />
      <Field label={t.email} name="email" type="email" placeholder={t.emailPlaceholder} defaultValue={values.email} error={errors.email} required autoComplete="email" />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="enquiry-phone" className="text-sm font-medium">{t.phone}</label>
        <div className="flex gap-2">
          <select
            name="phoneCode"
            aria-label={t.countryCode}
            defaultValue={values.phoneCode ?? defaultPhoneCode}
            className="field w-auto flex-none px-2.5"
          >
            <option value="+61">+61</option>
            <option value="+62">+62</option>
          </select>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            placeholder={defaultPhoneCode === "+62" ? "812 3456 7890" : "412 345 678"}
            defaultValue={values.phone}
            aria-invalid={errors.phone ? true : undefined}
            className="field min-w-0 flex-1"
          />
        </div>
        {errors.phone && <span className="text-xs text-red-700">{errors.phone[0]}</span>}
      </div>

      <Field label={t.moveIn} name="moveInDate" type="date" defaultValue={values.moveInDate} error={errors.moveInDate} />

      {propertyId ? (
        <input type="hidden" name="propertyId" value={propertyId} />
      ) : propertyOptions?.length ? (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-property" className="text-sm font-medium">{t.property}</label>
          <select id="enquiry-property" name="propertyId" className="field" defaultValue={values.propertyId ?? ""}>
            <option value="">{t.notSure}</option>
            {propertyOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}, {o.suburb}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {showStayLength && (
        <Field
          label={t.stay}
          name="stayLength"
          placeholder={t.stayPlaceholder}
          defaultValue={values.stayLength}
          error={errors.stayLength}
        />
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="enquiry-message" className="text-sm font-medium">{t.message}</label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          required
          placeholder={t.messagePlaceholder}
          ref={messageRef}
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          className="field resize-y"
        />
        {errors.message && <span className="text-xs text-red-700">{errors.message[0]}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-2.5 text-[13px] leading-[18px] text-muted">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={values.consent === "on"}
            aria-invalid={errors.consent ? true : undefined}
            className="mt-0 size-[18px] flex-none accent-forest"
          />
          {t.consent}
        </label>
        {errors.consent && <span className="text-xs text-red-700">{errors.consent[0]}</span>}
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button type="submit" className="btn-primary min-h-[50px] w-full text-[15px]" disabled={pending}>
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  error?: string[];
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `enquiry-${name}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <input id={id} name={name} type={type} className="field" aria-invalid={error ? true : undefined} {...rest} />
      {error && <span className="text-xs text-red-700">{error[0]}</span>}
    </div>
  );
}
