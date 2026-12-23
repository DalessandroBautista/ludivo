import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { prerender } from "./scripts/prerender.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()]
});
