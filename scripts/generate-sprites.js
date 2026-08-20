/**
 * generate-sprites.js — Generates placeholder PNG sprites using Canvas API.
 * Usage: node scripts/generate-sprites.js
 * Requires: npm install canvas (dev only)
 */
import { createCanvas } from "canvas";
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "../public/assets/sprites");
mkdirSync(OUT_DIR, { recursive: true });

function save(name, canvas) {
  writeFileSync(join(OUT_DIR, name), canvas.toBuffer("image/png"));
  console.log(`  ✓  ${name}`);
}
function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
}
function makeObj(name, fn) {
  const c = createCanvas(32, 32);
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  fn(ctx); save(name, c);
}
