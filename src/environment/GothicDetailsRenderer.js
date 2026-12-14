/**
 * Renders layered gothic architecture, decorative geometric patterns,
 * and perspective inlaid floor details in Dark Plum, Royal Amethyst, Amber, and Rose Gold.
 */
export class GothicDetailsRenderer {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
  }

  /**
   * Far-depth gothic vaulting and recessed colonnade behind mechanical gears and windows.
   * @param {CanvasRenderingContext2D} ctx
   */
  renderBackdropArchitecture(ctx) {
    const { width, height, palette } = this.config;
    const horizonY = Math.round(height * 0.68);

    // Deep Dark Plum cathedral vault gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, palette.plumVoid);
    skyGrad.addColorStop(0.55, palette.plumDeep);
    skyGrad.addColorStop(1, palette.plumMid);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY);

    // Subtle Royal Amethyst & Amber cathedral ceiling wash
    this._paintGlow(ctx, width * 0.5, height * 0.34, 520, 'rgba(126, 61, 179, 0.18)');
    this._paintGlow(ctx, width * 0.16, horizonY, 300, 'rgba(245, 158, 11, 0.08)');
    this._paintGlow(ctx, width * 0.84, horizonY, 300, 'rgba(222, 156, 154, 0.08)');

    // Distant gothic ribbed vault ribs converging toward top center
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 26, 75, 0.55)';
    ctx.lineWidth = 3;
    const ribTargets = [0, 0.18, 0.36, 0.64, 0.82, 1.0];
    for (const nx of ribTargets) {
      ctx.beginPath();
      ctx.moveTo(width * nx, 0);
      ctx.quadraticCurveTo(width * 0.5, height * 0.16, width * nx, horizonY);
      ctx.stroke();
    }
    ctx.restore();

    // Recessed far colonnade arches
    this._drawFarArches(ctx, width, horizonY);
  }

  /**
   * Foreground gothic columns, geometric frieze patterns, and inlaid obsidian floor.
   * @param {CanvasRenderingContext2D} ctx
   */
  renderForegroundArchitecture(ctx) {
    const { width, height } = this.config;
    const horizonY = Math.round(height * 0.68);

    // Inlaid dark-plum floor with sacred geometric medallion
    this._drawInlaidFloor(ctx, width, height, horizonY);

    // Midground flanking gothic pillars framing the central rose window
    this._drawGothicPillar(ctx, 336, horizonY + 12, 38, 'mid');
    this._drawGothicPillar(ctx, width - 336, horizonY + 12, 38, 'mid');

    // Outer foreground cathedral columns
    this._drawGothicPillar(ctx, 44, height, 62, 'fore');
    this._drawGothicPillar(ctx, width - 44, height, 62, 'fore');

    // Upper gothic architrave & decorative geometric lattice frieze
    this._drawUpperGeometricFrieze(ctx, width);
  }

  _drawFarArches(ctx, width, horizonY) {
    const archWidth = 160;
    const count = Math.ceil(width / archWidth) + 1;

    ctx.save();
    ctx.fillStyle = 'rgba(13, 5, 20, 0.72)';
    ctx.strokeStyle = 'rgba(77, 34, 110, 0.35)';
    ctx.lineWidth = 1.5;

    for (let i = 0; i < count; i += 1) {
      const x = i * archWidth;
      const topY = 125;
      ctx.beginPath();
      ctx.moveTo(x, horizonY);
      ctx.lineTo(x, topY + 70);
      ctx.quadraticCurveTo(x + archWidth * 0.25, topY, x + archWidth * 0.5, topY - 18);
      ctx.quadraticCurveTo(x + archWidth * 0.75, topY, x + archWidth, topY + 70);
      ctx.lineTo(x + archWidth, horizonY);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawGothicPillar(ctx, cx, baseY, pillarWidth, depth) {
    const hw = pillarWidth / 2;
    const topY = depth === 'fore' ? 0 : 34;
    const isLeft = cx < this.config.width / 2;

    ctx.save();

    // Cast shadow onto floor
    const shadowGrad = ctx.createLinearGradient(cx, baseY - 12, cx, baseY + 34);
    shadowGrad.addColorStop(0, 'rgba(6, 2, 10, 0.78)');
    shadowGrad.addColorStop(1, 'rgba(6, 2, 10, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 4, hw * 1.9, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Column body shading (darker plum away from center, Rose Gold / Amber rim toward center)
    const bodyGrad = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
    if (isLeft) {
      bodyGrad.addColorStop(0, '#0a0310');
      bodyGrad.addColorStop(0.55, '#1d0b29');
      bodyGrad.addColorStop(0.88, '#3a1a4a');
      bodyGrad.addColorStop(1, '#7c4352');
    } else {
      bodyGrad.addColorStop(0, '#7c4352');
      bodyGrad.addColorStop(0.12, '#3a1a4a');
      bodyGrad.addColorStop(0.45, '#1d0b29');
      bodyGrad.addColorStop(1, '#0a0310');
    }

    ctx.fillStyle = bodyGrad;
    ctx.fillRect(cx - hw, topY, pillarWidth, baseY - topY);

    // Fluted vertical grooves
    ctx.strokeStyle = 'rgba(8, 3, 13, 0.65)';
    ctx.lineWidth = 2;
    for (const offset of [-0.45, 0, 0.45]) {
      ctx.beginPath();
      ctx.moveTo(cx + hw * offset, topY + 42);
      ctx.lineTo(cx + hw * offset, baseY - 24);
      ctx.stroke();
    }

    // Geometric diamond inlay band at mid-height
    const bandY = depth === 'fore' ? 280 : 240;
    this._drawPillarInlayBand(ctx, cx, bandY, pillarWidth);

    // Carved capital & stepped plinth
    ctx.fillStyle = '#250e33';
    ctx.fillRect(cx - hw - 6, topY + 26, pillarWidth + 12, 16);
    ctx.fillRect(cx - hw - 8, baseY - 22, pillarWidth + 16, 22);

    ctx.strokeStyle = depth === 'fore'
      ? 'rgba(222, 156, 154, 0.36)'
      : 'rgba(245, 158, 11, 0.25)';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(cx - hw - 6, topY + 26, pillarWidth + 12, 16);
    ctx.strokeRect(cx - hw - 8, baseY - 22, pillarWidth + 16, 22);

    ctx.restore();
  }

  _drawPillarInlayBand(ctx, cx, y, pillarWidth) {
    const hw = pillarWidth / 2;
    ctx.save();
    ctx.fillStyle = '#12061b';
    ctx.fillRect(cx - hw - 2, y - 14, pillarWidth + 4, 28);

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - hw, y);
    ctx.lineTo(cx, y - 10);
    ctx.lineTo(cx + hw, y);
    ctx.lineTo(cx, y + 10);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = 'rgba(165, 98, 219, 0.55)';
    ctx.beginPath();
    ctx.arc(cx, y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawUpperGeometricFrieze(ctx, width) {
    ctx.save();

    // Top plum cornice bar
    const barGrad = ctx.createLinearGradient(0, 0, 0, 38);
    barGrad.addColorStop(0, '#07020b');
    barGrad.addColorStop(1, '#1a0a25');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, 0, width, 34);

    // Repeating geometric chevron & diamond pattern
    const cell = 32;
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += cell) {
      ctx.moveTo(x, 17);
      ctx.lineTo(x + cell / 2, 7);
      ctx.lineTo(x + cell, 17);
      ctx.lineTo(x + cell / 2, 27);
      ctx.closePath();
    }
    ctx.stroke();

    // Amber dot accents inside each diamond
    ctx.fillStyle = 'rgba(245, 158, 11, 0.34)';
    for (let x = cell / 2; x < width; x += cell) {
      ctx.beginPath();
      ctx.arc(x, 17, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bottom Rose Gold trim rule
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.lineTo(width, 34);
    ctx.stroke();

    ctx.restore();
  }

  _drawInlaidFloor(ctx, width, height, horizonY) {
    const cx = width / 2;
    const floorH = height - horizonY;

    const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    floorGrad.addColorStop(0, '#160920');
    floorGrad.addColorStop(0.4, '#100618');
    floorGrad.addColorStop(1, '#07030b');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, horizonY, width, floorH);

    // Perspective flagstone grid
    ctx.save();
    ctx.strokeStyle = 'rgba(165, 98, 219, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();

    const rays = 14;
    for (let i = -rays; i <= rays; i += 1) {
      ctx.moveTo(cx + i * 54, horizonY);
      ctx.lineTo(cx + i * 175, height);
    }

    const rows = 5;
    for (let r = 1; r <= rows; r += 1) {
      const t = (r / rows) ** 1.65;
      const y = horizonY + floorH * t;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Perspective geometric octagram / mandala inlaid into the obsidian floor
    const floorCenterY = horizonY + floorH * 0.56;
    ctx.translate(cx, floorCenterY);
    ctx.scale(1, 0.3);

    for (const [r, color, lw] of [
      [270, 'rgba(222, 156, 154, 0.24)', 2.2],
      [246, 'rgba(245, 158, 11, 0.2)', 1.5],
      [172, 'rgba(165, 98, 219, 0.28)', 2],
    ]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Interlocking geometric squares (octagram star)
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.2)';
    ctx.lineWidth = 1.8;
    for (const rot of [0, Math.PI / 4]) {
      ctx.save();
      ctx.rotate(rot);
      ctx.strokeRect(-168, -168, 336, 336);
      ctx.restore();
    }

    ctx.restore();

    // Horizon molding line
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();
  }

  _paintGlow(ctx, cx, cy, radius, color) {
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }
}
