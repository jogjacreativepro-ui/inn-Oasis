# CLAUDE.md - Inn Oasis Accommodation

Website company profile rumah sewa & kos (Melbourne, Semarang, Yogyakarta). Bukan marketplace: tidak ada booking/pembayaran online.
Baca `docs/PRD.md` untuk kebutuhan lengkap dan `README.md` untuk cara menjalankan.

## Stack
- Situs STATIS: Next.js 16 App Router + TypeScript dengan `output: "export"` (+ `trailingSlash`). `npm run build` -> folder `out/`.
- Hosting: Rumahweb Entry Hosting (cPanel, LiteSpeed + PHP, TANPA akses shell), domain https://innoasisstay.com.
- Tidak ada database dan tidak ada server Node di produksi. Data dari `src/content/seed-data.ts` + `src/content/photos.json`.
- Form: satu-satunya kode server adalah `public/api/enquiry.php` (kirim email ke admin).
- Tailwind CSS 4: token warna di `@theme` pada `src/app/globals.css`. Utilitas kustom pakai `@utility`, bukan `@layer components`.
- Zod 4 untuk validasi form (di browser), sharp untuk foto (skrip import di laptop).
- Fitur yang TIDAK bisa dipakai di static export: cookies, server action, route handler dinamis, proxy/middleware, rewrites/redirects, `dynamicParams: true`, optimasi `next/image`.

## Perintah
- Dev: `npm install` lalu `npm run dev` -> http://localhost:3000 (form disimulasikan di dev; PHP hanya jalan di hosting).
- Cek sebelum selesai: `npm run typecheck` dan `npm run build`.
- Ubah data properti: edit `src/content/seed-data.ts` (build gagal bila terjemahan Indonesia kurang).
- Foto: `npm run media:scaffold`, isi `media-inbox/`, `npm run media:import -- --dry-run`, lalu `npm run media:import`.
  Hasil (`public/media/` + `src/content/photos.json`) di-commit dan ikut deploy.
- Deploy: push ke `main` -> GitHub Actions (`.github/workflows/deploy.yml`) build lalu unggah `out/` ke `public_html` via FTPS.

## Aturan bisnis yang TIDAK boleh dilanggar
1. Urutan foto galeri tetap: FRONT (muka depan) -> LIVING -> KITCHEN -> BEDROOM (kamar tidur) -> BATHROOM (kamar mandi) -> LAUNDRY (mesin cuci) -> FACILITY (fasilitas).
   - Urutan `PHOTO_CATEGORIES` di `src/lib/photo-categories.ts` = urutan tampil. Jangan diubah atau dibalik.
   - Kategori tanpa foto dilewati. Galeri selalu lewat `sortPhotos()` di `src/lib/format.ts`.
   - Foto sampul kartu = foto pertama menurut urutan ini.
2. WhatsApp: semua tombol/ajakan WhatsApp memakai SATU nomor admin pusat dari env `WHATSAPP_NUMBER` (default 61469549559) lewat `whatsappLink()`. Nomor kontak Indonesia (`site.indonesiaNumber`, +62 823 2401 9824) hanya tampil di daftar kontak (Contact, footer, halaman legal, data SEO), bukan tujuan tombol. Jangan tampilkan nomor per kos/per properti.
3. Jangan menampilkan data yang belum dikonfirmasi pemilik (harga, ketersediaan, fasilitas). Field kosong = biarkan kosong, status `ON_ENQUIRY` ("Availability on enquiry").
4. Area Yogyakarta tetap ada walau belum ada properti (tampil "Coming soon").
5. Konten publik dua bahasa: Inggris (default, alamat tanpa awalan) dan Indonesia (alamat `/id/...`), tombol EN | ID di menu. Teks baru WAJIB ditulis di kedua bahasa:
   - Teks halaman & komponen server: `src/content/i18n/en.ts` (acuan) dan `id.ts` (strukturnya dicek typecheck). Komponen client: `src/content/i18n/client.ts`.
   - Teks properti: field `id` per properti + `ID_PHRASES` di `src/content/seed-data.ts` (build gagal bila terjemahan kurang). Konten About: `src/content/about.ts`.
   - Nama brand, tagline, nama tempat, dan kampus tidak diterjemahkan. Harga IDR untuk Indonesia, AUD untuk Australia (`formatMoney`).
6. Nama brand: "Inn Oasis Accommodation", tagline "Your sanctuary in the city". "STAY / SPACE" di proposal hanya nama konsep, jangan dipakai.

## Konvensi kode
- Data hanya lewat `src/lib/queries.ts` (fungsi sinkron, dijalankan saat build). Komponen client tidak mengimpor `queries.ts` (seluruh data ikut ke bundle browser); logika yang perlu di browser taruh di file ringan seperti `src/lib/home-filters.ts`.
- Halaman: isi di `src/views/*.tsx` dengan prop `lang`; file rute di `src/app/(en)/...` dan `src/app/(id)/id/...` hanya pembungkus tipis. Dua root layout (route groups), berpindah bahasa = muat ulang halaman.
- Bahasa: komponen server menerima prop `lang` dan memakai `dictionaries[lang]`; komponen client pakai `useI18n()` (`src/components/lang-provider.tsx`). Tautan internal selalu lewat `localePath(lang, "/path/")` (garis miring akhir).
- Metadata halaman memakai `alternates(lang, path)` (`src/views/meta.ts`) supaya canonical + hreflang benar.
- Halaman dinamis (`[slug]`) wajib `generateStaticParams` + `dynamicParams = false`. Saringan Our Homes dihitung di browser (`homes-browser.tsx`), bukan dari `searchParams` server.
- Konfigurasi identitas & kontak hanya di `src/lib/site.ts`; jangan hardcode email/nomor di komponen. Pengecualian: tujuan email form `MAIL_TO` di `public/api/enquiry.php` (ubah bersamaan dengan `site.email`).
- Warna lewat token (`bg-forest`, `text-charcoal`, `bg-sage`, `bg-ivory`, `text-terracotta`, `text-muted`, `border-line`), jangan hex langsung.
- Foto properti disajikan dari `public/media/...` (hasil `media:import`), gambar desain dari `public/images/`.
- `public/.htaccess` menimpa .htaccess di server: blok cPanel (php ini) di dalamnya harus tetap ada. Jangan pakai `<If>` (LiteSpeed).
- Form memakai `useActionState` dengan action di browser (validasi Zod lalu `sendForm()`); saat error, kembalikan `values` supaya isian tidak hilang.
- Komentar kode boleh bahasa Indonesia.

## Fase
- Fase 1 (sekarang): konten Melbourne + desain final selesai, situs statis di Rumahweb; berikutnya uji & rilis.
- Fase 2 (jangan dikerjakan tanpa diminta): filter harga (filter lokasi/kamar/tipe sudah ada di /homes), kalender inspeksi, pembayaran online, panel admin edit properti, multi-admin.
