import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      //얘 환경으로 만 연결하겠다 (보안강화)
      "/api": { target: "http://localhost:8080", changeOrigin: true },
      //"/api": "http://localhost:8080", 이맇게해도됨
    },
  },
});
