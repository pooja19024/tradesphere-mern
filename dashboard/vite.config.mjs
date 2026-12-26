import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],

  base: command === "build" ? "/dashboard/" : "/",

  server: {
    port: 3001,
    strictPort: true,

    proxy: {
      "/api/auth": "http://localhost:4000",
      "/allHoldings": "http://localhost:3002",
      "/allPositions": "http://localhost:3002",
      "/allOrders": "http://localhost:3002",
      "/newOrder": "http://localhost:3002",
    },
  },

  build: {
    outDir: "build",
  },
}));