# PRD Website Inn Oasis Accommodation

21 Oktober 2026

## Ringkasan produk

Website company profile untuk Inn Oasis Accommodation ("Your sanctuary in the city"), pengelola rumah sewa dan kos di Melbourne, Australia dan di Indonesia. Fungsinya etalase properti, pusat informasi, dan jalur kontak sebelum calon penyewa menghubungi admin. Website ini bukan marketplace dan tidak punya booking atau pembayaran online pada fase 1.

Konten publik dua bahasa: Inggris (default) dan Indonesia lewat tombol EN | ID di menu, mengikuti proposal JOGPRO. Nama konsep "STAY / SPACE" di proposal diganti identitas asli: Inn Oasis Accommodation. Situs dibangun sebagai website statis (HTML jadi) yang di-hosting di Rumahweb pada domain innoasisstay.com; form dikirim ke email admin lewat PHP kecil di hosting.

Ringkasan pembuka yang dipakai di Home:

> Welcome to Inn Oasis Accommodation. Your Home Away From Home, Across Borders. Comfortable, affordable, and fully equipped rooms for students, travellers and workers, across Melbourne (Australia) and Indonesia.

## Tujuan dan indikator keberhasilan

Tujuan fase 1 adalah calon penyewa bisa menemukan properti per lokasi, yakin lewat foto dan informasi yang jelas, lalu menghubungi admin dalam satu langkah.

| Tujuan | Indikator | Cara mengukur |
| --- | --- | --- |
| Mudah menemukan properti | Setiap properti bisa dicapai maksimal 2 klik dari Home | Uji navigasi manual |
| Membangun kepercayaan | Setiap properti aktif punya foto berurutan, fasilitas, dan status | Cek `seed-data.ts` dan halaman hasil build sebelum tayang |
| Mudah menghubungi | Tombol WhatsApp admin dan form enquiry ada di setiap halaman detail | Uji manual di HP dan desktop |
| Lead tidak hilang | Setiap enquiry dikirim ke email admin (innoasis01@gmail.com) dengan Reply-To pengirim | Kirim enquiry uji |
| Cepat di ponsel | Lighthouse mobile Performance dan SEO di atas 90 setelah desain final | Lighthouse setelah desain final |

## Audiens dan perjalanan pengunjung

Tiga kelompok utama dari proposal, ditambah mahasiswa lokal untuk properti Indonesia. Semua butuh hal yang sama: kejelasan fasilitas, lokasi, harga, dan cara menghubungi.

| Segmen | Yang dicari | Implikasi ke website |
| --- | --- | --- |
| International students (Melbourne) | Jarak ke kampus/transport, fasilitas, aturan rumah | Tag kedekatan (misal "5 min to Clayton Station"), house rules |
| Young professionals | Kenyamanan, akses lokasi, cepat di ponsel | Mobile-first, info ringkas di atas lipatan |
| Newcomers dan housemates | Gambaran ruang bersama, cara inspeksi | Galeri berurutan, tombol Request inspection |
| Mahasiswa Indonesia (UNNES dan kelak Yogyakarta) | Harga per tahun/semester, fasilitas kamar, khusus putri/putra | Tarif multi-periode dan label penghuni |

Alurnya lurus dan manual, tanpa booking otomatis:

1. Discover: melihat profil dan pilihan lokasi.
2. Explore: membaca foto, fasilitas, harga, dan lokasi properti.
3. Enquire: kirim form enquiry atau chat WhatsApp admin (+61 469 549 559).
4. Follow-up: admin mengonfirmasi detail dan jadwal inspeksi lewat email atau WhatsApp.

## Struktur halaman

Lima halaman inti dari proposal ditambah halaman legal, masing-masing dalam bahasa Inggris (alamat tanpa awalan) dan Indonesia (alamat `/id/...`). Enquiry dibaca di inbox email admin.

