/**
 * joystick.js — Virtual joystick for mobile controls
 * Returns a direction vector { x, y } normalized to [-1, 1]
 */

const zone  = document.getElementById("joystick-zone");
const base  = document.getElementById("joystick-base");
const knob  = document.getElementById("joystick-knob");

const RADIUS = 38; // max knob travel distance in px

let _active  = false;
let _startX  = 0;
let _startY  = 0;
let _dx      = 0;
let _dy      = 0;

// Touch start
zone.addEventListener("touchstart", (e) => {
  e.preventDefault();
  _active = true;
  const rect = base.getBoundingClientRect();
  _startX = rect.left + rect.width  / 2;
  _startY = rect.top  + rect.height / 2;
}, { passive: false });

// Touch move
zone.addEventListener("touchmove", (e) => {
  e.preventDefault();
  if (!_active) return;
  const touch = e.touches[0];
  const rawDx = touch.clientX - _startX;
  const rawDy = touch.clientY - _startY;
  const dist  = Math.sqrt(rawDx * rawDx + rawDy * rawDy);
  const clamped = Math.min(dist, RADIUS);
  const angle = Math.atan2(rawDy, rawDx);

  _dx = Math.cos(angle) * (clamped / RADIUS);
  _dy = Math.sin(angle) * (clamped / RADIUS);

  // Move knob visually
  knob.style.left = `calc(50% + ${Math.cos(angle) * clamped}px)`;
  knob.style.top  = `calc(50% + ${Math.sin(angle) * clamped}px)`;
  knob.style.transform = "translate(-50%, -50%)";
}, { passive: false });

// Touch end
zone.addEventListener("touchend", () => {
  _active = false;
  _dx = 0;
  _dy = 0;
  knob.style.left = "50%";
  knob.style.top  = "50%";
  knob.style.transform = "translate(-50%, -50%)";
});

zone.addEventListener("touchcancel", () => {
  _active = false;
  _dx = 0; _dy = 0;
  knob.style.left = "50%";
  knob.style.top  = "50%";
  knob.style.transform = "translate(-50%, -50%)";
});

/**
 * Get current joystick direction.
 * @returns {{ x: number, y: number }} values in range [-1, 1]
 */
export function getJoystickDir() {
  return { x: _dx, y: _dy };
}

/** Returns true if joystick is currently being touched */
export function isJoystickActive() {
  return _active;
}
