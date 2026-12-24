import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  appType: "spa",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    port: 5001,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: [".monkeycode-ai.live", ".replit.dev", ".replit.app"],
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 5001,
    host: "0.0.0.0",
    allowedHosts: [".monkeycode-ai.live", ".replit.dev", ".replit.app"],
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
