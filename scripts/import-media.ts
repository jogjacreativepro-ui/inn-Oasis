import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { PROPERTIES } from "../src/content/seed-data";
import { PHOTO_CATEGORIES, type PhotoCategory } from "../src/lib/photo-categories";

/**
 * Import foto per properti dengan URUTAN BAKU:
 *   1 muka depan -> 2 living room -> 3 kitchen -> 4 kamar tidur -> 5 kamar mandi -> 6 mesin cuci -> 7 fasilitas
 *
 * Struktur folder (buat otomatis dengan: npm run media:scaffold):
 *   media-inbox/<slug-properti>/1-muka-depan/*.jpg
 *   media-inbox/<slug-properti>/2-living-room/*.jpg
 *   ...
 *   media-inbox/<slug-properti>/7-fasilitas/*.jpg
 *
 * Alternatif tanpa subfolder: nama file diawali kategori, misal "kamar-tidur-01.jpg" atau "4-kamar-tidur (2).jpg".
 * Kategori yang kosong dilewati. Di dalam satu kategori, urutan mengikuti nama file (natural sort: 2 sebelum 10).
 *
 * Setiap import MENGGANTI semua foto properti tersebut (aman diulang). Hasil: file WebP di public/media/properties/<slug>/
 * dan daftar urutan foto di src/content/photos.json (dibaca website saat build). Commit keduanya lalu push untuk deploy.
 * Opsi: --only <slug>   hanya satu properti
 *       --dry-run       tampilkan rencana tanpa menulis apa pun
 */

const INBOX = path.resolve(process.env.MEDIA_INBOX ?? "./media-inbox");
const MEDIA_ROOT = path.resolve("./public/media");
const MANIFEST = path.resolve("./src/content/photos.json");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".avif", ".tif", ".tiff"]);
const SIZES = { large: 1600, small: 800 } as const;

// Nama folder/awalan file yang dikenali untuk tiap kategori (Indonesia & Inggris).
const ALIASES: Record<PhotoCategory, string[]> = {
  FRONT: ["muka-depan", "tampak-depan", "depan", "front", "exterior", "facade"],
  LIVING: ["living-room", "livingroom", "living", "ruang-tamu", "ruang-keluarga", "lounge"],
  KITCHEN: ["kitchen", "dapur"],
  BEDROOM: ["kamar-tidur", "bedroom", "kamar", "room"],
  BATHROOM: ["kamar-mandi", "bathroom", "toilet", "km"],
  LAUNDRY: ["mesin-cuci", "laundry", "cuci"],
  FACILITY: ["fasilitas", "fasilitas-umum", "facilities", "facility"],
};

function normalise(name: string) {
  return name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "") // ekstensi
    .replace(/^[\s\d._-]+/, "") // nomor urut di depan: "1-", "04 ", "7."
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Cocokkan nama folder/file ke kategori. Alias terpanjang diuji dulu supaya "kamar-mandi" tidak jadi "kamar". */
export function detectCategory(name: string): PhotoCategory | null {
  const n = normalise(name);
  const candidates = Object.entries(ALIASES)
    .flatMap(([cat, list]) => list.map((alias) => ({ cat: cat as PhotoCategory, alias })))
    .sort((a, b) => b.alias.length - a.alias.length);
  for (const { cat, alias } of candidates) {
    if (n === alias || n.startsWith(`${alias}-`)) return cat;
  }
  return null;
}

const natural = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

type Planned = { category: PhotoCategory; file: string };

async function collect(propertyDir: string): Promise<{ planned: Planned[]; skipped: string[] }> {
  const planned: Planned[] = [];
  const skipped: string[] = [];
  const entries = (await readdir(propertyDir, { withFileTypes: true })).sort((a, b) => natural.compare(a.name, b.name));

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(propertyDir, entry.name);
    if (entry.isDirectory()) {
      const category = detectCategory(entry.name);
      if (!category) {
        skipped.push(`${entry.name}/ (nama folder tidak dikenali)`);
        continue;
      }
      const files = (await readdir(full)).filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase())).sort(natural.compare);
      for (const f of files) planned.push({ category, file: path.join(full, f) });
    } else if (IMAGE_EXT.has(path.extname(entry.name).toLowerCase())) {
      const category = detectCategory(entry.name);
      if (!category) skipped.push(`${entry.name} (awalan nama file tidak dikenali)`);
      else planned.push({ category, file: full });
    }
  }

  // Urutan final: kategori baku dulu, lalu urutan file di dalam kategori (stable sort).
  const rank = new Map(PHOTO_CATEGORIES.map((c, i) => [c, i]));
  planned.sort((a, b) => rank.get(a.category)! - rank.get(b.category)!);
  return { planned, skipped };
}

