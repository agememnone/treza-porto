import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The only chunk over the default 500kB warning limit is the lazy-loaded
// three.js/@react-three/drei "Environment" chunk, shared by the Hero's
// peeking object and the pinned Machine preview. It is never part of the
// above-the-fold bundle (both consumers are React.lazy + Suspense), so the
// warning is raised here rather than code-split further.
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
  },
})
