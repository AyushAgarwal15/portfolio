import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // The 3D canvases are loaded with dynamic import(), so Rollup splits
        // Three.js into its own on-demand chunks. Only the animation library is
        // pinned to a separate chunk (it is used on first paint).
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
})
