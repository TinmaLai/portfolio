/**
 * menu.js — Main menu scene
 */

import { MAP_W } from "./game.js";

export function registerMenuScene(k) {
  k.scene("menu", () => {
    const cx = k.width()  / 2;
    const cy = k.height() / 2;

    // Background
    k.add([k.rect(k.width(), k.height()), k.pos(0, 0), k.color(k.Color.fromHex("#0a0a0f")), k.z(0)]);

    // Starfield
    for (let i = 0; i < 80; i++) {
      const star = k.add([
        k.rect(k.rand(1, 2.5), k.rand(1, 2.5)),
        k.pos(k.rand(0, k.width()), k.rand(0, k.height())),
        k.color(k.Color.fromHex("#ffffff")),
        k.opacity(k.rand(0.1, 0.5)),
        k.z(1),
      ]);
      // Twinkle
      const speed = k.rand(0.5, 1.5);
      const offset = k.rand(0, Math.PI * 2);
      star.onUpdate(() => {
        star.opacity = 0.1 + 0.3 * Math.abs(Math.sin(k.time() * speed + offset));
      });
    }

    // Title
    k.add([
      k.text("TIN'S PORTFOLIO", { size: 20, font: "monospace" }),
      k.pos(cx, cy - 90),
      k.anchor("center"),
      k.color(k.Color.fromHex("#c4b5fd")),
      k.z(5),
    ]);

    // Subtitle
    k.add([
      k.text("Interactive 2D World", { size: 8, font: "monospace" }),
      k.pos(cx, cy - 62),
      k.anchor("center"),
      k.color(k.Color.fromHex("#8264ff")),
      k.z(5),
    ]);

    // Divider
    k.add([k.rect(200, 1), k.pos(cx, cy - 44), k.anchor("center"), k.color(k.Color.fromHex("#4c35a0")), k.z(5)]);

    // Start button
    const startBtn = makeButton(k, cx, cy, "▶  START GAME", "#8264ff", "#c4b5fd");
    startBtn.onClick(() => k.go("game"));
    k.onKeyPress("enter", () => k.go("game"));
    k.onKeyPress("space", () => k.go("game"));

    // About button
    const aboutBtn = makeButton(k, cx, cy + 40, "ℹ  ABOUT THIS PROJECT", "#4c35a0", "#a78bfa");
    aboutBtn.onClick(() => showAboutOverlay(k, cx, cy));

    // Controls hint
    k.add([
      k.text("WASD / Arrow Keys to move   E to interact", { size: 6, font: "monospace" }),
      k.pos(cx, cy + 100),
      k.anchor("center"),
      k.color(k.Color.fromHex("#4c35a0")),
      k.z(5),
    ]);

    // Animated pixel character preview
    animatePreviewChar(k, cx, cy - 10);
  });
}

function makeButton(k, x, y, label, bgHex, fgHex) {
  const btn = k.add([
    k.rect(220, 32, { radius: 6 }),
    k.pos(x, y),
    k.anchor("center"),
    k.color(k.Color.fromHex(bgHex)),
    k.opacity(0.85),
    k.area(),
    k.z(5),
    "menuBtn",
  ]);
  k.add([
    k.text(label, { size: 7, font: "monospace" }),
    k.pos(x, y),
    k.anchor("center"),
    k.color(k.Color.fromHex(fgHex)),
    k.z(6),
  ]);
  btn.onHover(() => { btn.opacity = 1; });
  btn.onHoverEnd(() => { btn.opacity = 0.85; });
  return btn;
}

function animatePreviewChar(k, cx, cy) {
  // Simple bouncing pixel square to represent character
  const char = k.add([
    k.rect(16, 20, { radius: 2 }),
    k.pos(cx - 130, cy - 20),
    k.color(k.Color.fromHex("#a78bfa")),
    k.z(5),
    { t: 0 },
  ]);
  char.onUpdate(() => {
    char.t += k.dt();
    char.pos.y = (cy - 20) + Math.sin(char.t * 3) * 5;
  });
  // Eyes
  k.add([k.rect(3,3), k.pos(cx - 126, cy - 22), k.color(k.Color.fromHex("#1a1835")), k.z(6)]);
  k.add([k.rect(3,3), k.pos(cx - 120, cy - 22), k.color(k.Color.fromHex("#1a1835")), k.z(6)]);
}

function showAboutOverlay(k, cx, cy) {
  const overlay = k.add([
    k.rect(k.width(), k.height()),
    k.pos(0, 0),
    k.color(k.Color.fromHex("#000000")),
    k.opacity(0.85),
    k.z(20),
    k.area(),
  ]);
  const box = k.add([
    k.rect(360, 220, { radius: 10 }),
    k.pos(cx, cy),
    k.anchor("center"),
    k.color(k.Color.fromHex("#13102a")),
    k.outline(2, k.Color.fromHex("#8264ff")),
    k.z(21),
  ]);
  k.add([
    k.text("ABOUT THIS PORTFOLIO", { size: 8, font: "monospace" }),
    k.pos(cx, cy - 80),
    k.anchor("center"),
    k.color(k.Color.fromHex("#c4b5fd")),
    k.z(22),
  ]);
  const lines = [
    "Built with Kaplay + Vite (Vanilla JS)",
    "2D top-down pixel-art interactive world",
    "Walk around and press E near objects",
    "to explore portfolio sections.",
    "",
    "github.com/nguyentin/tin-portfolio",
  ];
  lines.forEach((line, i) => {
    k.add([
      k.text(line, { size: 6, font: "monospace" }),
      k.pos(cx, cy - 52 + i * 16),
      k.anchor("center"),
      k.color(k.Color.fromHex("#9ca3af")),
      k.z(22),
    ]);
  });
  const closeBtn = k.add([
    k.rect(100, 26, { radius: 5 }),
    k.pos(cx, cy + 90),
    k.anchor("center"),
    k.color(k.Color.fromHex("#4c35a0")),
    k.area(),
    k.z(22),
  ]);
  k.add([
    k.text("CLOSE", { size: 7, font: "monospace" }),
    k.pos(cx, cy + 90),
    k.anchor("center"),
    k.color(k.Color.fromHex("#c4b5fd")),
    k.z(23),
  ]);
  closeBtn.onClick(() => {
    k.destroy(overlay); k.destroy(box);
    k.get("aboutOverlayChild").forEach(o => k.destroy(o));
  });
  overlay.onClick(() => {
    k.destroy(overlay); k.destroy(box);
    k.get("aboutOverlayChild").forEach(o => k.destroy(o));
  });
}
