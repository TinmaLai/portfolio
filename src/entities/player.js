/**
 * player.js — Player entity: movement, animation, collision
 * Uses Kaplay's built-in components.
 */

import { getJoystickDir } from "../ui/joystick.js";
import { isDialogOpen }   from "../ui/dialog.js";
import { genPlayerSprite } from "../utils/spriteGen.js";

// Player speed in pixels/sec
const SPEED = 90;

/**
 * Add the player to the Kaplay scene.
 * @param {object} k   - Kaplay instance
 * @param {number} x   - Spawn X (world coords)
 * @param {number} y   - Spawn Y (world coords)
 * @returns {object}   - Kaplay game object
 */
export function createPlayer(k, x, y) {
  const player = k.add([
    k.sprite("player", { anim: "idle_down" }),
    k.pos(x, y),
    k.anchor("center"),
    k.area({ shape: new k.Rect(k.vec2(-6, 4), 12, 8) }), // tight feet hitbox
    k.body({ isStatic: false }),
    k.z(10),
    "player",
    {
      // Track facing direction for animation
      facing: "down",
      isMoving: false,
      // Remember spawn point so we can reset here if hit by a car
      spawnPos: k.vec2(x, y),
      // Brief invulnerability window right after a reset, to avoid
      // instantly re-triggering another reset from the same car
      invulnerable: false,
    },
  ]);

  /** Teleport the player back to their spawn point (e.g. after being hit by a car) */
  player.resetToSpawn = () => {
    player.pos = k.vec2(player.spawnPos.x, player.spawnPos.y);
  };

  // ── Per-frame movement logic ──────────────────────────────────────────
  player.onUpdate(() => {

    if (isDialogOpen()) {
      // Stop movement when dialog is open
      if (player.isMoving) {
        player.isMoving = false;
        player.play(`idle_${player.facing}`);
      }
      return;
    }

    // Gather input from keyboard + virtual joystick
    const joy = getJoystickDir();
    let dx = joy.x;
    let dy = joy.y;

    if (k.isKeyDown("left")  || k.isKeyDown("a")) dx -= 1;
    if (k.isKeyDown("right") || k.isKeyDown("d")) dx += 1;
    if (k.isKeyDown("up")    || k.isKeyDown("w")) dy -= 1;
    if (k.isKeyDown("down")  || k.isKeyDown("s")) dy += 1;

    // Normalize diagonal movement
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len > 0) {
      dx = (dx / len) * SPEED;
      dy = (dy / len) * SPEED;
    }

    const moving = len > 0.05;

    // Update facing direction
    if (Math.abs(dx) > Math.abs(dy)) {
      player.facing = dx > 0 ? "right" : "left";
    } else if (dy !== 0) {
      player.facing = dy > 0 ? "down" : "up";
    }

    // Switch animation
    const targetAnim = moving
      ? `walk_${player.facing}`
      : `idle_${player.facing}`;

    if (player.curAnim() !== targetAnim) {
      player.play(targetAnim);
    }

    player.isMoving = moving;
    player.move(dx, dy);
  });

  return player;
}

/**
 * Load player sprite sheet + define animations.
 * The sprite sheet is a 4x8 grid (4 directions × idle+walk frames).
 * Layout rows: down, left, right, up  (2 idle + 4 walk frames each)
 *
 * If you replace the sprite sheet, update FRAME_W / FRAME_H below.
 */
export function loadPlayerSprite(k) {
  // Generated at runtime via Canvas API (see utils/spriteGen.js) so the
  // project works immediately with zero external asset files.
  // To use your own artwork: put a PNG in public/assets/sprites/player.png
  // and replace the line below with:
  //   k.loadSprite("player", "/assets/sprites/player.png", { ... })
  k.loadSprite("player", genPlayerSprite(), {
    sliceX: 4,
    sliceY: 8,
    anims: {
      // Row 0–1: facing down
      idle_down:  { from: 0,  to: 1,  speed: 3, loop: true },
      walk_down:  { from: 2,  to: 5,  speed: 8, loop: true },
      // Row 2–3: facing left
      idle_left:  { from: 8,  to: 9,  speed: 3, loop: true },
      walk_left:  { from: 10, to: 13, speed: 8, loop: true },
      // Row 4–5: facing right
      idle_right: { from: 16, to: 17, speed: 3, loop: true },
      walk_right: { from: 18, to: 21, speed: 8, loop: true },
      // Row 6–7: facing up
      idle_up:    { from: 24, to: 25, speed: 3, loop: true },
      walk_up:    { from: 26, to: 29, speed: 8, loop: true },
    },
  });
}
