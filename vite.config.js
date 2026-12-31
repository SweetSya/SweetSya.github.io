import { fileURLToPath, URL } from "node:url";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

function copy404Plugin() {
  return {
    name: "copy-index-to-404",
    closeBundle() {
      const distDir = resolve(process.cwd(), "dist");
      const indexHtml = resolve(distDir, "index.html");
      const notFoundHtml = resolve(distDir, "404.html");
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml);
      }
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [vue(), tailwindcss(), copy404Plugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
