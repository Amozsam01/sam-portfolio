import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative asset paths work with GitHub Pages project repositories.
  base: "./",
  plugins: [react(), tailwindcss()]
});
