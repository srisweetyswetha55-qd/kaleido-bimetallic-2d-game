/**
 * Renders cathedral stained-glass rose window structures and flanking lancet windows
 * using Royal Amethyst, Dark Plum, Amber, and Rose Gold hues.
 */
export class StainedGlassRenderer {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this._dualWashCache = null;
    this._dualRingCache = null;
    this._fractureVeinsCache = null;
    this._fractureRingCache = null;
    this._labyrinthCache = null;
    this._masterBackdropCache = null;
    this._masterMandalaCache = null;
  }

  /**
   * Draws all static stained-glass structures onto the baked environment layer.
   * @param {CanvasRenderingContext2D} ctx
   */
  renderStatic(ctx) {
    const { width } = this.config;

    // Flanking gothic lancet windows with upper mini rose medallions
    this._drawLancetWindow(ctx, 185, 295, 92, 275);
    this._drawLancetWindow(ctx, width - 185, 295, 92, 275);

    // Monumental central rose window
    this._drawRoseWindow(ctx, width / 2, 268, 212);
  }

  /**
   * Subtle animated jewel-light pulse over the rose windows.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} time
   */
  renderLuminance(ctx, time) {
    const { width } = this.config;
    const pulse = 0.85 + 0.15 * Math.sin(time * 0.9);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    this._paintSoftBloom(
      ctx,
      width / 2,
      268,
      250,
      `rgba(245, 158, 11, ${0.09 * pulse})`,
      `rgba(126, 61, 179, ${0.11 * pulse})`
    );
    this._paintSoftBloom(
      ctx,
      185,
      250,
      120,
      `rgba(165, 98, 219, ${0.08 * pulse})`,
      `rgba(245, 158, 11, ${0.05 * pulse})`
    );
    this._paintSoftBloom(
      ctx,
      width - 185,
      250,
      120,
      `rgba(165, 98, 219, ${0.08 * pulse})`,
      `rgba(245, 158, 11, ${0.05 * pulse})`
    );

    ctx.restore();
  }

  /**
   * Additional layered stained-glass tracery and split-lane jewel tones
   * for Level 2+ (Dual Target Vault and advanced chambers), cached to offscreen canvases.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} time
   */
  renderDualVaultOverlay(ctx, time) {
    if (!this._dualWashCache || !this._dualRingCache) {
      this._buildDualVaultCaches();
    }

    const { width } = this.config;
    const cx = width / 2;
    const cy = 268;

    ctx.drawImage(this._dualWashCache, 0, 0);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.045);
    const half = this._dualRingCache.width / 2;
    ctx.drawImage(this._dualRingCache, -half, -half);
    ctx.restore();
  }

  /**
   * Unique Fractured Symmetry stained-glass overlay for Level 3+:
   * renders gilded kintsugi fracture veins, tri-zone glass shards, and a
   * counter-rotating fractured hex-cusp mandala (offscreen-cached).
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} time
   */
  renderFracturedVaultOverlay(ctx, time) {
    if (!this._fractureVeinsCache || !this._fractureRingCache) {
      this._buildFracturedVaultCaches();
    }

    const { width } = this.config;
    const cx = width / 2;
    const cy = 268;

    ctx.drawImage(this._fractureVeinsCache, 0, 0);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-time * 0.06);
    const half = this._fractureRingCache.width / 2;
    ctx.drawImage(this._fractureRingCache, -half, -half);
    ctx.restore();
  }

  /**
   * Mechanical Labyrinth floor tracery & gear-track blueprint overlay for Level 4+ (offscreen-cached).
   * @param {CanvasRenderingContext2D} ctx
   */
  renderLabyrinthOverlay(ctx) {
    if (!this._labyrinthCache) {
      this._buildLabyrinthCache();
    }
    ctx.drawImage(this._labyrinthCache, 0, 0);
  }

  /**
   * Kaleido Master Vault overlay for Level 5+:
   * offscreen-cached 8-ray cathedral light architecture, corner heraldic medallions,
   * and a rotating 16-petal Rose Gold & Royal Amethyst master kaleidoscopic crown.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} time
   */
  renderMasterVaultOverlay(ctx, time) {
    if (!this._masterBackdropCache || !this._masterMandalaCache) {
      this._buildMasterVaultCaches();
    }

    const { width } = this.config;
    const cx = width / 2;
    const cy = 268;

    ctx.drawImage(this._masterBackdropCache, 0, 0);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.038);
    const half = this._masterMandalaCache.width / 2;
    ctx.drawImage(this._masterMandalaCache, -half, -half);
    ctx.restore();
  }

  _buildMasterVaultCaches() {
    const { width, height, layout, palette } = this.config;
    const { arena, center } = layout;

    // 1. Static Master Vault 8-ray leaded backdrop & corner heraldic medallions
    const back = document.createElement('canvas');
    back.width = width;
    back.height = height;
    const bCtx = back.getContext('2d');
    if (bCtx) {
      bCtx.save();

      // Regal Rose Gold & Royal Amethyst central vault aura
      const aura = bCtx.createRadialGradient(center.x, 268, 28, center.x, 268, 430);
      aura.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
      aura.addColorStop(0.42, 'rgba(222, 156, 154, 0.11)');
      aura.addColorStop(0.75, 'rgba(126, 61, 179, 0.09)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bCtx.fillStyle = aura;
      bCtx.fillRect(arena.left, arena.top, arena.right - arena.left, arena.bottom - arena.top);

      // 8-ray kaleidoscopic stained-glass beams radiating from sanctuary heart
      const rayAngles = [0.76, 0.24, -0.76, -0.24, 0.92, 0.08, -0.92, -0.08];
      for (let i = 0; i < rayAngles.length; i += 1) {
        const theta = rayAngles[i] * Math.PI;
        const spread = 0.045;
        const innerR = 96;
        const outerR = 460;
        bCtx.beginPath();
        bCtx.moveTo(center.x + Math.cos(theta - spread) * innerR, center.y - 4 + Math.sin(theta - spread) * innerR * 0.62);
        bCtx.lineTo(center.x + Math.cos(theta - spread * 0.55) * outerR, center.y - 4 + Math.sin(theta - spread * 0.55) * outerR * 0.62);
        bCtx.lineTo(center.x + Math.cos(theta + spread * 0.55) * outerR, center.y - 4 + Math.sin(theta + spread * 0.55) * outerR * 0.62);
        bCtx.lineTo(center.x + Math.cos(theta + spread) * innerR, center.y - 4 + Math.sin(theta + spread) * innerR * 0.62);
        bCtx.closePath();
        bCtx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.075)' : 'rgba(165, 98, 219, 0.085)';
        bCtx.fill();
        bCtx.strokeStyle = i % 2 === 0 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(222, 156, 154, 0.2)';
        bCtx.lineWidth = 1.1;
        bCtx.stroke();
      }

      // Corner 8-fold stained-glass seals anchoring the Master Vault
      const corners = [
        [arena.left + 58, arena.top + 48],
        [arena.right - 58, arena.top + 48],
        [arena.left + 58, arena.bottom - 48],
        [arena.right - 58, arena.bottom - 48],
      ];
      for (const [mx, my] of corners) {
        bCtx.save();
        bCtx.translate(mx, my);
        bCtx.strokeStyle = 'rgba(222, 156, 154, 0.34)';
        bCtx.lineWidth = 1.5;
        bCtx.beginPath();
        bCtx.arc(0, 0, 26, 0, Math.PI * 2);
        bCtx.stroke();

        for (let k = 0; k < 8; k += 1) {
          const a = (k / 8) * Math.PI * 2;
          bCtx.fillStyle = k % 2 === 0 ? 'rgba(245, 158, 11, 0.22)' : 'rgba(126, 61, 179, 0.28)';
          bCtx.beginPath();
          bCtx.moveTo(0, 0);
          bCtx.lineTo(Math.cos(a - 0.16) * 24, Math.sin(a - 0.16) * 24);
          bCtx.lineTo(Math.cos(a + 0.16) * 24, Math.sin(a + 0.16) * 24);
          bCtx.closePath();
          bCtx.fill();
        }
        bCtx.fillStyle = palette.amberGlow;
        bCtx.beginPath();
        bCtx.arc(0, 0, 5, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.restore();
      }

      bCtx.restore();
    }
    this._masterBackdropCache = back;

    // 2. Rotating 16-petal Rose Gold & Amethyst kaleidoscopic crown
    const mandalaSize = 420;
    const mandala = document.createElement('canvas');
    mandala.width = mandalaSize;
    mandala.height = mandalaSize;
    const mCtx = mandala.getContext('2d');
    if (mCtx) {
      const mHalf = mandalaSize / 2;
      mCtx.save();
      mCtx.translate(mHalf, mHalf);

      mCtx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
      mCtx.lineWidth = 1.6;
      mCtx.beginPath();
      mCtx.arc(0, 0, 184, 0, Math.PI * 2);
      mCtx.stroke();

      mCtx.strokeStyle = 'rgba(222, 156, 154, 0.24)';
      mCtx.lineWidth = 1.2;
      mCtx.beginPath();
      mCtx.arc(0, 0, 142, 0, Math.PI * 2);
      mCtx.stroke();

      for (let i = 0; i < 16; i += 1) {
        const a = (i / 16) * Math.PI * 2;
        mCtx.save();
        mCtx.rotate(a);
        mCtx.beginPath();
        mCtx.moveTo(0, -142);
        mCtx.lineTo(14, -165);
        mCtx.lineTo(0, -190);
        mCtx.lineTo(-14, -165);
        mCtx.closePath();
        mCtx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.16)' : 'rgba(165, 98, 219, 0.18)';
        mCtx.fill();
        mCtx.strokeStyle = i % 2 === 0 ? 'rgba(253, 230, 138, 0.36)' : 'rgba(222, 156, 154, 0.34)';
        mCtx.lineWidth = 1.1;
        mCtx.stroke();
        mCtx.restore();
      }

      mCtx.restore();
    }
    this._masterMandalaCache = mandala;
  }

  _buildLabyrinthCache() {
    const { width, height, layout, palette } = this.config;
    const { arena, center } = layout;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const lCtx = canvas.getContext('2d');
    if (lCtx) {
      lCtx.save();
      // Concentric mechanical gear-track rings across the labyrinth floor
      lCtx.strokeStyle = 'rgba(222, 156, 154, 0.14)';
      lCtx.lineWidth = 1.25;
      lCtx.setLineDash([10, 8]);
      for (const [rx, ry] of [[180, 110], [320, 190], [450, 238]]) {
        lCtx.beginPath();
        lCtx.ellipse(center.x, center.y - 4, rx, ry, 0, 0, Math.PI * 2);
        lCtx.stroke();
      }
      lCtx.setLineDash([]);

      // Etched Dark Plum & Amber mechanical circuit conduit grid inside corridors
      lCtx.strokeStyle = 'rgba(245, 158, 11, 0.12)';
      lCtx.lineWidth = 2;
      const corridorY = [arena.top + 88, arena.bottom - 88];
      for (const cy of corridorY) {
        lCtx.beginPath();
        lCtx.moveTo(arena.left + 120, cy);
        lCtx.lineTo(arena.right - 120, cy);
        lCtx.stroke();
      }

      // Corner brass rivet plates
      lCtx.fillStyle = palette.roseGoldGlow;
      for (const cx of [arena.left + 120, arena.right - 120]) {
        for (const cy of corridorY) {
          lCtx.beginPath();
          lCtx.arc(cx, cy, 4, 0, Math.PI * 2);
          lCtx.fill();
        }
      }
      lCtx.restore();
    }
    this._labyrinthCache = canvas;
  }

  _buildFracturedVaultCaches() {
    const { width, height, layout, palette } = this.config;
    const { arena } = layout;

    // 1. Kintsugi stained-glass fracture veins across the upper & side vault
    const veinsCanvas = document.createElement('canvas');
    veinsCanvas.width = width;
    veinsCanvas.height = height;
    const vCtx = veinsCanvas.getContext('2d');
    if (vCtx) {
      const cx = width / 2;
      const cy = 268;

      // Subtle harmonic crown glow at top-center
      const crownGrad = vCtx.createRadialGradient(cx, arena.top + 30, 12, cx, arena.top + 30, 260);
      crownGrad.addColorStop(0, 'rgba(222, 156, 154, 0.14)');
      crownGrad.addColorStop(0.55, 'rgba(126, 61, 179, 0.08)');
      crownGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      vCtx.fillStyle = crownGrad;
      vCtx.fillRect(cx - 260, arena.top - 40, 520, 320);

      const cracks = [
        [[cx - 210, cy - 60], [cx - 290, cy - 115], [cx - 380, cy - 95], [cx - 460, cy - 150]],
        [[cx + 210, cy - 60], [cx + 295, cy - 110], [cx + 375, cy - 88], [cx + 465, cy - 145]],
        [[cx - 170, cy + 125], [cx - 260, cy + 178], [cx - 350, cy + 162], [cx - 445, cy + 225]],
        [[cx + 170, cy + 125], [cx + 265, cy + 175], [cx + 355, cy + 160], [cx + 450, cy + 220]],
        [[cx - 95, cy - 195], [cx - 135, cy - 238], [cx - 210, cy - 245]],
        [[cx + 95, cy - 195], [cx + 138, cy - 238], [cx + 215, cy - 245]],
      ];

      vCtx.lineCap = 'round';
      vCtx.lineJoin = 'round';

      // Dark Plum lead fracture shadow
      vCtx.strokeStyle = 'rgba(9, 3, 14, 0.85)';
      vCtx.lineWidth = 4.5;
      for (const path of cracks) {
        vCtx.beginPath();
        vCtx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length; i += 1) {
          vCtx.lineTo(path[i][0], path[i][1]);
        }
        vCtx.stroke();
      }

      // Gilded Rose Gold & Amber inner kintsugi seam
      vCtx.lineWidth = 1.6;
      for (let c = 0; c < cracks.length; c += 1) {
        const path = cracks[c];
        vCtx.strokeStyle = c % 2 === 0 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(243, 208, 202, 0.52)';
        vCtx.beginPath();
        vCtx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length; i += 1) {
          vCtx.lineTo(path[i][0], path[i][1]);
        }
        vCtx.stroke();
      }
    }
    this._fractureVeinsCache = veinsCanvas;

    // 2. Counter-rotating fractured hexagram cusp mandala
    const ringSize = 620;
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = ringSize;
    ringCanvas.height = ringSize;
    const rCtx = ringCanvas.getContext('2d');
    if (rCtx) {
      rCtx.translate(ringSize / 2, ringSize / 2);

      // Twin fractured triangles forming a 6-fold shattered hexagram
      for (let t = 0; t < 2; t += 1) {
        rCtx.save();
        rCtx.rotate(t * (Math.PI / 3));
        rCtx.strokeStyle = t === 0 ? 'rgba(245, 158, 11, 0.28)' : 'rgba(165, 98, 219, 0.32)';
        rCtx.lineWidth = 2;
        rCtx.setLineDash([28, 14]);
        rCtx.beginPath();
        for (let v = 0; v < 3; v += 1) {
          const a = (v / 3) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(a) * 292;
          const y = Math.sin(a) * 292;
          if (v === 0) rCtx.moveTo(x, y);
          else rCtx.lineTo(x, y);
        }
        rCtx.closePath();
        rCtx.stroke();
        rCtx.restore();
      }
      rCtx.setLineDash([]);

      // 12 outer fractured stained-glass shard cusps
      const cusps = 12;
      for (let i = 0; i < cusps; i += 1) {
        const a = (i / cusps) * Math.PI * 2;
        rCtx.save();
        rCtx.rotate(a);
        rCtx.fillStyle = i % 2 === 0
          ? 'rgba(165, 98, 219, 0.14)'
          : 'rgba(245, 158, 11, 0.14)';
        rCtx.strokeStyle = palette.roseGoldGlow;
        rCtx.lineWidth = 1.25;
        rCtx.beginPath();
        rCtx.moveTo(272, 0);
        rCtx.lineTo(298, -10);
        rCtx.lineTo(286, 12);
        rCtx.closePath();
        rCtx.fill();
        rCtx.stroke();
        rCtx.restore();
      }
    }
    this._fractureRingCache = ringCanvas;
  }

  _buildDualVaultCaches() {
    const { width, height, layout, palette } = this.config;
    const { arena } = layout;
    const midX = (arena.left + arena.right) / 2;

    // 1. Static split-lane stained-glass floor wash
    const washCanvas = document.createElement('canvas');
    washCanvas.width = width;
    washCanvas.height = height;
    const wCtx = washCanvas.getContext('2d');
    if (wCtx) {
      const leftGrad = wCtx.createLinearGradient(arena.left, arena.top, midX, arena.bottom);
      leftGrad.addColorStop(0, 'rgba(126, 61, 179, 0.08)');
      leftGrad.addColorStop(1, 'rgba(77, 34, 110, 0.03)');
      wCtx.fillStyle = leftGrad;
      wCtx.fillRect(arena.left, arena.top, midX - arena.left, arena.bottom - arena.top);

      const rightGrad = wCtx.createLinearGradient(midX, arena.top, arena.right, arena.bottom);
      rightGrad.addColorStop(0, 'rgba(245, 158, 11, 0.03)');
      rightGrad.addColorStop(1, 'rgba(245, 158, 11, 0.08)');
      wCtx.fillStyle = rightGrad;
      wCtx.fillRect(midX, arena.top, arena.right - midX, arena.bottom - arena.top);
    }
    this._dualWashCache = washCanvas;

    // 2. Static 16-facet kaleidoscopic ring sprite
    const ringSize = 560;
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = ringSize;
    ringCanvas.height = ringSize;
    const rCtx = ringCanvas.getContext('2d');
    if (rCtx) {
      rCtx.translate(ringSize / 2, ringSize / 2);
      const facets = 16;
      const rInner = 226;
      const rOuter = 264;
      for (let i = 0; i < facets; i += 1) {
        const a = (i / facets) * Math.PI * 2;
        const aNext = ((i + 0.5) / facets) * Math.PI * 2;

        rCtx.fillStyle = i % 2 === 0
          ? 'rgba(165, 98, 219, 0.16)'
          : 'rgba(245, 158, 11, 0.14)';
        rCtx.strokeStyle = 'rgba(222, 156, 154, 0.28)';
        rCtx.lineWidth = 1.25;

        rCtx.beginPath();
        rCtx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
        rCtx.lineTo(Math.cos(aNext) * rOuter, Math.sin(aNext) * rOuter);
        rCtx.lineTo(Math.cos(a + (Math.PI * 2) / facets) * rInner, Math.sin(a + (Math.PI * 2) / facets) * rInner);
        rCtx.closePath();
        rCtx.fill();
        rCtx.stroke();
      }

      rCtx.strokeStyle = palette.roseGoldGlow;
      rCtx.lineWidth = 1.5;
      rCtx.beginPath();
      rCtx.arc(0, 0, rOuter + 6, 0, Math.PI * 2);
      rCtx.stroke();
    }
    this._dualRingCache = ringCanvas;
  }

  _paintSoftBloom(ctx, cx, cy, radius, innerColor, midColor) {
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.55, midColor);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawRoseWindow(ctx, cx, cy, radius) {
    const { palette } = this.config;

    ctx.save();
    ctx.translate(cx, cy);

    // Outer recessed plum stone bezel shadow
    ctx.fillStyle = '#09030e';
    ctx.beginPath();
    ctx.arc(0, 0, radius + 18, 0, Math.PI * 2);
    ctx.fill();

    // Carved Dark Plum stone frame with Rose Gold trim
    const frameGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
    frameGrad.addColorStop(0, '#361647');
    frameGrad.addColorStop(0.5, '#1d0b28');
    frameGrad.addColorStop(1, '#110617');
    ctx.fillStyle = frameGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(222, 156, 154, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 10, 0, Math.PI * 2);
    ctx.stroke();

    // Deep dark-plum glass backing
    ctx.fillStyle = '#12071b';
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Outer scalloped border (24 stained-glass lobes)
    const outerLobes = 24;
    for (let i = 0; i < outerLobes; i += 1) {
      const a0 = (i / outerLobes) * Math.PI * 2;
      const a1 = ((i + 1) / outerLobes) * Math.PI * 2;
      const mid = (a0 + a1) / 2;
      const rIn = radius * 0.82;
      const rOut = radius * 0.98;

      ctx.fillStyle = i % 2 === 0
        ? 'rgba(126, 61, 179, 0.52)'
        : 'rgba(217, 119, 6, 0.45)';
      ctx.beginPath();
      ctx.arc(0, 0, rOut, a0, a1);
      ctx.arc(0, 0, rIn, a1, a0, true);
      ctx.closePath();
      ctx.fill();

      // Jewel medallion dot inside each outer lobe
      ctx.fillStyle = i % 2 === 0
        ? 'rgba(245, 158, 11, 0.72)'
        : 'rgba(222, 156, 154, 0.65)';
      ctx.beginPath();
      ctx.arc(Math.cos(mid) * (radius * 0.9), Math.sin(mid) * (radius * 0.9), 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Lead came spoke
      ctx.strokeStyle = '#0c0412';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
      ctx.lineTo(Math.cos(a0) * rOut, Math.sin(a0) * rOut);
      ctx.stroke();
    }

    // Main 12-petal stained-glass rosette
    const petals = 12;
    const petalColors = [
      ['rgba(165, 98, 219, 0.62)', 'rgba(77, 34, 110, 0.72)'], // Royal Amethyst
      ['rgba(245, 158, 11, 0.65)', 'rgba(146, 64, 14, 0.72)'], // Amber
      ['rgba(222, 156, 154, 0.56)', 'rgba(133, 75, 84, 0.72)'], // Rose Gold
    ];

    for (let i = 0; i < petals; i += 1) {
      const angle = (i / petals) * Math.PI * 2;
      const halfSpan = Math.PI / petals;
      const rBase = radius * 0.32;
      const rTip = radius * 0.8;

      const [cLight, cDark] = petalColors[i % petalColors.length];
      const grad = ctx.createRadialGradient(
        Math.cos(angle) * (rBase + 16),
        Math.sin(angle) * (rBase + 16),
        4,
        Math.cos(angle) * (rTip * 0.6),
        Math.sin(angle) * (rTip * 0.6),
        rTip - rBase
      );
      grad.addColorStop(0, cLight);
      grad.addColorStop(1, cDark);

      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(rBase, 0);
      ctx.quadraticCurveTo(
        (rBase + rTip) * 0.54,
        -Math.sin(halfSpan) * rTip * 0.65,
        rTip,
        0
      );
      ctx.quadraticCurveTo(
        (rBase + rTip) * 0.54,
        Math.sin(halfSpan) * rTip * 0.65,
        rBase,
        0
      );
      ctx.closePath();
      ctx.fill();

      // Lead frame + subtle Rose Gold inner filigree
      ctx.strokeStyle = '#09030e';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(243, 208, 202, 0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Trefoil diamond between adjacent petals
      ctx.rotate(halfSpan);
      ctx.fillStyle = i % 2 === 0
        ? 'rgba(245, 158, 11, 0.45)'
        : 'rgba(126, 61, 179, 0.48)';
      ctx.beginPath();
      ctx.moveTo(radius * 0.56, 0);
      ctx.lineTo(radius * 0.7, -11);
      ctx.lineTo(radius * 0.8, 0);
      ctx.lineTo(radius * 0.7, 11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#09030e';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Concentric Rose Gold & Plum lead rings
    for (const ringR of [radius * 0.82, radius * 0.54, radius * 0.32]) {
      ctx.strokeStyle = '#09030e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(222, 156, 154, 0.36)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Inner 12-segment oculus mandala
    for (let i = 0; i < 12; i += 1) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 1) / 12) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0
        ? 'rgba(245, 158, 11, 0.55)'
        : 'rgba(165, 98, 219, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius * 0.31, a0, a1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#09030e';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Glowing Amber & Rose Gold core jewel
    const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 0.14);
    coreGrad.addColorStop(0, palette.amberBright);
    coreGrad.addColorStop(0.55, palette.roseGold);
    coreGrad.addColorStop(1, palette.amethystDark);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }

  _drawLancetWindow(ctx, cx, cy, width, height) {
    const halfW = width / 2;
    const topY = cy - height / 2;
    const bottomY = cy + height / 2;
    const archStartY = topY + halfW * 1.1;

    ctx.save();

    // Pointed gothic arch clipping path
    const traceGothicArch = (expand = 0) => {
      const hw = halfW + expand;
      const ty = topY - expand * 1.3;
      const by = bottomY + expand;
      ctx.beginPath();
      ctx.moveTo(cx - hw, by);
      ctx.lineTo(cx - hw, archStartY);
      ctx.quadraticCurveTo(cx - hw * 0.85, ty + hw * 0.45, cx, ty);
      ctx.quadraticCurveTo(cx + hw * 0.85, ty + hw * 0.45, cx + hw, archStartY);
      ctx.lineTo(cx + hw, by);
      ctx.closePath();
    };

    // Dark Plum stone casing
    traceGothicArch(9);
    ctx.fillStyle = '#0a0410';
    ctx.fill();

    traceGothicArch(5);
    ctx.fillStyle = '#2a1238';
    ctx.fill();
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Clipped stained-glass interior
    ctx.save();
    traceGothicArch(0);
    ctx.clip();

    const glassGrad = ctx.createLinearGradient(cx, topY, cx, bottomY);
    glassGrad.addColorStop(0, 'rgba(165, 98, 219, 0.46)');
    glassGrad.addColorStop(0.5, 'rgba(91, 44, 130, 0.42)');
    glassGrad.addColorStop(1, 'rgba(217, 119, 6, 0.36)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(cx - halfW, topY, width, height);

    // Diamond leaded glass lattice
    const step = 24;
    ctx.strokeStyle = 'rgba(11, 4, 16, 0.85)';
    ctx.lineWidth = 2;
    for (let y = archStartY - 20; y < bottomY + width; y += step) {
      ctx.beginPath();
      ctx.moveTo(cx - halfW, y);
      ctx.lineTo(cx + halfW, y - width);
      ctx.moveTo(cx - halfW, y - width);
      ctx.lineTo(cx + halfW, y);
      ctx.stroke();
    }

    // Center mullion & Amber border panes
    ctx.strokeStyle = '#12061c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, archStartY + 12);
    ctx.lineTo(cx, bottomY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, archStartY + 12);
    ctx.lineTo(cx, bottomY);
    ctx.stroke();

    ctx.restore();

    // Mini rose oculus in the pointed arch head
    this._drawMiniOculus(ctx, cx, archStartY - 4, halfW * 0.56);

    ctx.restore();
  }

  _drawMiniOculus(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);

    ctx.fillStyle = '#14071d';
    ctx.beginPath();
    ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 8; i += 1) {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = ((i + 1) / 8) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0
        ? 'rgba(245, 158, 11, 0.62)'
        : 'rgba(165, 98, 219, 0.62)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, a0, a1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#09030e';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(222, 156, 154, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }
}
