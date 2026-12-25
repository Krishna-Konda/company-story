import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { "import.meta.vitest": "undefined" },
  // @ts-ignore: Vitest option
  test: { includeSource: ["src/main.tsx"], define: {} },
});
