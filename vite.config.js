import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // The workspace also has dependencies at its root; force React imports to one instance.
    dedupe: ['react', 'react-dom'],
  },
})
