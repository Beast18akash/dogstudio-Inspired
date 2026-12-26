# Dogstudio Inspired — Interactive 3D Scroll Experience

A scroll-driven 3D creative studio study built with **React 19**, **Vite 8**, **React Three Fiber**, **Three.js**, and **GSAP**. It explores real-time WebGL storytelling, custom GLSL matcap transitions, cursor-reactive depth, and responsive editorial UI.

**[Live Demo](https://dogstudio-inspired.vercel.app/)**

> **Note:** This is an independent learning and portfolio study inspired by the Dogstudio website. It is **not affiliated with, endorsed by, or connected to Dogstudio**.

![Dogstudio Inspired preview](./screenshot.png)

---

## Features

- **Scroll-Driven Animated 3D Dog:** Loads the Draco-compressed `dog.drc.glb` model with continuous animation (`Take 001`) driven across sections by GSAP `ScrollTrigger` (`scrub: true` from `#section-1` to `#section-3`).
- **Custom GLSL Matcap Hover Transitions:** Injects a smooth diagonal sweep shader via `onBeforeCompile` that blends between matcap textures as you hover project titles, using `gsap.killTweensOf` and resetting progress before each tween to prevent fighting or snapping on rapid hovers.
- **PBR Branch Materials:** Renders the surrounding branches with `THREE.MeshStandardMaterial` (`roughness: 0.9`) using WebP diffuse (`branches_diffuse.webp`) and linear normal (`branches_normals.jpeg`) textures under balanced ambient and directional lighting.
- **Cursor-Reactive Dog Tracking & Camera Parallax:** Tracks normalized pointer coordinates on `(pointer: fine)` devices and smoothly lerps both the model wrapper group's rotation and camera X/Y parallax inside `useFrame` (`factor: 0.05`).
- **Color-Shifting `<Sparkles />`:** Atmospheric floating dust particles (`@react-three/drei`) whose vertex color buffer smoothly interpolates in place to match the active project's matcap palette (defaulting to a soft cool blue-white `#b8d4ff`).
- **Magnetic Custom Cursor:** Lightweight `CustomCursor` component (enabled only on desktop `(pointer: fine)` devices with `prefers-reduced-motion: no-preference`) powered by `gsap.quickTo` with `mix-blend-mode: difference`. Expands smoothly into a contextual pill (`View`, `Explore`, `Menu`, `Go`, `Close`, `Say Hi`, `Top`, `Open`, `Email`) over interactive elements.
- **Full-Screen Frosted Overlay Menu:** Accessible top-right hamburger button (`ri-menu-3-line`) toggling a dark frosted navigation overlay (`Home`, `Selected Work`, `Contact`) with `ri-close-line`, `Esc` dismissal, body scroll locking, and smooth scrolling. `Show Reel` scrolls smoothly to `#section-2`.
- **Top Scroll Progress Bar:** Thin `2px` fixed viewport-edge indicator updated via a passive, `requestAnimationFrame`-throttled scroll listener using GPU-composited `scaleX` transforms.
- **Interactive Project Case-Study Drawer:** Clicking (or pressing `Enter`/`Space` on) any project title in `#section-2` opens a frosted-glass right-hand drawer showing the year, title, preview image, 2-sentence description, and role/tech tags—while locking the 3D dog on the left into that project's matching matcap and sparkle tint. Dismisses via the close button, `Esc`, or clicking the backdrop.
- **Responsive Closing CTA & Footer:** `#section-3` fades the 3D scene smoothly into a dark atmospheric backdrop with a closing headline, `Get in Touch →` / `Back to Top ↑` pill actions, and a minimal 3-part footer (`© 2026`, `GitHub`, `LinkedIn`, `Email`, disclaimer) that stacks cleanly on mobile.
- **Vendor Chunk Splitting:** Configured in `vite.config.js` using Vite 8's native `build.rolldownOptions.output.codeSplitting.groups` to isolate `react-vendor`, `gsap-vendor`, `three-core`, and `r3f-vendor` from the small app bundle for better caching.
- **Accessibility & Reduced Motion:** Respects `prefers-reduced-motion: reduce` live across `Dog.jsx`, `CustomCursor.jsx`, and `App.css`—disabling mouse-parallax lerping, hiding `<Sparkles />`, snapping matcap swaps, restoring the native system cursor, and removing overlay/drawer entrance animations.
- **Cinematic Studio Preloader:** Smoothly interpolated, zero-padded `00`–`100` counter (`tabular-nums`) with stage labels (`Loading 3D assets`, `Preparing textures & matcaps`, `Compiling shaders`, `Ready`), a centered rotating orbital SVG wireframe with a live glowing progress arc, a breathing deep-indigo radial glow and subtle inline SVG grain overlay, and a curtain-reveal slide-up exit (`translateY(-100%)`) with a quick fade under `prefers-reduced-motion: reduce`. Includes `useProgress()` completion checks and safety fallback timeouts so it always unmounts cleanly.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | React `^19.2.7`, React DOM `^19.2.7`, Vite `^8.1.1` (`@vitejs/plugin-react` `^6.0.3`) |
| **3D / WebGL** | Three.js `^0.185.1`, `@react-three/fiber` `^9.6.1`, `@react-three/drei` `^10.7.7` |
| **Animation** | GSAP `^3.15.0`, `@gsap/react` `^2.1.2`, ScrollTrigger |
| **Styling** | Vanilla CSS (`src/App.css` with native nesting, `:has()`, `backdrop-filter`, `100dvh`) |
| **Icons** | Remix Icon `4.9.0` (loaded via CDN in `index.html`) |
| **Tooling** | ESLint `^10.6.0` (with `eslint-plugin-react-hooks` & `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
dogsStudio/
├── index.html
├── package.json
├── vite.config.js
├── screenshot.png
├── public/
│   ├── background-l.png
│   ├── branches_diffuse.webp
│   ├── branches_normals.jpeg
│   ├── dog_normals.jpg
│   ├── favicon.svg
│   ├── icons.svg
│   ├── kennedy.webp
│   ├── kikk.webp
│   ├── msi-chicago.webp
│   ├── navy-pier.webp
│   ├── opera.webp
│   ├── phone.webp
│   ├── tommorowland.webp
│   ├── matcap/
│   │   ├── mat-2.png
│   │   ├── mat-8.png
│   │   ├── mat-9.png
│   │   ├── mat-10.png
│   │   ├── mat-12.png
│   │   ├── mat-13.png
│   │   └── mat-19.png
│   └── models/
│       └── dog.drc.glb
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    └── components/
        ├── CustomCursor.jsx
        ├── Dog.jsx
        └── LoadingScreen.jsx
```

---

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Create a production build**

   ```bash
   npm run build
   ```

5. **Preview the production build locally**

   ```bash
   npm run preview
   ```

*(Optional: run `npm run lint` to execute ESLint.)*

---

## Technical Notes

- **Matcap vs. PBR Branch Materials:** The dog meshes (`Child.name.includes("DOG")`) use a custom-compiled `THREE.MeshMatcapMaterial` for stylized studio reflections and instant color transitions on hover, while the branch meshes use `THREE.MeshStandardMaterial` (`map: branchMap`, `normalMap: branchNormalMap`, `roughness: 0.9`) lit by `<ambientLight intensity={0.45} />` and `<directionalLight position={[0, 5, 5]} intensity={2.5} />` so bark renders with natural shading rather than flat matcap colors.
- **Color Space Handling:** Normal maps (`/dog_normals.jpg` and `/branches_normals.jpeg`) are explicitly configured as linear data (`THREE.NoColorSpace`), while diffuse and matcap textures (`/branches_diffuse.webp` and `/matcap/mat-*.png`) use `THREE.SRGBColorSpace`—followed by `texture.needsUpdate = true` for accurate lighting and shading.
- **Decoupled Scroll vs. Pointer Transforms:** `<primitive object={model.scene} />` is animated directly by GSAP `ScrollTrigger` (position and rotation), while an outer `<group ref={cursorGroupRef}>` receives the smooth `useFrame` mouse-tracking rotation offset. Keeping the two animations on separate nodes ensures they never fight each other during scrolling or rapid cursor movement.
- **Sparkles Color Tinting:** Because drei's `SparklesImplMaterial` reads vertex colors from `geometry.attributes.color` rather than a uniform, `Dog.jsx` lerps the underlying `Float32Array` directly inside `useFrame` (stopping once within an epsilon of `0.002`) for smooth color shifts with zero React re-renders.
- **Asset Hygiene & Bundling:** Unused matcaps and duplicate `.png` project images were removed in favor of `.webp` assets (`tommorowland.webp` retains its original filename to match the asset on disk). Because this project uses Vite 8 (Rolldown), vendor chunks are split via `build.rolldownOptions.output.codeSplitting.groups` into `react-vendor`, `gsap-vendor`, `r3f-vendor`, and `three-core`, keeping the app bundle (`index.js`) around ~22 kB raw (~8 kB gzipped).
