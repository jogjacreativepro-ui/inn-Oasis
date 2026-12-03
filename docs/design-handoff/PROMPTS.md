# Prompt untuk Claude Code di VS Code

Folder ini ditaruh di `docs/design-handoff/` di dalam repo Inn Oasis. Tempel prompt di bawah satu per satu ke Claude Code. Setelah tiap fase, cek hasilnya di browser, lalu commit sebelum lanjut ke fase berikutnya.

## Prompt 0 — orientasi (sekali di awal)

```
Baca docs/design-handoff/HANDOFF.md sampai habis, lalu buka docs/design-handoff/design/home.html dan docs/design-handoff/design/property.html sebagai acuan visual. Jangan ubah kode dulu. Petakan setiap bagian desain ke file yang sudah ada di repo ini (komponen, halaman, query data), sebutkan apa saja yang perlu dibuat baru, lalu tulis rencana kerja per fase sesuai bagian 7 di HANDOFF.md. Kalau ada yang belum jelas, tanyakan ke saya dulu.
```

## Prompt 1 — font dan tipografi

```
Kerjakan fase 1 dari docs/design-handoff/HANDOFF.md: ganti Inter dengan Archivo (pakai axis wdth) dan tambahkan Playfair Display Italic lewat next/font/google, lalu tambahkan token font dan utility font-stretch di globals.css. Jalankan build, pastikan semua halaman masih tampil normal, lalu beri ringkasan perubahannya.
```

## Prompt 2 — header dan footer

```
Lanjut fase 2: sesuaikan header dan bangun ulang footer seperti di design/home.html, termasuk wordmark besar "Inn Oasis" yang berisi foto. Pakai token warna yang sudah ada di globals.css, jangan menyalin inline style dari file preview. Cek tampilannya di lebar 1280px dan 390px. Untuk form "Register interest" Yogyakarta, tanyakan dulu ke saya mau disimpan lewat endpoint enquiry yang ada atau dibuatkan jenis baru.
```

## Prompt 3 — halaman Home

```
Lanjut fase 3: terapkan semua section Home sesuai bagian 4 di HANDOFF.md, urut dari hero sampai CTA band. Data area, jumlah rumah per area, dan featured homes diambil dari database, bukan ditulis manual. Section testimoni dibuat layout-nya saja dan disembunyikan karena belum ada ulasan asli. Bandingkan hasilnya dengan design/home.html di lebar desktop dan HP.
```

## Prompt 4 — halaman detail properti

```
Lanjut fase 4: terapkan halaman /homes/[slug] sesuai bagian 5 di HANDOFF.md dan design/property.html. Semua isi panel (deskripsi, fasilitas kamar dan umum, tarif, add-on, ketentuan bayar, lokasi) diambil dari database, dan bagian yang datanya kosong tidak ditampilkan. Urutan galeri foto harus tetap Front sampai Facilities. Pertahankan validasi Zod dan honeypot di form enquiry. Cek dengan properti Kos Putri Inn Oasis dan satu properti Melbourne yang datanya masih minim.
```

## Prompt 5 — pengecekan akhir

```
Fase 5: cek tampilan responsif di lebar 390px, 768px, dan 1280px, cek aksesibilitas (kontras teks, focus ring, target sentuh minimal 44px, label form), lalu jalankan Lighthouse mobile untuk Home dan satu halaman detail. Perbaiki yang belum sesuai dan beri laporan singkat.
```

## Catatan

- Yang ditulis dalam kurung siku di file preview (misalnya `[Front photo]`, `[Enquiry email]`, `[Map embed]`, ulasan penyewa) adalah placeholder dan tidak boleh ikut tampil di website.
- Kalau Claude Code di VS Code Anda bisa membuka link artifact claude.ai, link canvas dan design system ada di bagian atas HANDOFF.md. Folder ini tetap jadi acuan utama karena bisa dibaca tanpa internet.
