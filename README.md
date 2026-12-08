# Treza. — Mechanical Engineer Portfolio

A single-page portfolio built with Vite + React + TypeScript, Tailwind CSS,
Three.js (`@react-three/fiber` + `@react-three/drei`), GSAP + ScrollTrigger,
and Lenis for smooth scrolling.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Output goes to `dist/`.

## Where everything lives

- All copy and data: `src/data/content.ts`
- Sections: `src/components/{Nav,Hero,MachineScene,MachineModel,MachineCanvas,Capabilities,Dashboard,Reviews,Contact,Footer}.tsx`
- Global styles / design tokens: `src/styles/index.css`

## Adding your own 3D model

The 3D preview in the "Machine" section (`src/components/MachineScene.tsx`)
currently shows a neutral placeholder shape inside a dashed bounding frame —
it's a static container, not an animation, ready for you to swap in.

To use your own model:

1. Export it as `.glb` (recommended) and place it in `public/models/`,
   e.g. `public/models/your-model.glb`.
2. In `src/components/MachineScene.tsx`, pass the path to `MachineCanvas`:

   ```tsx
   <MachineCanvas modelUrl="/models/your-model.glb" />
   ```

That's it — lighting, the rounded container, and drag-to-rotate all keep
working as-is. If you ever want the placeholder back, just remove the
`modelUrl` prop.

## Adding project photos to Capabilities

Each capability tile in `src/data/content.ts` has an optional `image` field:

```ts
{
  title: 'CAD & Simulation',
  number: '01',
  copy: '...',
  tone: 'dark',
  image: '/images/capabilities/cad-simulation.jpg', // ← add your photo path here
},
```

1. Drop your photo into `public/images/capabilities/`.
2. Set `image` to that path (anything under `public/` is served from `/`).
3. Leave `image` as `undefined` on any tile to keep its "Add project photo"
   placeholder slot.

Recommended photo aspect ratio: 16:10 (matches the tile's photo area).
