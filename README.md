# Inn Oasis Accommodation - Website

Website company profile untuk Inn Oasis Accommodation ("Your sanctuary in the city"):
rumah sewa dan kos di Melbourne (Australia) dan Indonesia. PRD lengkap ada di `docs/PRD.md`.

Situs produksi: https://innoasisstay.com (hosting Rumahweb). Situs **statis**: semua halaman dibuat saat build,
tanpa database dan tanpa server Node. Form enquiry dikirim ke email admin lewat `public/api/enquiry.php`.

## Stack

| Bagian | Pilihan |
| --- | --- |
| Web | Next.js 16 (App Router, TypeScript, `output: "export"`) |
| Styling | Tailwind CSS 4, token warna di `src/app/globals.css` |
| Data | `src/content/seed-data.ts` (properti) + `src/content/photos.json` (foto) |
| Foto | sharp, diproses ke WebP 1600 px dan 800 px saat import, file di `public/media/` |
| Form | `public/api/enquiry.php` (PHP di hosting, kirim email) |
| Deploy | GitHub Actions: build lalu unggah `out/` ke `public_html` via FTPS |

## Menjalankan di laptop

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:3000  (Indonesia: http://localhost:3000/id/)
```

Di `npm run dev` form tidak benar-benar dikirim (PHP hanya ada di hosting); isinya ditampilkan di konsol browser.

Cek hasil build seperti di hosting:

```bash
npm run build                                       # hasil di out/
python -m http.server 8080 --directory out          # buka http://localhost:8080
```

## Menambah foto properti

Urutan galeri selalu: 1 muka depan, 2 living room, 3 kitchen, 4 kamar tidur, 5 kamar mandi, 6 mesin cuci, 7 fasilitas.
Kategori tanpa foto otomatis dilewati. Urutan dijaga oleh kode, jadi tidak akan terbalik walau foto diunggah acak.

```bash
# 1. Buat folder per properti + 7 subfolder kategori di ./media-inbox
npm run media:scaffold

# 2. Taruh foto di folder yang sesuai, misal media-inbox/burton-ave-clayton/4-kamar-tidur/01.jpg

# 3. Cek rencana urutan tanpa menulis apa pun
npm run media:import -- --dry-run

# 4. Import (semua properti, atau satu saja: -- --only burton-ave-clayton)
npm run media:import
```

Import menulis foto ke `public/media/properties/<slug>/` dan urutannya ke `src/content/photos.json`.
Commit keduanya lalu push. Aturan nama folder lengkap ada di `media-inbox/README.md`.

## Mengubah data properti

Semua lokasi dan properti ada di `src/content/seed-data.ts` (deskripsi, tarif, fasilitas, status).
Edit, cek dengan `npm run build`, lalu push. Nomor WhatsApp, email, dan alamat situs dibaca saat build
(lihat `.env.example`); tujuan email form diatur di `public/api/enquiry.php` (`MAIL_TO`).

## Dua bahasa (EN | ID)

Inggris di alamat tanpa awalan (`/homes/`), Indonesia di `/id/...` (`/id/homes/`). Tombol EN | ID di menu.

| Teks | File |
| --- | --- |
| Halaman & komponen server | `src/content/i18n/en.ts` (acuan) + `id.ts` |
| Komponen client (menu, pencarian, galeri, form) | `src/content/i18n/client.ts` |
| Cerita, misi, nilai (About) | `src/content/about.ts` |
| Data properti | `src/content/seed-data.ts`: field `id` per properti + `ID_PHRASES` untuk label pendek |

`npm run typecheck` gagal bila `id.ts` tidak lengkap, dan `npm run build` gagal bila ada teks properti tanpa terjemahan.

## Deploy (otomatis)

Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`: `npm ci`, typecheck, build, lalu unggah `out/`
ke `public_html` lewat FTPS (hanya file yang berubah) dan cek situs. Deploy manual: tab Actions > "Deploy ke Rumahweb" > Run workflow.

- Secrets repo: `FTP_SERVER` (`haruman.iixcp.rumahweb.net`), `FTP_USERNAME`, `FTP_PASSWORD`.
  Setelah mengganti password hosting di cPanel, perbarui secret: `gh secret set FTP_PASSWORD`.
- `public/.htaccess` menggantikan .htaccess di server (HTTPS, halaman 404, cache). Blok cPanel di dalamnya jangan dihapus.
- File bawaan hosting di `public_html` (`.well-known`, `cgi-bin`, `php.ini`, `.user.ini`) tidak disentuh deploy.

## Struktur

```
src/
  app/(en)/         rute bahasa Inggris (pembungkus tipis), app/(id)/id/ rute bahasa Indonesia
  views/            isi halaman (Home, Homes, Detail, About, Contact, legal, 404) dengan prop `lang`
  components/       kartu properti, pencarian dropdown, galeri, form enquiry, header/footer
  content/          seed-data.ts (properti), photos.json (foto), i18n/ (kamus), about.ts
  lib/              konfigurasi situs, data (queries.ts), format harga, bahasa, filter
public/
  media/            foto properti hasil import
  api/enquiry.php   penerima form -> email admin
  .htaccess         aturan hosting
scripts/            scaffold inbox, import foto
docs/PRD.md         Product Requirements Document
```

## Yang masih menunggu data pemilik

- Ketersediaan kamar semua properti Melbourne (saat ini tampil "Availability on enquiry").
- 601 Little Lonsdale St dan Garnsworthy St: bond, minimum stay, dan fasilitas (Garnsworthy juga tipe hunian).
- Foto yang sama dipakai di beberapa alamat CBD/Docklands/West Melbourne/Carlton; belum diimpor sampai jelas milik properti mana.
- Alamat jalan lengkap kos Semarang, teks House Rules / Privacy / Terms.
- Logo resmi masih dari gambar JPG 1024 px (latar dihapus, `public/images/brand/`); minta file vektor (SVG/AI/PDF) supaya tajam di ukuran besar.
- Area Yogyakarta sudah disiapkan dan tampil "Coming soon"; tambahkan properti di `seed-data.ts` dengan `areaSlug: "yogyakarta"`.
