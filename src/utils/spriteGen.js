/**
 * spriteGen.js — Runtime pixel-art sprite generator
 *
 * Generates placeholder sprites using the browser Canvas API and returns
 * data URLs that Kaplay can load directly with k.loadSprite(name, dataUrl).
 * This means the project works immediately after `npm install && npm run dev`
 * with ZERO external asset files required.
 *
 * To use your OWN artwork instead:
 *   1. Drop PNG files into public/assets/sprites/
 *   2. In player.js / game.js, replace the k.loadSprite(...) calls that use
 *      these generator functions with k.loadSprite(name, "/assets/sprites/yourfile.png")
 */

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

/**
 * Generate the player sprite sheet: 4 columns × 8 rows (32px frames).
 * Rows: [down idle, down walk, left idle, left walk, right idle, right walk, up idle, up walk]
 * Actually laid out as 4 direction blocks of 2 rows each (idle row + walk row merged into 4 cols).
 */
export function genPlayerSprite() {
  const FW = 32, FH = 32, COLS = 4, ROWS = 8;
  const { c, ctx } = makeCanvas(FW * COLS, FH * ROWS);

  const palettes = {
    down:  ["#a78bfa", "#7c3aed", "#c4b5fd"],
    left:  ["#93c5fd", "#1d4ed8", "#bfdbfe"],
    right: ["#6ee7b7", "#047857", "#a7f3d0"],
    up:    ["#fca5a5", "#991b1b", "#fecaca"],
  };
  const dirs = ["down", "left", "right", "up"];

  dirs.forEach((dir, di) => {
    const pal = palettes[dir];
    const baseRow = di * 2;

    for (let col = 0; col < COLS; col++) {
      const x = col * FW;
      const y = baseRow * FH;
      const isIdle = col < 2;
      const bobY = isIdle ? (col % 2 === 0 ? 0 : 1) : [0, -2, 0, 2][col % 4];

      rect(ctx, x + 8,  y + 12 + bobY, 16, 16, pal[0]); // body
      rect(ctx, x + 9,  y + 4  + bobY, 14, 10, pal[2]); // head
      ctx.fillStyle = "#1a1835";
      ctx.fillRect(x + 11, y + 6 + bobY, 3, 3); // eye L
      ctx.fillRect(x + 18, y + 6 + bobY, 3, 3); // eye R
      const legOff = isIdle ? 0 : (col % 2 === 0 ? -2 : 2);
      rect(ctx, x + 10, y + 26 + bobY,          5, 6, pal[1]); // leg L
      rect(ctx, x + 17, y + 26 + bobY - legOff, 5, 6, pal[1]); // leg R
      rect(ctx, x + 9,  y + 30 + bobY,          7, 3, "#2a1f50"); // shoe L
      rect(ctx, x + 16, y + 30 + bobY - legOff, 7, 3, "#2a1f50"); // shoe R
    }
  });

  return c.toDataURL("image/png");
}

/** Generic 32×32 object sprite generator helper */
function genObjSprite(drawFn) {
  const { c, ctx } = makeCanvas(32, 32);
  drawFn(ctx);
  return c.toDataURL("image/png");
}

export function genPortraitSprite() {
  return genObjSprite(ctx => {
    rect(ctx,  4,  2, 24, 28, "#2e1f6e");
    rect(ctx,  6,  4, 20, 20, "#6d28d9");
    rect(ctx, 10,  7, 12, 10, "#fca5a5");
    ctx.fillStyle = "#1a1835";
    ctx.fillRect(12, 9, 3, 3); ctx.fillRect(17, 9, 3, 3);
    rect(ctx, 11, 15,  8,  2, "#f87171");
    rect(ctx,  4,  2, 24,  2, "#8264ff");
    rect(ctx,  4,  2,  2, 28, "#8264ff");
    rect(ctx, 26,  2,  2, 28, "#8264ff");
    rect(ctx,  4, 28, 24,  2, "#8264ff");
  });
}

export function genBookshelfSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 3, 2, 26, 28, "#3b2070");
    rect(ctx, 3, 2, 26, 2, "#6d28d9");
    rect(ctx, 3, 14, 26, 2, "#6d28d9");
    rect(ctx, 3, 26, 26, 2, "#6d28d9");
    [[4,4,4,10,"#ef4444"],[9,5,3,9,"#3b82f6"],[13,4,5,10,"#22c55e"],
     [19,5,3,9,"#f59e0b"],[23,4,4,10,"#a855f7"],[4,16,5,9,"#06b6d4"],
     [10,17,4,8,"#f97316"],[15,16,3,9,"#ec4899"],[19,17,5,8,"#8b5cf6"],
     [25,16,3,9,"#10b981"]].forEach(([x,y,w,h,col])=>rect(ctx,x,y,w,h,col));
  });
}

