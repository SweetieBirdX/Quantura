import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sourceAlias } from './tooling/paths.ts'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: sourceAlias },
  base: '/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/, priority: 30 },
            { name: 'ui-vendor', test: /node_modules[\\/](@base-ui|@floating-ui)[\\/]/, priority: 20 },
            { name: 'motion-vendor', test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
})
