/**
 * helpers.js — Utility functions used across the project
 */

/**
 * Spawn floating particle effects at a given screen position.
 * @param {number} x - Screen X
 * @param {number} y - Screen Y
 * @param {number} count - Number of particles
 */
export function spawnParticles(x, y, count = 8) {
  const colors = ["#8264ff", "#a78bfa", "#c4b5fd", "#6d28d9", "#fff"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "particle";
    const size = rand(4, 10);
    const angle = Math.random() * Math.PI * 2;
    const dist  = rand(30, 90);
    el.style.cssText = `
      left: ${x}px; top: ${y}px;
      width: ${size}px; height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      --dx: ${Math.cos(angle) * dist}px;
      --dy: ${Math.sin(angle) * dist}px;
      animation-duration: ${rand(0.5, 1.0).toFixed(2)}s;
      animation-delay: ${rand(0, 0.15).toFixed(2)}s;
    `;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

/** Random float between min and max */
export function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/** Clamp a value between min and max */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/** Normalize a 2D vector */
export function normalize(x, y) {
  const len = Math.sqrt(x * x + y * y);
  if (len === 0) return { x: 0, y: 0 };
  return { x: x / len, y: y / len };
}

/** Linear interpolation */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Check if two axis-aligned rectangles overlap */
export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}
