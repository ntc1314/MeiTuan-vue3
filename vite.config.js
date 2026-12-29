import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5174, // 改成你想要的端口
    open: false  // 可选：启动自动打开浏览器
  }
})