type PhotoRow = { category: PhotoCategory; position: number; srcLarge: string; srcSmall: string; width: number; height: number };

async function processProperty(slug: string, dryRun: boolean, manifest: Record<string, PhotoRow[]>) {
  if (!PROPERTIES.some((p) => p.slug === slug)) {
    console.warn(`  ! Properti "${slug}" tidak ada di seed-data.ts. Lewati. (Cek slug dengan: npm run media:scaffold)`);
    return;
  }

  const { planned, skipped } = await collect(path.join(INBOX, slug));
  for (const s of skipped) console.warn(`  ! dilewati: ${s}`);
  if (!planned.length) {
    console.log(`  - ${slug}: tidak ada foto, foto lama dibiarkan.`);
    return;
  }

  const summary = PHOTO_CATEGORIES.map((c) => `${c}:${planned.filter((p) => p.category === c).length}`)
    .filter((s) => !s.endsWith(":0"))
    .join(" ");
  console.log(`  - ${slug}: ${planned.length} foto  [${summary}]`);
  if (dryRun) {
    planned.forEach((p, i) => console.log(`      ${String(i + 1).padStart(2)}. ${p.category.padEnd(8)} ${path.relative(INBOX, p.file)}`));
    return;
  }

  const outDir = path.join(MEDIA_ROOT, "properties", slug);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const positions = new Map<PhotoCategory, number>();
  const rows: PhotoRow[] = [];
  for (const p of planned) {
    const position = (positions.get(p.category) ?? 0) + 1;
    positions.set(p.category, position);

    const input = await readFile(p.file);
    const hash = createHash("sha1").update(input).digest("hex").slice(0, 8);
    const base = `${String(PHOTO_CATEGORIES.indexOf(p.category) + 1)}-${p.category.toLowerCase()}-${String(position).padStart(2, "0")}-${hash}`;

    const large = await sharp(input)
      .rotate() // ikuti orientasi EXIF dari HP
      .resize({ width: SIZES.large, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outDir, `${base}.webp`));
    await sharp(input)
      .rotate()
      .resize({ width: SIZES.small, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(path.join(outDir, `${base}-sm.webp`));

    rows.push({
      category: p.category,
      position,
      srcLarge: `/media/properties/${slug}/${base}.webp`,
      srcSmall: `/media/properties/${slug}/${base}-sm.webp`,
      width: large.width,
      height: large.height,
    });
  }
  manifest[slug] = rows;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const onlyIdx = args.indexOf("--only");
  const only = onlyIdx >= 0 ? args[onlyIdx + 1] : undefined;

  try {
    await stat(INBOX);
  } catch {
    throw new Error(`Folder inbox tidak ditemukan: ${INBOX}`);
  }

  const dirs = (await readdir(INBOX, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .filter((name) => !only || name === only)
    .sort(natural.compare);

  const manifest = JSON.parse(await readFile(MANIFEST, "utf8").catch(() => "{}")) as Record<string, PhotoRow[]>;
  console.log(`Import foto dari ${INBOX}${dryRun ? " (dry run)" : ""}`);
  for (const slug of dirs) await processProperty(slug, dryRun, manifest);
  if (!dryRun) {
    // Urutan kunci mengikuti seed-data supaya diff photos.json mudah dibaca
    const ordered = Object.fromEntries(PROPERTIES.flatMap((p) => (manifest[p.slug] ? [[p.slug, manifest[p.slug]]] : [])));
    await writeFile(MANIFEST, `${JSON.stringify(ordered, null, 1)}\n`);
    console.log(`Daftar foto diperbarui: ${path.relative(process.cwd(), MANIFEST)}`);
  }
  console.log("Selesai.");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
