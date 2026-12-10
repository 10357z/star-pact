import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Gitee Pages 仓库站点路径：https://gitee.com/zp2006/star_pact
export default defineConfig({
  base: '/star_pact/',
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
