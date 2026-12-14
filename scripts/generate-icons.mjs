// One-off script: builds the favicon / touch-icon / Android icons from the
// real brand assets (the bean mark, on a solid espresso background). Run
// with `node scripts/generate-icons.mjs` whenever the brand mark changes.
import sharp from "sharp";
import path from "node:path";

const ESPRESSO = { r: 0x4a, g: 0x1a, b: 0x03, alpha: 1 };
const BEAN_MARK = path.join(process.cwd(), "public/assets/bean-mark.png");

async function whiteBeanMark(size) {
  // Recolor the brown bean silhouette to solid white, keeping its alpha mask,
  // so it reads clearly against the dark espresso background at tiny sizes.
  const beanAlpha = await sharp(BEAN_MARK).resize(size, size).ensureAlpha().png().toBuffer();

  return sharp({
    create: { width: size, height: size, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
  })
    .composite([{ input: beanAlpha, blend: "dest-in" }])
    .png()
    .toBuffer();
}

async function icon(outputSize, markRatio, outPath) {
  const markSize = Math.round(outputSize * markRatio);
  const mark = await whiteBeanMark(markSize);
  const offset = Math.round((outputSize - markSize) / 2);

  await sharp({
    create: { width: outputSize, height: outputSize, channels: 4, background: ESPRESSO },
  })
    .composite([{ input: mark, left: offset, top: offset }])
    .png()
    .toFile(outPath);

  console.log("wrote", outPath);
}

await icon(32, 0.62, path.join(process.cwd(), "app/icon.png"));
await icon(180, 0.6, path.join(process.cwd(), "app/apple-icon.png"));
await icon(192, 0.6, path.join(process.cwd(), "public/icon-192.png"));
await icon(512, 0.6, path.join(process.cwd(), "public/icon-512.png"));