| Halaman | URL | Isi utama |
| --- | --- | --- |
| Home | `/` | Judul besar + pencarian pill + foto kota, pernyataan About dengan angka dari data properti, 3 jalur (Melbourne, Semarang, Yogyakarta), area dalam lingkaran foto, 4 properti unggulan, ajakan WhatsApp/enquiry |
| About Us | `/about` | Cerita pengelola, nilai "Comfort meets value", operasi lintas negara |
| Our Homes | `/homes` | Dropdown Location / Rooms / Type (`?location=&rooms=&type=`), grid kartu properti; area tanpa properti tampil kartu "Coming soon" |
| Home Details | `/homes/[slug]` | Galeri berurutan, alamat, tag kedekatan, fasilitas kamar dan umum, tarif, ketentuan bayar, form enquiry, tombol WhatsApp |
| Contact | `/contact` | Form enquiry umum, WhatsApp admin, email |
| Legal | `/house-rules`, `/privacy`, `/terms` | Teks dari pengelola (placeholder sampai disetujui) |

Alur Home dan Our Homes mengikuti referensi [Mulia Accommodation](https://www.muliaaccommodation.com.au/) atas permintaan pemilik (revisi 21 Oktober 2026), dengan identitas dan palet Inn Oasis:

- Our Homes memakai tiga dropdown seperti Mulia: Location (negara lalu area), Rooms (1–2, 3–4, 5+ kamar tidur) dan Type (tipe yang ada di data). Filter jalan tanpa JavaScript (form GET) dan langsung menyaring saat dropdown berubah bila JavaScript aktif.
- Kartu properti menampilkan alamat, area, tag kedekatan, jumlah kamar, tipe, status, dan harga "from" bila ada. Mulia tidak menampilkan harga atau status.
- Bagian Mulia yang tidak punya data asli tidak ditiru: testimoni dan angka "track record" diganti angka dari data properti (jumlah properti, area, negara).
- Tampilan final (22 Oktober 2026) mengikuti desain yang disetujui di Claude Design, spesifikasi lengkap di `docs/design-handoff/HANDOFF.md` (preview `docs/design-handoff/design/`): huruf Archivo dengan sumbu lebar, satu kata aksen Playfair Display Italic di beberapa judul, bagian Home "How it works", "Explore by area", "Every home, one chat away", CTA selebar layar yang menyambung ke footer, footer dengan wordmark berisi foto dan daftar minat Yogyakarta (disimpan sebagai enquiry). Revisi sebelumnya (21 Oktober) mengikuti UI referensi Realto (Home) dan Housen (detail properti) dengan palet Inn Oasis: menu pil di tengah, hero dengan foto yang memudar halus ke latar, kartu foto penuh, galeri mosaik + lightbox, panel kontak menempel di samping, footer gelap dengan wordmark besar. Testimoni, agen perorangan, aplikasi, dan newsletter dari referensi tidak dipakai karena belum ada datanya.
- Halaman detail memakai galeri berurutan per kategori dengan label (Front, Living room, dan seterusnya) serta panel enquiry yang menempel di samping pada desktop dan tombol WhatsApp mengambang plus ringkasan harga di bawah judul pada ponsel.
- Area yang belum punya properti (Yogyakarta) tetap tampil sebagai "Coming soon" dengan ajakan mendaftar minat.

## Data lokasi dan properti

Total 16 properti di 8 area: 15 di Melbourne, 1 di Semarang, dan Yogyakarta disiapkan kosong. Semua sudah masuk ke data awal (seed). Untuk Melbourne, deskripsi, harga, fasilitas, dan foto menunggu file per lokasi dari pemilik.

| Negara | Area | Properti (alamat) | Postcode |
| --- | --- | --- | --- |
| Australia | Melbourne CBD | 8 Sutherland St; 33 Mackenzie St; 668 Bourke St; 228 A'Beckett St; 601 Little Lonsdale St; 199 William St | 3000 |
| Australia | West Melbourne | 162 Rosslyn St | 3003 |
| Australia | Docklands | 673 La Trobe St | 3008 |
| Australia | Carlton | 551 Swanston St | 3053 |
| Australia | Clayton | Burton Ave; Kanooka Grove; Marshall Ave; Stockdale Ave | 3168 |
| Australia | Springvale | Royal Ave; Garnsworthy St | 3171 |
| Indonesia | Semarang, Gunung Pati (UNNES) | Kos Putri INN OASIS | - |
| Indonesia | Yogyakarta | belum ada, tampil "Coming soon" | - |

Detail Kos Putri INN OASIS (Semarang) yang sudah diketahui:

- Khusus putri, bangunan baru, 26 kamar tersedia, kamar mandi dalam, AC. Sekitar 5 menit naik motor ke UNNES pusat.
- Fasilitas kamar: springbed 120 x 200, lemari custom, meja dan kursi belajar, bantal, sprei, selimut, AC, kloset duduk, rak sepatu dan hanger.
- Fasilitas umum: Smart TV, water heater, CCTV 24 jam, WiFi, mesin cuci dan jemuran, lounge dan coworking, garasi motor tertutup, bebas jam malam (kunci gerbang), 2 dapur, kulkas, peralatan masak, air minum, teh dan gula gratis, penjaga kos (sister kost).
- Termasuk harga: air, WiFi, sampah. Listrik memakai token.
- Tarif: Rp14.400.000 per tahun atau Rp8.000.000 per semester. Tambahan opsional Smart TV di kamar Rp1.000.000 per tahun dan water heater Rp1.000.000 per tahun.
- Pembayaran: DP booking Rp2.000.000, pelunasan saat masuk. Survei gratis, dijadwalkan lewat WhatsApp admin.

Semua tombol WhatsApp di website memakai nomor admin pusat (+61 469 549 559). Nomor kontak Indonesia (+62 823 2401 9824) hanya tampil di daftar kontak (Contact, footer, halaman legal). Nomor per kos tidak ditampilkan.

Identitas usaha: email innoasis01@gmail.com, ABN 78 446 615 885 (tampil di Contact, footer, halaman legal, dan data SEO Organization di Home).

## Kebutuhan fungsional fase 1

| ID | Kebutuhan | Kriteria terima |
| --- | --- | --- |
| F1 | Pencarian properti | `/homes` dengan dropdown Location / Rooms / Type; area kosong tampil "Coming soon"; hasil kosong menampilkan ajakan hapus filter atau tanya via WhatsApp |
| F2 | Kartu properti | Foto sampul (foto pertama sesuai urutan), alamat, area, tag kedekatan, jumlah kamar, tipe, status, harga "from" bila ada |
| F3 | Detail properti | Galeri, deskripsi, fasilitas kamar dan umum, tarif multi-periode, add-on, ketentuan bayar, lokasi |
| F4 | Urutan foto tetap | Lihat aturan di bawah; urutan tidak boleh terbalik |
| F5 | Form enquiry | Nama, email, WhatsApp/telepon, jenis (pertanyaan atau inspeksi), properti, tanggal masuk, pesan; tersimpan di DB; validasi server; anti-spam honeypot |
| F6 | WhatsApp admin | Satu nomor global untuk semua tombol (+61 469 549 559), pesan otomatis terisi nama properti; nomor Indonesia (+62 823 2401 9824) hanya di daftar kontak |
| F7 | Enquiry ke email | `public/api/enquiry.php` di hosting mengirim enquiry dan minat Yogyakarta ke email admin; validasi di browser dan di PHP |
| F8 | Status properti | Available, Availability on enquiry (default selama data belum dikonfirmasi), Full, Coming soon; properti bisa disembunyikan tanpa dihapus |
| F9 | Import foto | Satu perintah memproses folder foto per properti menjadi WebP dua ukuran dan mencatatnya di DB |

Aturan urutan foto (F4). Galeri selalu diurutkan berdasarkan kategori dulu, lalu nomor urut di dalam kategori:

1. Muka depan (front)
2. Living room
3. Kitchen
4. Kamar tidur (bedroom)
5. Kamar mandi (bathroom)
6. Mesin cuci (laundry)
7. Fasilitas (facilities)

Kategori yang tidak punya foto dilewati tanpa mengubah urutan sisanya. Urutan dijaga oleh kode, bukan oleh urutan upload, sehingga foto tidak akan terbalik walau diunggah acak. Struktur folder untuk import:

```
media-inbox/<slug-properti>/1-muka-depan/*.jpg
media-inbox/<slug-properti>/2-living-room/*.jpg
...
media-inbox/<slug-properti>/7-fasilitas/*.jpg
```

## Kebutuhan non-fungsional

| Aspek | Ketentuan |
| --- | --- |
| Responsif | Mobile-first; nyaman di HP, tablet, desktop |
| Performa | Foto diproses ke WebP 800 px dan 1600 px saat import; semua halaman dibuat saat build (HTML statis); target Lighthouse mobile di atas 90 |
| SEO dasar | Judul dan meta per halaman, Open Graph, `sitemap.xml`, `robots.txt`, data terstruktur schema.org Accommodation |
| Keamanan | Validasi form dengan Zod di browser dan ulang di PHP, honeypot, batas 5 pesan per 10 menit per IP, hanya menerima dari domain sendiri, pencegahan header injection; kredensial FTP hanya di GitHub Secrets |
| Privasi | Data enquiry hanya dipakai untuk menindaklanjuti calon penyewa; teks kebijakan disetujui pengelola sebelum tayang |
| Bahasa | Inggris (default, `/...`) dan Indonesia (`/id/...`), lengkap dengan hreflang. Teks UI di `src/content/i18n/`, terjemahan data properti di `seed-data.ts` (build gagal bila kurang) |
| Operasional | `git push` ke main: GitHub Actions build lalu unggah ke `public_html` via FTPS; tidak ada server yang perlu dirawat |

## Arsitektur teknis

Situs statis: Next.js membuat semua halaman (dua bahasa, 16 properti) menjadi HTML saat build. Tidak ada database
dan tidak ada server Node di produksi, sehingga cukup shared hosting biasa (Rumahweb Entry Hosting, LiteSpeed + PHP).

```
 seed-data.ts + photos.json ---> npm run build (GitHub Actions) ---> out/ ---FTPS---> public_html (Rumahweb)
        ^                                                                                  |
 media-inbox/ --npm run media:import--> public/media/*.webp                 Browser / ponsel
                                                                                           |
                                         form enquiry --POST--> /api/enquiry.php --mail()--> innoasis01@gmail.com
```

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, TypeScript, `output: "export"`) | Komponen yang sama, hasil akhir HTML statis yang cepat dan murah di-hosting |
| Styling | Tailwind CSS 4 dengan token warna proposal | Forest #24473D, Sage #B2C4B4, Ivory #F7F5F0, Terracotta #C88E6C, Charcoal #22342E |
| Data | `src/content/seed-data.ts` + `src/content/photos.json` | Sumber kebenaran tunggal, dicek saat build (terjemahan wajib lengkap) |
| Validasi | Zod (browser) + PHP (server) | Pesan error dua bahasa di browser, pengecekan ulang sebelum email dikirim |
| Foto | sharp (`npm run media:import` di laptop) | Resize ke WebP saat import; hasil di-commit dan ikut deploy |
| Form | `public/api/enquiry.php` | Satu-satunya kode server; mengirim email, tanpa database |
| Deploy | GitHub Actions + FTPS ke `public_html` | Hanya file yang berubah yang diunggah |

