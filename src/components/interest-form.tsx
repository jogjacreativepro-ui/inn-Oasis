"use client";

import { useActionState, useId } from "react";
import { interestSchema, type InterestState } from "@/lib/enquiry-schema";
import { sendForm } from "@/lib/send-form";
import { ArrowRightIcon } from "./icons";
import { useI18n } from "./lang-provider";

/** "Yogyakarta is coming soon": daftar email di footer, dikirim ke email admin. */
export function InterestForm() {
  const id = useId();
  const { lang, t } = useI18n();

  async function submit(_prev: InterestState, formData: FormData): Promise<InterestState> {
    const email = String(formData.get("email") ?? "").trim();
    // Honeypot: field tersembunyi yang hanya diisi bot
    if (String(formData.get("company") ?? "")) return { status: "success" };
    const parsed = interestSchema(t.validation).safeParse({ email });
    if (!parsed.success) return { status: "error", message: t.validation.invalidEmail, email };
    const result = await sendForm({ form: "interest", lang, email: parsed.data.email });
    if (result === "ok") return { status: "success" };
    return { status: "error", message: result === "rate_limited" ? t.validation.tooMany : t.validation.serverError, email };
  }

  const [state, action, pending] = useActionState<InterestState, FormData>(submit, { status: "idle" });

  return (
    <form action={action} className="flex flex-col gap-3" noValidate>
      <p className="stretch-wide text-lg leading-6 font-semibold tracking-[-0.02em] text-ivory">{t.interest.title}</p>
      {state.status === "success" ? (
        <p role="status" className="text-sm leading-5 text-ivory">
          {t.interest.success}
        </p>
      ) : (
        <>
          {/* Honeypot anti-spam */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <label htmlFor={id} className="text-sm leading-5">{t.interest.label}</label>
          <input
            id={id}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.enquiry.emailPlaceholder}
            defaultValue={state.status === "error" ? state.email : undefined}
            aria-invalid={state.status === "error" ? true : undefined}
            aria-describedby={state.status === "error" ? `${id}-error` : undefined}
            className="min-h-11 border-0 border-b border-ivory/55 bg-transparent py-2.5 text-[15px] text-ivory placeholder:text-ivory/60 focus-visible:outline-ivory"
          />
          {state.status === "error" && (
            <p id={`${id}-error`} role="alert" className="text-sm text-terracotta">{state.message}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="btn mt-1.5 self-start bg-terracotta px-5 text-charcoal hover:bg-terracotta/85 focus-visible:outline-ivory"
          >
            {pending ? t.interest.sending : t.interest.submit}
            <ArrowRightIcon />
          </button>
        </>
      )}
    </form>
  );
}
