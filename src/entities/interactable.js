/**
 * interactable.js — Interactive objects in the world
 * Each object has a trigger zone, a label, and a section key for the dialog.
 */

import { openDialog, isDialogOpen } from "../ui/dialog.js";
import { showHint, hideHint, flashHint } from "../ui/hud.js";
import { spawnParticles } from "../utils/helpers.js";

// Distance (px) within which the player can interact
const INTERACT_RADIUS = 40;

// Wander config: how far an object may roam from its home point, its
// movement speed, and how often it picks a new random direction.
const WANDER_RADIUS = 120;
const WANDER_SPEED  = 78;           // faster roaming so it's a real chase
const WANDER_RETARGET_MIN = 0.8;
const WANDER_RETARGET_MAX = 2.2;

// Objects must always stay at least this far from the map's center point
// (where the player spawns), so they can't just sit next to the player.
const MIN_DIST_FROM_CENTER = 200;


/**
 * All interactable object definitions.
 * pos: world-space center of the object
 * section: key passed to openDialog()
 * sprite: sprite name loaded in game.js
 * label: display name shown in hint
 * icon: emoji shown on the object label
 */
export const INTERACTABLE_DEFS = [
  {
    id: "about",
    section: "about",
    sprite: "obj_portrait",
    label: "Portrait",
    icon: "🖼️",
    pos: { x: 112, y: 112 },
    hint: "View About Me",
  },
  {
    id: "skills",
    section: "skills",
    sprite: "obj_bookshelf",
    label: "Bookshelf",
    icon: "📚",
    pos: { x: 240, y: 96 },
    hint: "View Skills",
  },
  {
    id: "projects",
    section: "projects",
    sprite: "obj_pc",
    label: "Computer",
    icon: "💻",
    pos: { x: 368, y: 112 },
    hint: "View Projects",
  },
  {
    id: "experience",
    section: "experience",
    sprite: "obj_whiteboard",
    label: "Whiteboard",
    icon: "📋",
    pos: { x: 240, y: 224 },
    hint: "View Experience",
  },
  {
    id: "contact",
    section: "contact",
    sprite: "obj_mailbox",
    label: "Mailbox",
    icon: "📬",
    pos: { x: 480, y: 240 },
    hint: "View Contact",
  },
];

/**
 * Spawn all interactable objects into the scene.
 * @param {object} k      - Kaplay instance
 * @param {object} player - Player game object
 * @returns {object[]}    - Array of created game objects
 */
