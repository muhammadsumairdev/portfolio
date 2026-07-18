/**
 * Renders public/og.png (1200×630) from an inline SVG via @resvg/resvg-js.
 * Fetches static TTFs from the fontsource CDN; falls back to system fonts
 * if offline. Run: npm run og
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "og.png");

const FONTS = [
  "https://cdn.jsdelivr.net/fontsource/fonts/space-grotesk@latest/latin-700-normal.ttf",
  "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/master/fonts/ttf/JetBrainsMono-Regular.ttf",
];

async function loadFonts() {
  const dir = join(tmpdir(), "sumair-og-fonts");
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

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0F1216"/>
  <rect x="40" y="40" width="1120" height="550" rx="18" fill="#161A21" stroke="#232936" stroke-width="1.5"/>
  <!-- terminal window dots -->
  <circle cx="86" cy="92" r="7" fill="#2A3140"/>
  <circle cx="112" cy="92" r="7" fill="#2A3140"/>
  <circle cx="138" cy="92" r="7" fill="#2A3140"/>
  <line x1="41" y1="128" x2="1159" y2="128" stroke="#232936" stroke-width="1.5"/>

  <text x="92" y="205" font-family="JetBrains Mono" font-size="26" fill="#8B9099">
    <tspan fill="#82AAFF">muhammadsumairdev</tspan><tspan fill="#FFB454">@</tspan><tspan>dev</tspan><tspan>:</tspan><tspan fill="#FFB454">~</tspan><tspan>$ whoami</tspan>
  </text>

  <text x="92" y="312" font-family="Space Grotesk" font-weight="700" font-size="76" letter-spacing="-2" fill="#E8E6E0">Muhammad <tspan fill="none" stroke="#82AAFF" stroke-width="1.4">Sumair</tspan></text>

  <text x="92" y="384" font-family="JetBrains Mono" font-size="28" fill="#8B9099">Senior Full-Stack Developer<tspan fill="#82AAFF">▊</tspan></text>
  <text x="92" y="428" font-family="JetBrains Mono" font-size="26" fill="#8B9099"><tspan fill="#82AAFF">Next.js</tspan> · <tspan fill="#82AAFF">React</tspan> · <tspan fill="#FFB454">Node.js</tspan> · <tspan fill="#FFB454">NestJS</tspan> · <tspan fill="#82AAFF">Laravel</tspan></text>

  <circle cx="104" cy="518" r="7" fill="#34D399"/>
  <text x="126" y="527" font-family="JetBrains Mono" font-size="24" fill="#8B9099">Available for projects</text>
  <text x="1108" y="527" text-anchor="end" font-family="JetBrains Mono" font-size="24" fill="#E8E6E0">sumair<tspan fill="#FFB454">.dev</tspan></text>
</svg>`;

const fontFiles = await loadFonts();
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1200 },
  font: fontFiles
    ? { fontFiles, loadSystemFonts: false, defaultFontFamily: "Space Grotesk" }
    : { loadSystemFonts: true },
});
writeFileSync(out, resvg.render().asPng());
console.log("wrote", out);
