// Mengirim form website ke public/api/enquiry.php di hosting (PHP mengirim email ke admin).
// Situs statis tidak punya server Node, jadi PHP hanya ada setelah deploy: di `npm run dev` pengiriman disimulasikan.

export const FORM_ENDPOINT = "/api/enquiry.php";

export type SendResult = "ok" | "rate_limited" | "invalid" | "error";

export async function sendForm(fields: Record<string, string | undefined>): Promise<SendResult> {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) if (value) body.set(key, value);
  body.set("page", window.location.href);

  if (process.env.NODE_ENV === "development") {
    console.info("[dev] Form tidak dikirim (PHP hanya ada di hosting). Isi:", Object.fromEntries(body));
    return "ok";
  }

  try {
    const res = await fetch(FORM_ENDPOINT, { method: "POST", body, headers: { Accept: "application/json" } });
    const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (res.ok && json?.ok) return "ok";
    if (json?.error === "rate_limited" || json?.error === "invalid") return json.error;
    return "error";
  } catch {
    return "error";
  }
}
