// One-off script: builds the favicon / touch-icon / Android icons from the
// real wordmark logo (logo.svg — the same "coffee planet" mark used in the
// navbar), recolored white on a solid espresso background. Run with
// `node scripts/generate-icons.mjs` whenever the logo changes.
import fs from "node:fs";
import sharp from "sharp";
import path from "node:path";

const ESPRESSO = { r: 0x4a, g: 0x1a, b: 0x03, alpha: 1 };
const LOGO_SVG = path.join(process.cwd(), "public/assets/logo.svg");

async function whiteLogo(width, height) {
  // Recolor the wordmark to solid white so it reads clearly against the
  // dark espresso background at tiny sizes.
  const svg = fs.readFileSync(LOGO_SVG, "utf8").replace('fill="currentColor"', 'fill="#ffffff"');
  return sharp(Buffer.from(svg), { density: 300 }).resize(width, height).png().toBuffer();
}

async function icon(outputSize, markRatio, outPath) {
  // logo.svg's viewBox is 1331x778 (~1.71:1) — fit it to markRatio of the
  // icon's width, keeping that aspect ratio, then center both ways.
  const markW = Math.round(outputSize * markRatio);
  const markH = Math.round(markW * (778 / 1331));
  const mark = await whiteLogo(markW, markH);
  const left = Math.round((outputSize - markW) / 2);
  const top = Math.round((outputSize - markH) / 2);

  await sharp({
    create: { width: outputSize, height: outputSize, channels: 4, background: ESPRESSO },
  })
    .composite([{ input: mark, left, top }])
    .png()
    .toFile(outPath);

  console.log("wrote", outPath);
}

await icon(32, 0.82, path.join(process.cwd(), "app/icon.png"));
await icon(180, 0.78, path.join(process.cwd(), "app/apple-icon.png"));
await icon(192, 0.78, path.join(process.cwd(), "public/icon-192.png"));
await icon(512, 0.78, path.join(process.cwd(), "public/icon-512.png"));
