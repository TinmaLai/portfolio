/**
 * hud.js — HUD elements: hint tooltip, sound toggle, help popup
 */

import { isDialogOpen } from "./dialog.js";

const hintEl    = document.getElementById("hud-hint");
const soundBtn  = document.getElementById("sound-btn");
const helpBtn   = document.getElementById("help-btn");
const helpPopup = document.getElementById("help-popup");

let _soundOn  = true;
let _hintTimer = null;

// ── Hint tooltip ──────────────────────────────────────────────────────────

/** Show the "Press E to interact" hint */
export function showHint(text = "Press <kbd>E</kbd> to interact") {
  hintEl.innerHTML = text;
  hintEl.classList.add("visible");
}

/** Hide the hint */
export function hideHint() {
  hintEl.classList.remove("visible");
}

/** Show hint for a limited duration (ms) */
export function flashHint(text, duration = 2200) {
  showHint(text);
  clearTimeout(_hintTimer);
  _hintTimer = setTimeout(hideHint, duration);
}

// ── Sound toggle ──────────────────────────────────────────────────────────

export function isSoundOn() { return _soundOn; }

soundBtn.addEventListener("click", () => {
  _soundOn = !_soundOn;
  soundBtn.textContent = _soundOn ? "🔊" : "🔇";
  soundBtn.title = _soundOn ? "Mute [M]" : "Unmute [M]";
});

// Keyboard shortcut M
document.addEventListener("keydown", (e) => {
  if (isDialogOpen()) return;
  if (e.key === "m" || e.key === "M") soundBtn.click();
  if (e.key === "h" || e.key === "H") toggleHelp();
});

// ── Help popup ────────────────────────────────────────────────────────────

function toggleHelp() {
  helpPopup.classList.toggle("visible");
}

helpBtn.addEventListener("click", toggleHelp);

// Close help popup when clicking outside
document.addEventListener("click", (e) => {
  if (!helpPopup.contains(e.target) && e.target !== helpBtn) {
    helpPopup.classList.remove("visible");
  }
});
