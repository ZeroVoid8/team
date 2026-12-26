import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { quasar, transformAssetUrls } from "@quasar/vite-plugin";
import path, { resolve } from "path";
const __dirname = import.meta.dirname;

export default defineConfig({
  plugins: [
    vue({ template: { transformAssetUrls } }),
    quasar({
      sassVariables: "src/css/quasar-variables.scss",
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      'src': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
        
      },

      "/socket.io": {
        target: "http://localhost:3000",
        ws: true,
        changeOrigin: true,
      },
    },
  },
});
