# media-inbox

Tempat menaruh foto mentah sebelum diimpor. Isi folder ini tidak masuk git.

1. `npm run media:scaffold` membuat folder per properti (daftar properti dari `src/content/seed-data.ts`):

```
media-inbox/
  burton-ave-clayton/
    1-muka-depan/
    2-living-room/
    3-kitchen/
    4-kamar-tidur/
    5-kamar-mandi/
    6-mesin-cuci/
    7-fasilitas/
```

2. Taruh foto di folder kategorinya. Folder yang tidak punya foto biarkan kosong, otomatis dilewati.
   Di dalam satu folder, urutan mengikuti nama file (01.jpg, 02.jpg, ... 10.jpg).
3. Cek dulu: `npm run media:import -- --dry-run`
4. Jalankan: `npm run media:import` (atau `-- --only burton-ave-clayton` untuk satu properti).
   Hasilnya: foto WebP di `public/media/properties/<slug>/` dan urutannya di `src/content/photos.json`.
5. Commit `public/media` dan `src/content/photos.json`, lalu push. Deploy otomatis mengunggahnya ke hosting.

Urutan di website selalu: muka depan, living room, kitchen, kamar tidur, kamar mandi, mesin cuci, fasilitas.
Tidak akan terbalik walau foto diunggah acak.
