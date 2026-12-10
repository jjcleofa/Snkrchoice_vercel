// Crops the clean product photo out of each "Back 2 School 2026" flyer.
// Usage: node scripts/crop-flyers.mjs "<flyer folder>"
// Flyers are 1414x2000; the photo band sits at roughly y 800-1660.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) { console.error('Pass the flyer folder'); process.exit(1); }
const map = {
  1: 'asics-gel-kayano-14-black-silver', 2: 'asics-gel-kayano-14-white-blue', 3: 'asics-gel-kayano-14-grey-silver',
  4: 'asics-gel-nyc-steel-blue', 5: 'asics-gel-1130-white-teal', 6: 'nike-air-force-1-07-white',
  7: 'asics-gel-kayano-14-white-silver', 8: 'asics-gel-1130-black', 9: 'new-balance-1000-blue',
  10: 'new-balance-1000-black-grey', 11: 'asics-gel-nyc-grey-silver', 12: 'platform-canvas-low-black',
  13: 'asics-gel-1130-white-silver', 14: 'new-balance-9060-pink', 15: 'adidas-campus-00s-grey', 16: 'new-balance-9060-grey',
};
const out = 'public/products';
mkdirSync(out, { recursive: true });
for (const [n, slug] of Object.entries(map)) {
  const file = path.join(src, `${n}.png`);
  // Product shot, 3:2
  await sharp(file).extract({ left: 107, top: 830, width: 1200, height: 800 }).webp({ quality: 82 }).toFile(`${out}/${slug}.webp`);
}
// Wide hero / banner crops (whole photo band)
mkdirSync('public/campaign', { recursive: true });
for (const [n, name] of [[9, 'hero-new-balance-1000'], [3, 'banner-gel-kayano-14'], [15, 'banner-adidas-campus']]) {
  await sharp(path.join(src, `${n}.png`)).extract({ left: 0, top: 805, width: 1414, height: 850 }).webp({ quality: 84 }).toFile(`public/campaign/${name}.webp`);
}
console.log('done');
