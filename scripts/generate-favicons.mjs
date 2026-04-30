import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const projectRoot = path.resolve(process.cwd());
const src = path.join(projectRoot, "public", "Images", "favicon.webp");
const publicDir = path.join(projectRoot, "public");
const appDir = path.join(projectRoot, "src", "app");

const brandBlue = "#4F9ED6";

async function ensureDirs() {
  await fs.mkdir(publicDir, { recursive: true });
  await fs.mkdir(appDir, { recursive: true });
}

async function writePngFromSource(outPath, size) {
  // Create a square favicon with a brand-blue background and the provided mark centered.
  const buf = await sharp(src)
    .resize(size, size, {
      fit: "contain",
      background: brandBlue,
    })
    .png()
    .toBuffer();

  await fs.writeFile(outPath, buf);
}

function spinnerSvg(size, rotationDeg) {
  const stroke = 3.5;
  const r = (size / 2) - stroke - 1;
  const cx = size / 2;
  const cy = size / 2;
  const dashArray = 2 * Math.PI * r;
  const dash = dashArray * 0.28;
  const gap = dashArray - dash;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="6" fill="white" />
  <g transform="rotate(${rotationDeg} ${cx} ${cy})">
    <circle
      cx="${cx}" cy="${cy}" r="${r}"
      fill="none"
      stroke="${brandBlue}"
      stroke-width="${stroke}"
      stroke-linecap="round"
      stroke-dasharray="${dash} ${gap}"
    />
  </g>
</svg>`;
}

async function writeLoadingFrames() {
  const size = 32;
  const frames = 8;
  for (let i = 0; i < frames; i++) {
    const svg = spinnerSvg(size, (360 / frames) * i);
    const out = path.join(publicDir, `favicon-loading-${i}.png`);
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    await fs.writeFile(out, png);
  }
}

async function run() {
  await ensureDirs();

  const png16 = path.join(publicDir, "favicon-16.png");
  const png32 = path.join(publicDir, "favicon-32.png");
  const png48 = path.join(publicDir, "favicon-48.png");
  const apple180 = path.join(publicDir, "apple-touch-icon.png");

  await writePngFromSource(png16, 16);
  await writePngFromSource(png32, 32);
  await writePngFromSource(png48, 48);
  await writePngFromSource(apple180, 180);

  const icoBuf = await pngToIco([png16, png32, png48]);
  const publicIcoPath = path.join(publicDir, "favicon.ico");
  const appIcoPath = path.join(appDir, "favicon.ico");

  await fs.writeFile(publicIcoPath, icoBuf);
  await fs.writeFile(appIcoPath, icoBuf);

  await writeLoadingFrames();

  console.log("Favicons generated:", {
    publicIcoPath,
    appIcoPath,
    apple180,
  });
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});



