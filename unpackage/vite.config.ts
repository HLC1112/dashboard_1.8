/// <reference types="node" />

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'), // ← 和 tsconfig 保持一致，指向根
    },
  },
  optimizeDeps: {
    include: ['xlsx'], // 预打包 xlsx
  },
})