export function spawnInteractables(k, player, mapBounds = { w: 640, h: 384 }) {
  const objects = [];
  const center = k.vec2(mapBounds.w / 2, mapBounds.h / 2);


  INTERACTABLE_DEFS.forEach(def => {
    // ── Main sprite object ────────────────────────────────────────────────
    const obj = k.add([
      k.sprite(def.sprite),
      k.pos(def.pos.x, def.pos.y),
      k.anchor("center"),
      k.area(),
      k.body({ isStatic: true }),
      k.z(5),
      "interactable",
      {
        sectionId: def.section,
        hint: def.hint,
        highlighted: false,
        // ── Wander state ───────────────────────────────────────────────
        homePos: k.vec2(def.pos.x, def.pos.y),
        wanderDir: k.vec2(0, 0),
        wanderTimer: 0,
      },
    ]);

    // Pick a new random wander target/direction, biased back toward home
    // so the object doesn't drift too far or get stuck in a wall.
    function pickWanderDir() {
      const toHome = obj.homePos.sub(obj.pos);
      const distFromHome = toHome.len();

      let angle;
      if (distFromHome > WANDER_RADIUS) {
        // Too far from home — head roughly back toward it
        angle = Math.atan2(toHome.y, toHome.x) + (Math.random() - 0.5) * 1.2;
      } else {
        // Wander freely in a random direction
        angle = Math.random() * Math.PI * 2;
      }
      obj.wanderDir = k.vec2(Math.cos(angle), Math.sin(angle));
      obj.wanderTimer = k.rand
        ? k.rand(WANDER_RETARGET_MIN, WANDER_RETARGET_MAX)
        : WANDER_RETARGET_MIN + Math.random() * (WANDER_RETARGET_MAX - WANDER_RETARGET_MIN);
    }
    pickWanderDir();


    // ── Floating label above the object ───────────────────────────────────
    const label = k.add([
      k.text(`${def.icon} ${def.label}`, {
        size: 6,
        font: "monospace",
        align: "center",
      }),
      k.pos(def.pos.x, def.pos.y - 28),
      k.anchor("center"),
      k.color(k.Color.fromHex("#c4b5fd")),
      k.opacity(0.7),
      k.z(6),
    ]);

    // ── Glow highlight indicator ──────────────────────────────────────────
    const glow = k.add([
      k.rect(26, 26, { radius: 4 }),
      k.pos(def.pos.x, def.pos.y),
      k.anchor("center"),
      k.color(k.Color.fromHex("#8264ff")),
      k.opacity(0),
      k.z(4),
    ]);

    // ── Per-frame: wander movement + detect proximity ──────────────────────
    obj.onUpdate(() => {
      // -- Wander AI: move in current direction, retarget periodically --
      obj.wanderTimer -= k.dt();
      if (obj.wanderTimer <= 0) {
        pickWanderDir();
      }
      obj.pos.x += obj.wanderDir.x * WANDER_SPEED * k.dt();
      obj.pos.y += obj.wanderDir.y * WANDER_SPEED * k.dt();
      // Keep in-bounds of the room (matches wall thickness in game.js)
      obj.pos.x = Math.max(48, Math.min(obj.pos.x, mapBounds.w - 48));
      obj.pos.y = Math.max(48, Math.min(obj.pos.y, mapBounds.h - 48));

      // Enforce minimum distance from the map center (player spawn point):
      // if the object drifted too close, push it back out along the
      // center→object direction so it can never linger near the middle.
      const distFromCenter = obj.pos.dist(center);
      if (distFromCenter < MIN_DIST_FROM_CENTER) {
        let away = obj.pos.sub(center);
        if (away.len() < 0.001) away = k.vec2(1, 0); // avoid div-by-zero at exact center
        const awayUnit = away.scale(1 / away.len());
        obj.pos.x = center.x + awayUnit.x * MIN_DIST_FROM_CENTER;
        obj.pos.y = center.y + awayUnit.y * MIN_DIST_FROM_CENTER;
        // Also re-clamp to room bounds in case pushing out crossed a wall
        obj.pos.x = Math.max(48, Math.min(obj.pos.x, mapBounds.w - 48));
        obj.pos.y = Math.max(48, Math.min(obj.pos.y, mapBounds.h - 48));
      }

      const dist = player.pos.dist(obj.pos);
      const near = dist < INTERACT_RADIUS;

      if (near !== obj.highlighted) {
        obj.highlighted = near;
        // Animate glow
        k.tween(glow.opacity, near ? 0.35 : 0, 0.2, v => glow.opacity = v);
        k.tween(label.opacity, near ? 1 : 0.7, 0.2, v => label.opacity = v);

        if (near) {
          showHint(`<kbd>E</kbd> / <kbd>Space</kbd> — ${def.hint}`);
        } else {
          hideHint();
        }
      }

      // Label & glow follow the wandering object, with a gentle bob
      label.pos.x = obj.pos.x;
      label.pos.y = obj.pos.y - 28 + Math.sin(k.time() * 2.5) * 2;
      glow.pos.x = obj.pos.x;
      glow.pos.y = obj.pos.y;
    });


    objects.push({ obj, def });
  });

  // ── Global interact key handler ───────────────────────────────────────────
  k.onKeyPress(["e", "space"], () => triggerNearest(k, player, objects));

  // ── Mobile interact button ────────────────────────────────────────────────
  const interactBtn = document.getElementById("interact-btn");
  if (interactBtn) {
    interactBtn.addEventListener("touchstart", (ev) => {
      ev.preventDefault();
      triggerNearest(k, player, objects);
    }, { passive: false });
    interactBtn.addEventListener("click", () => {
      triggerNearest(k, player, objects);
    });
  }

  return objects;
}

/** Find the nearest highlighted interactable and open its dialog */
function triggerNearest(k, player, objects) {
  if (isDialogOpen()) return;

  // Find closest object within interact radius
  let closest = null;
  let closestDist = Infinity;

  objects.forEach(({ obj, def }) => {
    const dist = player.pos.dist(obj.pos);
    if (dist < INTERACT_RADIUS && dist < closestDist) {
      closestDist = dist;
      closest = { obj, def };
    }
  });

  if (closest) {
    // Spawn particles at object world position (converted to screen coords)
    const screenPos = k.toScreen(closest.obj.pos);
    spawnParticles(screenPos.x, screenPos.y, 14);
    openDialog(closest.def.section);
  }
}
