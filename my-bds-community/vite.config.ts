import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // src 폴더를 기준으로 절대경로를 잡는다.
    },
  },

  server: {
    //백엔드에 지정한경로 //strictPort다른 포트를 사용할수없게하는것
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": {
        //연결
        target: "http://localhost:8080", //http://localhost:8080/api
        changeOrigin: true, //경로 바꿈
        secure: false, //보안 강화
      },

      "/upload": {
        //파일업로드
        target: "http://localhost:8080", //http://localhost:8080/upload
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
