// One-off script: replaces the flat, typed "COFFEE PLANET" text baked into
// cup.webp with the real logo mark, recolored white and bowed to read as
// printed on the cup's curved surface. Run with `node scripts/generate-cup-logo.mjs`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const CUP = path.join(process.cwd(), "public/assets/cup.webp");
const LOGO_SVG = path.join(process.cwd(), "public/assets/logo.svg");
const OUT = CUP;

async function buildCleanPatch() {
  // The existing flat text sits roughly at x:270-750, y:470-690. Lift a
  // clean, text-free strip of the same cup texture from just above it and
  // feather its edges so it blends into the surrounding body.
  const W = 480,
    H = 220;
  const patchRGB = await sharp(CUP).extract({ left: 270, top: 270, width: W, height: H }).removeAlpha().toBuffer();

  const maskSvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="35" width="${W - 70}" height="${H - 70}" rx="40" fill="white"/></svg>`,
  );
  const mask = await sharp(maskSvg).resize(W, H).greyscale().blur(30).toBuffer();

  return { patch: await sharp(patchRGB).joinChannel(mask).png().toBuffer(), left: 270, top: 470 };
}

async function buildCurvedLogo() {
  const svg = fs.readFileSync(LOGO_SVG, "utf8");
  const match = svg.match(/<path fill="currentColor"[^>]*d="([^"]+)"/);
  if (!match) throw new Error("Could not read the logo path");
  const whiteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="78 376 1331 778"><path fill="#ffffff" fill-rule="evenodd" d="${match[1]}"/></svg>`;

  const targetW = 360;
  const targetH = Math.round(targetW * (526 / 900));
  const resized = await sharp(Buffer.from(whiteSvg)).resize(targetW, targetH).png().toBuffer();

  const stripW = 6;
  const numStrips = Math.ceil(targetW / stripW);
  const amplitude = 16; // px of bow — a gentle curve, not a dramatic bend
  const margin = 20;
  const canvasW = targetW + margin * 2;
  const canvasH = targetH + amplitude * 2 + 10;

  const composites = [];
  for (let i = 0; i < numStrips; i++) {
    const x = i * stripW;
    const w = Math.min(stripW, targetW - x);
    if (w <= 0) continue;
    const strip = await sharp(resized).extract({ left: x, top: 0, width: w, height: targetH }).png().toBuffer();
    const cx = x + w / 2;
    const t = (cx - targetW / 2) / (targetW / 2);
    const offsetY = amplitude * (t * t);
    composites.push({ input: strip, left: margin + x, top: Math.round(amplitude + offsetY) });
  }

  const curved = await sharp({
    create: { width: canvasW, height: canvasH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite(composites)
    .png()
    .toBuffer();

  return { logo: curved, width: canvasW, height: canvasH };
}

const { patch, left: patchLeft, top: patchTop } = await buildCleanPatch();
const { logo, width: logoW, height: logoH } = await buildCurvedLogo();

// Center the curved logo within the cleaned patch region.
const patchCenterX = patchLeft + 240;
const patchCenterY = patchTop + 110;
const logoLeft = Math.round(patchCenterX - logoW / 2);
const logoTop = Math.round(patchCenterY - logoH / 2);

await sharp(CUP)
  .composite([
    { input: patch, left: patchLeft, top: patchTop },
    { input: logo, left: logoLeft, top: logoTop },
  ])
  .webp({ quality: 92 })
  .toFile(OUT + ".tmp");

fs.renameSync(OUT + ".tmp", OUT);
console.log("wrote", OUT);
