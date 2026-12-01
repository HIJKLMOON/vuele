import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // 1. 插件配置（Vue SFC 编译插件）
  plugins: [vue()],

  // 2. 开发服务器配置
  server: {
    host: "0.0.0.0",
    port: 55555,
    // open: true,
    strictPort: true,
    hmr: { clientPort: 80 },
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },

  // 3. 路径别名（简化导入）
  resolve: {
    alias: {
      "@": import.meta.dirname + "/src", // 用@代替src目录
    },
  },

  // 4. 构建配置（后续打包用）
  build: {
    outDir: "dist", // 打包输出目录（默认dist）
    sourcemap: false, // 生产环境不生成sourcemap（减小体积）
    chunkSizeWarningLimit: 1000, // 分包大小警告阈值（默认500kb）
  },

  // 5. 环境变量前缀（识别.env文件中的VITE_*变量）
  envPrefix: "VITE_",
});
