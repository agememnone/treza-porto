import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The only chunk over the default 500kB warning limit is the lazy-loaded
// MachineCanvas chunk, which bundles three.js + @react-three/drei (the only
// consumer of them now that the hero's peeking 3D object has been removed).
// It is never part of the above-the-fold bundle — MachineCanvas is loaded
// via React.lazy + Suspense from MachineScene — so the warning is raised
// here rather than code-split further.
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
  },
})
