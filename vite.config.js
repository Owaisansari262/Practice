import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'


// Vite config — https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
  ],

  css: {
    // Disable CSS minification/parsing that fails on some utility-selector tokens.
    // LightningCSS minification is handled internally; this config also disables it.
    minify: false,
    lightningcss: {
      minify: false,
    },
  },



  resolve: {

    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '5173'),
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '8443'),
  },
})