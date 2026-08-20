/**
 * car.js — Passing cars that drive across the map carrying a passenger
 * avatar. Cars can enter from any of the 4 edges (left/right/top/bottom)
 * and drive straight across in that axis. If a car collides with the
 * player, the player is reset back to their spawn point.
 */

import { genCarSprite } from "../utils/spriteGen.js";
import { spawnParticles } from "../utils/helpers.js";

// How often (seconds, min/max range) a new car may spawn — fairly frequent
const SPAWN_MIN = 1.6;
const SPAWN_MAX = 3.5;

// Car speed (px/sec) — fast enough to be a real threat
const CAR_SPEED_MIN = 220;
const CAR_SPEED_MAX = 300;

// Margin outside the map where cars spawn/despawn
const OFF_MARGIN = 40;

/** Load the car sprite (called once during scene asset loading). */
export function loadCarSprite(k) {
  k.loadSprite("car", genCarSprite());
}

/**
 * Start the car-spawning loop. Cars randomly enter from any of the 4
 * edges of the map and drive straight through to the opposite side.
 * @param {object} k        - Kaplay instance
 * @param {object} player   - Player game object (to reset on collision)
 * @param {object} opts     - { mapW, mapH }
 */
export function startCarSpawner(k, player, opts) {
  const { mapW, mapH } = opts;

  function spawnCar() {
    // Pick a random edge: 0 = from left, 1 = from right, 2 = from top, 3 = from bottom
    const edge = Math.floor(Math.random() * 4);
    const speed = rand(CAR_SPEED_MIN, CAR_SPEED_MAX);

    let startX, startY, vx, vy, angle;

    if (edge === 0) { // left → right
      startX = -OFF_MARGIN;
      startY = rand(40, mapH - 40);
      vx = speed; vy = 0; angle = 0;
    } else if (edge === 1) { // right → left
      startX = mapW + OFF_MARGIN;
      startY = rand(40, mapH - 40);
      vx = -speed; vy = 0; angle = 180;
    } else if (edge === 2) { // top → bottom
      startX = rand(40, mapW - 40);
      startY = -OFF_MARGIN;
      vx = 0; vy = speed; angle = 90;
    } else { // bottom → top
      startX = rand(40, mapW - 40);
      startY = mapH + OFF_MARGIN;
      vx = 0; vy = -speed; angle = -90;
    }

    const car = k.add([
      k.sprite("car"),
      k.pos(startX, startY),
      k.anchor("center"),
      k.area(),
      k.rotate(angle), // orient sprite to travel direction
      k.z(9),
      "car",
      { vx, vy },
    ]);

    car.onUpdate(() => {
      car.pos.x += car.vx * k.dt();
      car.pos.y += car.vy * k.dt();
      if (
        car.pos.x < -OFF_MARGIN * 2 || car.pos.x > mapW + OFF_MARGIN * 2 ||
        car.pos.y < -OFF_MARGIN * 2 || car.pos.y > mapH + OFF_MARGIN * 2
      ) {
        car.destroy();
      }
    });

    // Collision with player → knock player back to spawn point
    car.onCollide("player", () => {
      if (typeof player.resetToSpawn === "function") {
        const screenPos = k.toScreen(player.pos);
        spawnParticles(screenPos.x, screenPos.y, 16);
        player.resetToSpawn();
      }
    });

    // Schedule the next car
    k.wait(rand(SPAWN_MIN, SPAWN_MAX), spawnCar);
  }

  // Kick off the first spawn after a short initial delay
  k.wait(rand(1, 2), spawnCar);
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

