# Kaleido Bimetallic

A 2D dark-fantasy strategy and physics puzzle game built with HTML5 Canvas, CSS, and modular ES6 JavaScript in a **Dark Plum**, **Royal Amethyst**, **Amber**, and **Rose Gold** aesthetic.

## Core Mechanics

- **Symmetry-Shard Alignment**: Rotate geometric crystal prisms (`Click`, `Mouse Wheel`, or `Q` / `E` nearby) to align them symmetrically along the sanctuary axes.
- **Bimetallic Thermal Bending**: Control sanctuary temperature (`X` to heat, `Z` to cool, or `Space` to pulse in **Amber** / **Royal Amethyst** polarity) to bend dual-metal strips onto target **CRYO**, **HARMONIC**, and **SURGE** circuit latches.
- **Tilting Beam & Crystal Balance**: Counter-balance the rotating fulcrum beam with `PlayerShard` (`WASD` / `Arrow Keys` or click-to-glide) to keep the fragile Heart Crystal Payload balanced and undamaged.

## Levels

1. **Level 1 — Tutorial Vault**: Guided chamber introducing 2 bilateral prisms, 1 primary `HARMONIC` circuit latch, and Heart Crystal balance.
2. **Level 2 — Dual Target Vault**: Split-lane stained-glass chamber featuring solid lane dividers, 4 symmetry prisms, opposing `CRYO` (`<20°`) and `SURGE` (`75–90°`) timed latches, and amplified beam torque.
3. **Level 3 — Fractured Symmetry**: Tri-axis split-lane chamber with gilded kintsugi stained glass, 6 precision `30°`-step prisms, 3 simultaneous timed thermal latches (`CRYO`, `SURGE`, `HARMONIC` at `13s`), and high-torque crystal balancing (`≥60%` stability).
4. **Level 4 — Bimetallic Labyrinth**: Mechanical gauntlet featuring labyrinth baffle walls, moving clockwork piston & sweeper gears, coupled bimetallic thermal bending (`4` timed circuits at `14s`), alternating inward/outward `30°` prisms, and `≥70%` crystal stability.
5. **Level 5 — Kaleido Master Vault**: Final apex vault featuring an 8-ray kaleidoscopic cathedral overlay, 6 patrolling clockwork gears & sentinels, 8 deep-scrambled `30°` prisms (inward, outward, and orthogonal locks), 4 high-precision `11s` / `±4°` heat-sensitive circuits (`CRYO`, `SURGE`, `HARMONIC`), and `≥80%` Heart Crystal balance leading to the overall Sanctuary Victory screen.

## Running & Browser Deployment

- **Direct Browser Launch (`file://`)**: Open `index.html` directly in Chrome, Edge, or Firefox—when opened from the local filesystem, it automatically loads `game.bundle.js` so ES-module CORS restrictions never block startup.
- **Local HTTP / Static Hosting**: When served over HTTP/HTTPS (e.g., VS Code **Live Server**, GitHub Pages, Netlify, Vercel, or Cloudflare Pages), `index.html` loads the native ES module entry point (`game.js` and `src/`). No build step is required.
