// Makes the transparent product images in public/cutouts from public/products (macOS 14 or later).
//   node scripts/make-cutouts.mjs            only photos without a cutout yet
//   node scripts/make-cutouts.mjs --all      every photo again
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/products";
const OUT = "public/cutouts";
// Every shoe is 900 px long and stands on the same floor line of a 960 x 540 canvas.
const W = 960, H = 540, LENGTH = 900, FLOOR = 520;

mkdirSync(OUT, { recursive: true });
const files = readdirSync(SRC).filter((f) => f.endsWith(".webp") && (process.argv.includes("--all") || !existsSync(path.join(OUT, f))));
if (!files.length) {
  console.log("Nothing to do.");
  process.exit(0);
}
const tmp = mkdtempSync(path.join(tmpdir(), "cutouts-"));
const masked = path.join(tmp, "masked");
mkdirSync(masked);
try {
  const pngs = await Promise.all(
    files.map(async (f) => {
      const png = path.join(tmp, f.replace(".webp", ".png"));
      await sharp(path.join(SRC, f)).png().toFile(png);
      return png;
    }),
  );
  execFileSync("swift", [path.join(import.meta.dirname, "cutout.swift"), masked, ...pngs], { stdio: "inherit" });
  await Promise.all(
    files.map(async (f) => {
      const shoe = await sharp(path.join(masked, f.replace(".webp", ".png")))
        .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 })
        .resize({ width: LENGTH, height: FLOOR - 20, fit: "inside" })
        .png()
        .toBuffer({ resolveWithObject: true });
      await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
        .composite([{ input: shoe.data, left: Math.round((W - shoe.info.width) / 2), top: FLOOR - shoe.info.height }])
        .webp({ quality: 90, alphaQuality: 95 })
        .toFile(path.join(OUT, f));
      console.log(f, `${shoe.info.width} x ${shoe.info.height}`);
    }),
  );
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