Perintah dasar:

```
npm install
npm run dev                  # http://localhost:3000 (form disimulasikan, PHP hanya ada di hosting)
npm run media:import         # foto dari media-inbox/
npm run build                # hasil di out/
```

## Model data

Didefinisikan sebagai tipe di `src/content/seed-data.ts` dan dibentuk untuk halaman oleh `src/lib/queries.ts`.
Harga disimpan sebagai angka bulat dalam mata uang properti (AUD atau IDR) dengan periode, sehingga kos bisa punya tarif tahunan dan semester sekaligus.

| Data | Isi penting | Catatan |
| --- | --- | --- |
| Area | slug, name, country (AU / ID), city, terjemahan `id` | Area tanpa properti tampil "Coming soon" |
| Property | slug, name, address, suburb, postcode, type, status, tenantGender, proximity, summary, description, currency, bedrooms, inclusions, paymentTerms, isFeatured, terjemahan `id` | Satu entri per alamat; urutan array = urutan tampil |
| Rate | amount, period (week / month / semester / year), isAddon, label | Tarif utama dan add-on seperti Smart TV |
| Facility | roomFacilities / sharedFacilities | Label pendek diterjemahkan lewat `ID_PHRASES` |
| Photo (`photos.json`) | category, position, srcLarge, srcSmall, width, height | Urutan = urutan kategori baku, lalu position |

