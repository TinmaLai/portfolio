import { defineConfig } from "vite";

export default defineConfig({
  // Change 'tin-portfolio' to your GitHub repo name for GitHub Pages deploy
  base: process.env.NODE_ENV === "production" ? "/TinPortfolio/" : "/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
  server: {
    port: 3000,
    open: true,
  },
});
