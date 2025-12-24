# Portfolio 2024

Welcome to my personal portfolio codebase. This project showcases modern web development techniques using Next.js and Three.js.

## Highlights: Physics-based ID Card

Key component is the interactive, 3D ID Card located in `components/id-card.tsx`.

### Features
-   **Realistic Physics**: Powered by `@react-three/rapier`. The lanyard is simulated as a chain of rigid bodies for lifelike swing and "rope" behavior.
-   **Photorealistic Rendering**: Uses `MeshTransmissionMaterial` to simulate a glass-like plastic sleeve with real-time refraction and chromatic aberration.
-   **Interactive**: Fully draggable with weight dynamics.

### Tech Stack
-   **Framework**: Next.js 14 (App Router)
-   **3D Engine**: React Three Fiber (Three.js)
-   **Physics**: Rapier (via `@react-three/rapier`)
-   **Styling**: TailwindCSS

## getting Started

1.  `npm install`
2.  `npm run dev`
3.  Open `http://localhost:3000`

## Author
Om Golesar
