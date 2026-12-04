import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      html2canvas: 'html2canvas-pro',
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'esnext',
    reportCompressedSize: false,
    chunkSizeWarningLimit: 1000,
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter((dep) =>
          ![
            'vendor-charts',
            'vendor-swiper',
            'vendor-lightbox',
            'vendor-pdf',
            'vendor-canvas',
            'vendor-svg',
            'vendor-sanitize',
            'vendor-compression',
          ].some((chunk) => dep.includes(chunk)),
        );
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'vendor-charts';
            }
            if (id.includes('swiper')) {
              return 'vendor-swiper';
            }
            if (id.includes('yet-another-react-lightbox')) {
              return 'vendor-lightbox';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-motion';
            }
            if (id.includes('/jspdf/')) {
              return 'vendor-pdf';
            }
            if (id.includes('html2canvas')) {
              return 'vendor-canvas';
            }
            if (id.includes('/canvg/')) {
              return 'vendor-svg';
            }
            if (id.includes('/dompurify/')) {
              return 'vendor-sanitize';
            }
            if (id.includes('/fflate/')) {
              return 'vendor-compression';
            }
            if (id.includes('react-icons')) {
              return 'vendor-icons';
            }
            return 'vendor-core';
          }
        },
      },
    },
  },
})
