import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Même raccourci que dans tsconfig.json : "@/" est la racine du projet.
    alias: { "@": import.meta.dirname },
  },
  test: {
    // jsdom imite un navigateur, car les tests tournent dans le terminal.
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    // Affiche le nom de chaque test dans le terminal.
    reporters: "verbose",
  },
});