export function genPcSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 4, 6, 24, 18, "#1e1b3a");
    rect(ctx, 5, 7, 22, 16, "#0f172a");
    [[7,9,10,"#8264ff"],[7,11,14,"#a78bfa"],[7,13,8,"#8264ff"],
     [7,15,12,"#a78bfa"],[7,17,6,"#22c55e"],[7,19,10,"#8264ff"]
    ].forEach(([x,y,w,col])=>rect(ctx,x,y,w,1,col));
    rect(ctx, 13, 24, 6, 4, "#2e1f6e");
    rect(ctx,  9, 27, 14, 2, "#3b2070");
    rect(ctx,  4, 29, 24, 2, "#2e1f6e");
  });
}

export function genWhiteboardSprite() {
  return genObjSprite(ctx => {
    rect(ctx,  2,  2, 28, 22, "#e9d5ff");
    rect(ctx,  2,  2, 28,  2, "#6d28d9");
    rect(ctx,  2, 22, 28,  2, "#6d28d9");
    rect(ctx,  2,  2,  2, 22, "#6d28d9");
    rect(ctx, 28,  2,  2, 22, "#6d28d9");
    ctx.fillStyle = "#6d28d9"; ctx.font = "5px monospace";
    ctx.fillText("2021-23",  5, 11);
    ctx.fillText("2023-now", 5, 18);
    rect(ctx,  7, 24,  3, 7, "#4c35a0");
    rect(ctx, 22, 24,  3, 7, "#4c35a0");
  });
}

export function genMailboxSprite() {
  return genObjSprite(ctx => {
    rect(ctx,  6, 10, 20, 14, "#2e1f6e");
    rect(ctx,  6, 10, 20,  2, "#8264ff");
    ctx.fillStyle = "#6d28d9";
    ctx.beginPath(); ctx.moveTo(6,10); ctx.lineTo(16,18); ctx.lineTo(26,10); ctx.fill();
    rect(ctx, 18,  6,  2,  6, "#ef4444");
    rect(ctx, 20,  6,  5,  4, "#ef4444");
    rect(ctx, 14, 24,  4,  7, "#4c35a0");
    rect(ctx,  8, 29, 16,  2, "#3b2070");
  });
}

export function genPlantSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 10, 24, 12, 6, "#7c3aed");
    rect(ctx, 12, 20,  8, 5, "#4c1d95");
    rect(ctx, 13,  6,  6,16, "#166534");
    rect(ctx,  5,  4, 10, 8, "#16a34a");
    rect(ctx, 17,  4, 10, 8, "#16a34a");
    rect(ctx, 11,  2, 10, 8, "#22c55e");
  });
}

export function genChairSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 6, 14, 20, 3, "#4c35a0");
    rect(ctx, 6,  4, 20,10, "#3b2070");
    rect(ctx, 6,  6,  2,10, "#6d28d9");
    rect(ctx,24,  6,  2,10, "#6d28d9");
    rect(ctx, 7, 17,  3,12, "#4c35a0");
    rect(ctx,22, 17,  3,12, "#4c35a0");
  });
}

export function genTableSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 2, 12, 28, 4, "#6d28d9");
    rect(ctx, 2, 12, 28, 2, "#8264ff");
    rect(ctx, 4, 16,  4,14, "#4c35a0");
    rect(ctx,24, 16,  4,14, "#4c35a0");
  });
}

export function genDoorSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 4, 2, 24, 28, "#4c1d95");
    rect(ctx, 6, 4, 20, 24, "#7c3aed");
    rect(ctx, 8, 6, 16, 10, "#a78bfa");
    rect(ctx, 8,18, 16, 8, "#a78bfa");
    rect(ctx,22,16,  3, 3, "#fbbf24"); // handle
  });
}

export function genFloorTileSprite() {
  return genObjSprite(ctx => {
    rect(ctx, 0, 0, 32, 32, "#1e1b3a");
    ctx.fillStyle = "#252244";
    ctx.fillRect(0, 0, 16, 16); ctx.fillRect(16, 16, 16, 16);
  });
}

/**
 * Generate a simple top-down car sprite (40×28) with a passenger
 * avatar bubble riding on the roof. Faces right by default; car.js
 * flips it horizontally (scale.x = -1) when driving right-to-left.
 */
export function genCarSprite() {
  const { c, ctx } = makeCanvas(40, 28);

  // Body
  rect(ctx, 2, 12, 36, 12, "#f59e0b");
  rect(ctx, 8, 14, 24, 8, "#fde68a");

  // Cabin / roof
  rect(ctx, 10, 7, 20, 8, "#fbbf24");
  rect(ctx, 12, 9, 6, 5, "#0f172a"); // window L
  rect(ctx, 22, 9, 6, 5, "#0f172a"); // window R

  // Wheels
  rect(ctx, 4,  22, 8, 5, "#1a1835");
  rect(ctx, 28, 22, 8, 5, "#1a1835");

  // Head/tail light accents
  rect(ctx, 36, 15, 2, 4, "#fde68a");
  rect(ctx,  2, 15, 2, 4, "#ef4444");

  // Passenger avatar bubble riding on the roof
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(20, 6, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fca5a5";
  ctx.beginPath(); ctx.arc(20, 6, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1a1835";
  ctx.fillRect(18, 5, 1.2, 1.2);
  ctx.fillRect(22, 5, 1.2, 1.2);

  return c.toDataURL("image/png");
}
