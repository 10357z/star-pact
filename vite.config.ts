import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 相对路径 base：便于静态托管、微信小游戏 WebView 内嵌与 GitHub Pages
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    target: 'es2019',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
})
