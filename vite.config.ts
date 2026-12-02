import { defineConfig } from "vite";
import { resolve } from "node:path";
import { readdirSync } from "node:fs";

// Chaque fichier .html à la racine devient une page (aujourd'hui : index.html)
const pages = Object.fromEntries(
  readdirSync(__dirname)
    .filter((f) => f.endsWith(".html"))
    .map((f) => [f.replace(".html", ""), resolve(__dirname, f)]),
);

export default defineConfig({
  server: { port: 3030, strictPort: true },
  preview: { allowedHosts: true },
  build: { rollupOptions: { input: pages } },
});
