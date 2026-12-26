import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[/\\](?:react|react-dom|scheduler)[/\\]/,
              priority: 40,
            },
            {
              name: 'gsap-vendor',
              test: /node_modules[/\\](?:gsap|@gsap)[/\\]/,
              priority: 30,
            },
            {
              name: 'three-core',
              test: /node_modules[/\\]three[/\\]/,
              priority: 25,
            },
            {
              name: 'r3f-vendor',
              test: /node_modules[/\\](?:@react-three|three-stdlib|three-mesh-bvh|troika-three-text|suspend-react|zustand|its-fine|react-use-measure)[/\\]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
