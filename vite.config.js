import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Code-split the interactive estimator's animation dependency.
          motion: ['framer-motion'],
        },
      },
    },
  },
})
