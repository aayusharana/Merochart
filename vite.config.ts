import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "url";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env": {}, 
  },
  server: {
    hmr: {
      overlay: false, 
    },
  },
  resolve: {
    alias: [
      {
        find: "@crema",
        replacement: fileURLToPath(new URL("./src/@crema", import.meta.url)),
      },
      {
        find: "@components",
        replacement: fileURLToPath(
          new URL("./src/shared/components", import.meta.url)
        ),
      },
      {
        find: "@store",
        replacement: fileURLToPath(
          new URL("./src/store", import.meta.url)
        ),
      },
    ],
  },
  optimizeDeps: {
    include: ["nepali-date-picker"],
  },
});
