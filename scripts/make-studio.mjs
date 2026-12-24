// Makes the 5:7 studio shots in public/studio from the cutouts in public/cutouts.
// Two per pair: <slug>.webp (the whole shoe) and <slug>-detail.webp (the toe and laces, shown on hover).
//   node scripts/make-studio.mjs
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/cutouts";
const OUT = "public/studio";
const W = 1000, H = 1400;
const surface = { r: 240, g: 240, b: 240, alpha: 1 }; // #F0F0F0, the same as --surface
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

mkdirSync(OUT, { recursive: true });

// The shoe at a given length on a W x H backdrop, standing on a soft contact shadow.
async function shot(file, length, left) {
  const shoe = await sharp(path.join(SRC, file)).trim({ background: clear, threshold: 10 }).resize({ width: length, kernel: "lanczos3" }).png().toBuffer({ resolveWithObject: true });
  const h = shoe.info.height;
  const top = Math.round((H - h) / 2);
  const sh = Math.round(length * 0.035);
  const pad = 2 * Math.round(length * 0.1);
  const band = await sharp({ create: { width: length - pad, height: sh, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0.38 } } }).png().toBuffer();
  // Build on a wide canvas so parts of the shoe may run out of frame, then crop.
  const CW = length + 2 * W;
  const x = W + left;
  const shadow = await sharp({ create: { width: CW, height: H, channels: 4, background: clear } })
    .composite([{ input: band, left: x + pad / 2, top: top + h - Math.round(sh * 1.15) }])
    .png()
    .toBuffer();
  const soft = await sharp(shadow).blur(length * 0.02).png().toBuffer();
  const full = await sharp({ create: { width: CW, height: H, channels: 4, background: surface } })
    .composite([{ input: soft }, { input: shoe.data, left: x, top }])
    .png()
    .toBuffer();
  return sharp(full).extract({ left: W, top: 0, width: W, height: H }).flatten({ background: surface });
}

const files = readdirSync(SRC).filter((f) => f.endsWith(".webp"));
await Promise.all(
  files.map(async (f) => {
    const name = f.replace(".webp", "");
    await (await shot(f, 880, 60)).webp({ quality: 86 }).toFile(path.join(OUT, `${name}.webp`));
    await (await shot(f, 1900, W - 1900 - 70)).webp({ quality: 82 }).toFile(path.join(OUT, `${name}-detail.webp`));
  }),
);
console.log(`${files.length * 2} studio shots in ${OUT}`);