Kategori foto dideklarasikan dalam urutan FRONT, LIVING, KITCHEN, BEDROOM, BATHROOM, LAUNDRY, FACILITY di
`src/lib/photo-categories.ts`, dan `sortPhotos()` menyortir ulang sebelum galeri ditampilkan sebagai pengaman kedua.

## Cakupan, tahapan, dan pertanyaan terbuka

Di luar fase 1 (fase 2, opsional): pencarian dan filter dinamis (jumlah kamar, harga), kalender inspeksi otomatis, deposit atau pembayaran online, panel admin untuk mengedit properti dan foto, multi-admin, notifikasi email otomatis, dan sinkronisasi ke platform pihak ketiga.

Urutan pengerjaan:

1. Pondasi: model data, semua lokasi, halaman dengan tata letak dasar, form enquiry, import foto. Selesai 21 Oktober 2026. Pada 26 Oktober 2026 diubah dari aplikasi Docker + PostgreSQL menjadi situs statis untuk hosting Rumahweb (enquiry ke email, halaman admin dihapus).
2. Konten: deskripsi, tarif, fasilitas, dan foto per properti dari file pemilik, diimpor lewat `media:import`.
3. Desain final: Archivo + aksen Playfair Display Italic, palet proposal, komponen dan animasi di atas token yang sudah ada.
4. Uji dan rilis: Lighthouse, uji form, uji di ponsel, deploy ke hosting Rumahweb (innoasisstay.com).

Pertanyaan terbuka untuk pemilik:

- [ ] File deskripsi dan foto per lokasi Melbourne: kirim dalam format folder di atas atau file aslinya untuk dipetakan.
- [ ] Harga, tipe hunian (kamar atau rumah utuh), dan fasilitas tiap properti Melbourne.
- [ ] "Listrik token" di kos Semarang: termasuk gratis atau penghuni membeli token sendiri?
- [ ] Arti "Range 1 - 2" pada lokasi kos Semarang.
- [x] Email resmi (innoasis01@gmail.com), nomor kontak Indonesia, dan ABN.
- [x] Logo resmi (lambang pohon oasis + wordmark "Inn Oasis accommodation" emas), dipasang di header, footer, hero, favicon.
- [ ] File vektor logo (SVG/AI/PDF) untuk ganti versi gambar.
- [ ] Teks House Rules, Privacy, Terms.
- [x] Bahasa Indonesia: tersedia untuk seluruh situs (tombol EN | ID), default tetap bahasa Inggris.
- [x] Domain dan hosting: innoasisstay.com di Rumahweb Entry Hosting.
