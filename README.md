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

Because the game uses native ES modules (`<script type="module" src="game.js">`), serve the root directory over HTTP/HTTPS (opening via `file://` is blocked by browser CORS policy):

- **Local Development**: Open the folder in VS Code and launch **Live Server**, or run any static server (e.g., `npx serve .` or `python -m http.server`).
- **Static Deployment**: Upload the entire project root (`index.html`, `style.css`, `game.js`, `src/`, and `assets/`) directly to any static host such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages—no build step is required.
