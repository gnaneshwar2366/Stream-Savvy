import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    port: 3000,        // Fixed port (always opens on localhost:3000)
    strictPort: true,  // Fails if port is already in use (won't try other ports)
    open: true,        // Automatically opens browser
    host: 'localhost', // Only accessible from this machine (not network)
  },
});
