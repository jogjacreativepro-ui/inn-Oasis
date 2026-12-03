import localFont from "next/font/local";

// Huruf di-host sendiri dari file Fontsource (build tidak bergantung pada Google Fonts).
// next/font/local memberi preload + font cadangan yang ukurannya disesuaikan (LCP lebih cepat, tanpa lompatan).
// Dipakai kedua root layout (Inggris dan Indonesia).

// Archivo variabel dengan sumbu lebar (wght 100-900, wdth 62-125%) supaya font-stretch bekerja.
export const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// Huruf aksen: hanya untuk satu kata/frasa miring di judul (lihat utilitas `accent`). Tidak di-preload:
// dipakai jauh di bawah lipatan pertama.
export const playfair = localFont({
  src: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
  weight: "400 900",
  style: "italic",
  display: "swap",
  variable: "--font-playfair",
  preload: false,
  fallback: ["Georgia", "serif"],
});
