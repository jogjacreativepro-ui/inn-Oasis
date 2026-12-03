// Konfigurasi identitas & kontak. Satu tempat untuk diubah.
// Teks yang berbeda per bahasa (judul, deskripsi, label menu) ada di kamus src/content/i18n.
export const site = {
  name: "Inn Oasis Accommodation",
  shortName: "Inn Oasis",
  // Tagline brand, tidak diterjemahkan
  tagline: "Your sanctuary in the city",
  // Situs statis: nilai env dibaca saat build. Email kontak juga dipakai public/api/enquiry.php (ubah bersamaan).
  url: (process.env.SITE_URL ?? "https://innoasisstay.com").replace(/\/$/, ""),
  email: process.env.CONTACT_EMAIL ?? "innoasis01@gmail.com",
  // Nomor WhatsApp admin pusat (Australia). Semua tombol "Chat on WhatsApp" memakai nomor ini. BUKAN nomor per kos.
  whatsappNumber: process.env.WHATSAPP_NUMBER ?? "61469549559",
  whatsappDisplay: "+61 469 549 559",
  // Nomor kontak Indonesia: hanya tampil di daftar kontak (Contact, footer, halaman legal, data SEO), bukan tujuan tombol WhatsApp.
  indonesiaNumber: "6282324019824",
  indonesiaDisplay: "+62 823 2401 9824",
  abn: "78 446 615 885",
};

// Label menu dari kamus: t.nav[key]. Alamat tanpa awalan bahasa; pakai localePath() untuk versi Indonesia.
export const nav = [
  { href: "/", key: "home" },
  { href: "/homes/", key: "homes" },
  { href: "/about/", key: "about" },
  { href: "/contact/", key: "contact" },
] as const;

// Nama negara sama dalam bahasa Inggris dan Indonesia
export const countries = {
  AU: { label: "Australia", slug: "australia" },
  ID: { label: "Indonesia", slug: "indonesia" },
} as const;
