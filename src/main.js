/**
 * main.js — Entry point
 * Initializes Kaplay, registers all scenes, and starts the game.
 */

import kaplay from "kaplay";
import { registerLoadingScene } from "./scenes/loading.js";
import { registerMenuScene }    from "./scenes/menu.js";
import { registerGameScene }    from "./scenes/game.js";
// Import HUD module to activate keyboard shortcuts (sound, help)
import "./ui/hud.js";

// ── Initialize Kaplay ──────────────────────────────────────────────────────
const k = kaplay({
  // Canvas is injected into #app div
  root: document.getElementById("app"),

  // Responsive: fill the viewport while keeping pixel-perfect rendering
  width:          640,
  height:         384,
  letterbox:      true,
  stretch:        true,

  // Pixel art rendering
  pixelDensity:   1,
  crisp:          true,

  // Background color (shown outside letterbox)
  background:     [10, 10, 15],

  // Don't show default Kaplay loading screen (we draw our own custom one)
  loadingScreen:  false,

  // Enable global Kaplay API (k.* everywhere inside scenes)
  global:         false,
});

// ── Register scenes ────────────────────────────────────────────────────────
registerLoadingScene(k);
registerMenuScene(k);
registerGameScene(k);

// ── Start ──────────────────────────────────────────────────────────────────
k.go("menu");
