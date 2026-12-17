// Prepares the site images from the exact bytes used in Figma (exported locally, not in git).
// Usage: node scripts/process-images.mjs <export-dir>
// - "mono" images get the Figma treatment baked in: saturation −1, contrast +10 %.
// - Longest side capped at 2400 px; JPEG (mozjpeg q82), or WebP q85 with alpha for the hero cut-out. next/image then
//   serves AVIF/WebP at the right size, so these files are only the high-quality source.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("src/assets/images");
const MAX = 2400;

/** [export file prefix, output path, mono] — see docs/assets-credits.md for sources. */
const MAP = [
  ["img-01", "home/hero-photo.jpg", true],
  ["img-02", "home/hero-cutout.webp", true],
  ["img-11", "home/discipline-architecture.jpg", true],
  ["img-12", "home/discipline-landscape.jpg", true],
  ["img-03", "projects/plaza-de-la-libertad/card.jpg", true],
  ["img-04", "projects/mova/card.jpg", true],
  ["img-05", "projects/casa-la-pausa/card.jpg", true],
  ["img-06", "projects/forum-udem/card.jpg", true],
  ["img-07", "projects/auditorio-la-ensenanza/card.jpg", true],
  ["img-08", "projects/cefe-las-cometas/card.jpg", true],
  ["img-09", "projects/albarrada-de-mompox/card.jpg", true],
  ["img-10", "projects/hospital-tatama/card.jpg", true],
  ["img-14", "projects/cefe-las-cometas/featured.jpg", true],
  ["img-15", "projects/plaza-de-la-libertad/featured.jpg", true],
  ["img-16", "projects/mova/featured.jpg", true],
  ["img-17", "projects/casa-la-pausa/featured.jpg", true],
  ["img-18", "projects/albarrada-de-mompox/featured.jpg", true],
  ["img-19", "projects/plaza-de-la-libertad/hero.jpg", true],
  ["img-20", "projects/plaza-de-la-libertad/gallery-01.jpg", false],
  ["img-21", "projects/plaza-de-la-libertad/gallery-05.jpg", false],
  ["img-22", "projects/plaza-de-la-libertad/gallery-13.jpg", false],
  ["img-23", "projects/plaza-de-la-libertad/gallery-10.jpg", false],
  ["img-24", "projects/plaza-de-la-libertad/gallery-04.jpg", false],
  ["img-25", "projects/plaza-de-la-libertad/gallery-09.jpg", false],
  ["img-26", "projects/plaza-de-la-libertad/gallery-08.jpg", false],
  ["img-27", "projects/distrito-vera/hero.jpg", true],
  ["img-28", "projects/distrito-vera/gallery-03.jpg", false],
  ["img-29", "projects/distrito-vera/gallery-06.jpg", false],
  ["img-30", "projects/distrito-vera/gallery-05.jpg", false],
  ["img-31", "studio/timeline-mompox.jpg", false],
  ["img-32", "studio/timeline-cefe.jpg", false],
];

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/process-images.mjs <export-dir>");
  process.exit(1);
}

const { readdir, stat } = await import("node:fs/promises");
const files = await readdir(src);
let total = 0;

for (const [prefix, out, mono] of MAP) {
  const file = files.find((name) => name.startsWith(`${prefix}-`));
  if (!file) throw new Error(`Missing export for ${prefix}`);
  const target = path.join(OUT, out);
  await mkdir(path.dirname(target), { recursive: true });

  let image = sharp(path.join(src, file)).rotate().resize({
    width: MAX,
    height: MAX,
    fit: "inside",
    withoutEnlargement: true,
  });
  // Figma: saturation −1, contrast +0.1 (around mid-grey).
  if (mono) image = image.grayscale().linear(1.1, -(128 * 0.1));
  image = out.endsWith(".webp")
    ? image.webp({ quality: 85, alphaQuality: 90, effort: 6 })
    : image.jpeg({ quality: 82, mozjpeg: true, progressive: true });

  await image.toFile(target);
  const { size } = await stat(target);
  const meta = await sharp(target).metadata();
  total += size;
  console.log(
    `${out}  ${meta.width}×${meta.height}  ${Math.round(size / 1024)} KB${mono ? "  mono" : ""}`,
  );
}
console.log(`Total ${Math.round(total / 1024)} KB`);
