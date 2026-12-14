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
