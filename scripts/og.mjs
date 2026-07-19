/**
 * Renders public/og.png (1200×630) - a warm, client-friendly share card.
 * Fetches static TTFs (Fraunces + Inter) and embeds the avatar. Run: npm run og
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "..", "public", "og.png");

const FONTS = [
  "https://cdn.jsdelivr.net/fontsource/fonts/fraunces@latest/latin-600-normal.ttf",
  "https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.ttf",
  "https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-500-normal.ttf",
];

async function loadFonts() {
  const dir = join(tmpdir(), "sumair-og-fonts2");
  mkdirSync(dir, { recursive: true });
  try {
    return await Promise.all(
      FONTS.map(async (u) => {
        const file = join(dir, u.split("/").pop());
        if (!existsSync(file)) {
          const r = await fetch(u);
          if (!r.ok) throw new Error(`${r.status} ${u}`);
          writeFileSync(file, Buffer.from(await r.arrayBuffer()));
        }
        return file;
      }),
    );
  } catch (e) {
    console.warn("font fetch failed, using system fonts:", e.message);
    return null;
  }
}

// avatar → PNG data URI (resvg renders PNG, not WebP)
const avatarPng = await sharp(join(root, "..", "public", "avatar.webp"))
  .resize(220, 220)
  .png()
  .toBuffer();
const avatar = `data:image/png;base64,${avatarPng.toString("base64")}`;

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="av"><rect x="96" y="205" width="220" height="220" rx="40"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#FAF7F1"/>
  <rect x="40" y="40" width="1120" height="550" rx="32" fill="#FFFFFF" stroke="#EBE5DA" stroke-width="1.5"/>

  <!-- accent bar -->
  <rect x="40" y="40" width="1120" height="10" rx="5" fill="#0E8C7B"/>

  <image href="${avatar}" x="96" y="205" width="220" height="220" clip-path="url(#av)"/>

  <text x="360" y="250" font-family="Inter" font-weight="500" font-size="28" fill="#0E8C7B">Full-Stack Web Developer</text>
  <text x="358" y="330" font-family="Fraunces" font-weight="600" font-size="66" fill="#292420">Muhammad Sumair</text>
  <text x="360" y="392" font-family="Inter" font-weight="400" font-size="30" fill="#6F6A62">I build web apps that grow your business.</text>

  <circle cx="372" cy="470" r="7" fill="#10B981"/>
  <text x="392" y="479" font-family="Inter" font-weight="500" font-size="24" fill="#6F6A62">Available for projects</text>
  <text x="1104" y="479" text-anchor="end" font-family="Inter" font-weight="500" font-size="24" fill="#292420">sumair<tspan fill="#0E8C7B">.dev</tspan></text>
</svg>`;

const fontFiles = await loadFonts();
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1200 },
  font: fontFiles
    ? { fontFiles, loadSystemFonts: false, defaultFontFamily: "Fraunces" }
    : { loadSystemFonts: true },
});
writeFileSync(out, resvg.render().asPng());
console.log("wrote", out);
