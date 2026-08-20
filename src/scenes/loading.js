/**
 * loading.js — Loading screen scene
 * Draws a custom progress bar while Kaplay loads all assets.
 *
 * Note: Kaplay doesn't have a `loadingScreen()` function. Instead, we hook
 * into `onLoading(progress)`, which fires every frame while assets are
 * being loaded (progress is a number from 0 to 1).
 */

export function registerLoadingScene(k) {
  k.onLoading((progress) => {
    const cx = k.width()  / 2;
    const cy = k.height() / 2;

    // Background
    k.drawRect({
      width:  k.width(),
      height: k.height(),
      color:  k.Color.fromHex("#0a0a0f"),
    });

    // Title
    k.drawText({
      text:   "TIN'S PORTFOLIO",
      size:   18,
      font:   "monospace",
      pos:    k.vec2(cx, cy - 50),
      anchor: "center",
      color:  k.Color.fromHex("#c4b5fd"),
    });

    k.drawText({
      text:   "Loading...",
      size:   8,
      font:   "monospace",
      pos:    k.vec2(cx, cy - 20),
      anchor: "center",
      color:  k.Color.fromHex("#6b7280"),
    });

    // Progress bar background
    const barW = 240;
    const barH = 10;
    k.drawRect({
      width:  barW,
      height: barH,
      pos:    k.vec2(cx - barW / 2, cy),
      radius: 5,
      color:  k.Color.fromHex("#1e1b3a"),
    });

    // Progress bar fill (progress is 0–1)
    k.drawRect({
      width:  Math.max(1, barW * progress),
      height: barH,
      pos:    k.vec2(cx - barW / 2, cy),
      radius: 5,
      color:  k.Color.fromHex("#8264ff"),
    });

    // Percentage
    k.drawText({
      text:   `${Math.floor(progress * 100)}%`,
      size:   7,
      font:   "monospace",
      pos:    k.vec2(cx, cy + 22),
      anchor: "center",
      color:  k.Color.fromHex("#8264ff"),
    });
  });
}

