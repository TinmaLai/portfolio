/**
 * game.js — Main game scene
 * Sets up the map, player, interactables, camera, and collision.
 */

import { createPlayer, loadPlayerSprite } from "../entities/player.js";
import { spawnInteractables } from "../entities/interactable.js";
import { loadCarSprite, startCarSpawner } from "../entities/car.js";
import { restoreProgress } from "../ui/dialog.js";

import {
  genPortraitSprite, genBookshelfSprite, genPcSprite,
  genWhiteboardSprite, genMailboxSprite, genPlantSprite,
  genChairSprite, genTableSprite,
} from "../utils/spriteGen.js";

// Map dimensions in pixels
export const MAP_W = 640;
export const MAP_H = 384;

/**
 * Register the "game" scene with Kaplay.
 * @param {object} k - Kaplay instance
 */
export function registerGameScene(k) {
  k.scene("game", () => {

    // ── Load assets ─────────────────────────────────────────────────────
    loadPlayerSprite(k);
    loadObjectSprites(k);
    loadCarSprite(k);

    // ── Background / Floor ───────────────────────────────────────────────
    drawFloor(k);

    // ── Walls (collision) ────────────────────────────────────────────────
    buildWalls(k);

    // ── Furniture decorations (non-interactive) ──────────────────────────
    addDecor(k);

    // ── Player ──────────────────────────────────────────────────────────
    const player = createPlayer(k, MAP_W / 2, MAP_H / 2);

    // ── Interactables (wander randomly around their home spot) ───────────
    spawnInteractables(k, player, { w: MAP_W, h: MAP_H });

    // ── Passing cars: enter randomly from any of the 4 map edges ──────────
    startCarSpawner(k, player, { mapW: MAP_W, mapH: MAP_H });


    // ── Camera: follow player, clamp to map bounds ───────────────────────
    k.onUpdate(() => {
      const hw = k.width()  / 2;
      const hh = k.height() / 2;
      const cx = Math.max(hw, Math.min(player.pos.x, MAP_W - hw));
      const cy = Math.max(hh, Math.min(player.pos.y, MAP_H - hh));
      k.setCamPos(cx, cy);
    });

    // ── Restore previous session progress ───────────────────────────────
    restoreProgress();
  });
}

// ── Asset loading ──────────────────────────────────────────────────────────

function loadObjectSprites(k) {
  // Generated at runtime via Canvas API (see utils/spriteGen.js) so the
  // project works immediately with zero external asset files required.
  // To use your OWN artwork instead: put PNGs in public/assets/sprites/
  // and replace k.loadSprite(name, genXxx()) with
  //   k.loadSprite(name, "/assets/sprites/yourfile.png")
  k.loadSprite("obj_portrait",   genPortraitSprite());
  k.loadSprite("obj_bookshelf",  genBookshelfSprite());
  k.loadSprite("obj_pc",         genPcSprite());
  k.loadSprite("obj_whiteboard", genWhiteboardSprite());
  k.loadSprite("obj_mailbox",    genMailboxSprite());
  k.loadSprite("obj_plant",      genPlantSprite());
  k.loadSprite("obj_chair",      genChairSprite());
  k.loadSprite("obj_table",      genTableSprite());
}


// ── Map building ───────────────────────────────────────────────────────────

const TILE = 32; // tile size in pixels

function drawFloor(k) {
  const cols = Math.ceil(MAP_W / TILE);
  const rows = Math.ceil(MAP_H / TILE);
  const floorColors = ["#1e1b3a", "#1a1835", "#1c1a38"];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      // Checkerboard-style subtle variation
      const color = floorColors[(row + col) % floorColors.length];
      k.add([
        k.rect(TILE, TILE),
        k.pos(col * TILE, row * TILE),
        k.color(k.Color.fromHex(color)),
        k.z(0),
      ]);
    }
  }

  // Floor grid lines (very subtle)
  for (let row = 0; row <= rows; row++) {
    k.add([
      k.rect(MAP_W, 1),
      k.pos(0, row * TILE),
      k.color(k.Color.fromHex("#2a2550")),
      k.opacity(0.4),
      k.z(1),
    ]);
  }
  for (let col = 0; col <= cols; col++) {
    k.add([
      k.rect(1, MAP_H),
      k.pos(col * TILE, 0),
      k.color(k.Color.fromHex("#2a2550")),
      k.opacity(0.4),
      k.z(1),
    ]);
  }
}

function buildWalls(k) {
  const wallColor = k.Color.fromHex("#2e1f6e");
  const wallHighlight = k.Color.fromHex("#3d2a8a");

  // Helper: add a solid wall block
  const wall = (x, y, w, h) => k.add([
    k.rect(w, h),
    k.pos(x, y),
    k.color(wallColor),
    k.area(),
    k.body({ isStatic: true }),
    k.z(2),
    "wall",
  ]);

  // Top wall
  wall(0, 0, MAP_W, TILE);
  // Bottom wall
  wall(0, MAP_H - TILE, MAP_W, TILE);
  // Left wall
  wall(0, TILE, TILE, MAP_H - TILE * 2);
  // Right wall
  wall(MAP_W - TILE, TILE, TILE, MAP_H - TILE * 2);

  // Inner pillar (decorative obstacle)
  wall(MAP_W / 2 - 16, MAP_H / 2 - 48, 32, 32);

  // Top wall accent line
  k.add([
    k.rect(MAP_W, 3),
    k.pos(0, TILE),
    k.color(wallHighlight),
    k.z(3),
  ]);
  // Bottom wall accent
  k.add([
    k.rect(MAP_W, 3),
    k.pos(0, MAP_H - TILE - 3),
    k.color(wallHighlight),
    k.z(3),
  ]);
}

function addDecor(k) {
  // Room name label on the floor
  k.add([
    k.text("TIN'S ROOM", { size: 7, font: "monospace" }),
    k.pos(MAP_W / 2, MAP_H - 52),
    k.anchor("center"),
    k.color(k.Color.fromHex("#3d2a8a")),
    k.opacity(0.6),
    k.z(2),
  ]);

  // Decorative corner accents
  const corners = [
    [TILE + 4, TILE + 4],
    [MAP_W - TILE - 20, TILE + 4],
    [TILE + 4, MAP_H - TILE - 20],
    [MAP_W - TILE - 20, MAP_H - TILE - 20],
  ];
  corners.forEach(([x, y]) => {
    k.add([
      k.rect(16, 16, { radius: 2 }),
      k.pos(x, y),
      k.color(k.Color.fromHex("#4c35a0")),
      k.opacity(0.5),
      k.z(2),
    ]);
  });
}
