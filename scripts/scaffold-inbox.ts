import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PROPERTIES } from "../src/content/seed-data";

// Membuat folder kosong untuk setiap properti dengan 7 subfolder kategori, sesuai urutan baku.
// Tinggal taruh foto di folder yang sesuai, lalu jalankan: npm run media:import
export const CATEGORY_FOLDERS = [
  "1-muka-depan",
  "2-living-room",
  "3-kitchen",
  "4-kamar-tidur",
  "5-kamar-mandi",
  "6-mesin-cuci",
  "7-fasilitas",
];

async function main() {
  const inbox = path.resolve(process.env.MEDIA_INBOX ?? "./media-inbox");
  const rows = PROPERTIES.map((p) => ({ slug: p.slug, name: p.name }));
  for (const r of rows) {
    for (const folder of CATEGORY_FOLDERS) await mkdir(path.join(inbox, r.slug, folder), { recursive: true });
    await writeFile(path.join(inbox, r.slug, "_PROPERTI.txt"), `${r.name}\n`);
    console.log(`  ${r.slug}  (${r.name})`);
  }
  console.log(`\n${rows.length} folder properti siap di ${inbox}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
