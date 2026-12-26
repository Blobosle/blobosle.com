import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { paths } from './src/paths.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // GitHub Pages needs a file for direct visits to each React route.
      name: 'static-route-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const index = bundle['index.html']
        if (index.type !== 'asset') return
        for (const path of Object.values(paths)) {
          this.emitFile({ type: 'asset', fileName: path.slice(1) + 'index.html', source: index.source })
        }
      },
    },
  ],
})
