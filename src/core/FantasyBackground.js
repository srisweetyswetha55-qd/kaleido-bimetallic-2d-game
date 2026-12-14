/**
 * Layered dark fantasy backdrop for the 1280x720 logical 2D canvas.
 * Static layers (sky, citadel silhouettes, stone floor, vignette) are baked
 * once to an offscreen canvas; animated astrolabe rings and embers run live.
 */
export class FantasyBackground {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;
    this.staticLayer = this._bakeStaticLayer();
    this.motes = this._createMotes(42);
  }

  /** @param {number} dt */
  update(dt) {
    this.time += dt;

    const { width, height } = this.config;
    for (const mote of this.motes) {
      mote.y -= mote.speedY * dt;
      mote.x += Math.sin(this.time * mote.swayFreq + mote.phase) * mote.swayAmp * dt;

      if (mote.y < -12) {
        mote.y = height + 12;
        mote.x = ((mote.x % width) + width) % width;
      }
    }
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    ctx.drawImage(this.staticLayer, 0, 0, this.config.width, this.config.height);
    this._drawAstrolabe(ctx);
    this._drawMotes(ctx);
    this._drawSafeStageFrame(ctx);
  }

  _bakeStaticLayer() {
    const { width, height, palette } = this.config;
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return offscreen;

    const horizonY = Math.round(height * 0.68);

    // 1. Deep nocturnal dark fantasy sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, palette.skyTop);
    skyGrad.addColorStop(0.58, palette.skyMid);
    skyGrad.addColorStop(1, palette.skyHorizon);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY);

    // 2. Arcane twilight haze & bimetallic horizon glows
    this._paintRadialGlow(ctx, width * 0.5, height * 0.36, 460, palette.arcaneMist);
    this._paintRadialGlow(ctx, width * 0.22, horizonY, 320, 'rgba(217, 119, 69, 0.11)');
    this._paintRadialGlow(ctx, width * 0.78, horizonY, 320, 'rgba(110, 196, 232, 0.09)');

    // 3. Distant faint starlight
    this._drawStars(ctx, width, horizonY);

    // 4. Layered gothic citadel & ruined spire silhouettes
    this._drawCitadelLayer(ctx, width, horizonY, palette.citadelFar, 1);
    this._drawCitadelLayer(ctx, width, horizonY + 12, palette.citadelNear, 0.68);

    // 5. Obsidian stone arena floor below horizon
    const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    floorGrad.addColorStop(0, palette.groundTop);
    floorGrad.addColorStop(1, palette.groundBottom);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    this._drawPerspectiveFloorLines(ctx, width, height, horizonY, palette.grid);

    // Horizon seam glow
    ctx.strokeStyle = 'rgba(147, 161, 184, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();

    // 6. Outer stage vignette
    const vignette = ctx.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.28,
      width / 2,
      height / 2,
      width * 0.72
    );
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(3, 4, 8, 0.72)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    return offscreen;
  }

  _paintRadialGlow(ctx, cx, cy, radius, color) {
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }

  _drawStars(ctx, width, horizonY) {
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 85; i += 1) {
      const x = nextRand() * width;
      const y = nextRand() * (horizonY * 0.85);
      const r = 0.6 + nextRand() * 1.1;
      const alpha = 0.14 + nextRand() * 0.35;
      ctx.fillStyle = i % 5 === 0
        ? `rgba(217, 169, 120, ${alpha})`
        : `rgba(210, 224, 248, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawCitadelLayer(ctx, width, baseY, color, scale) {
    // Stylized gothic spires and ruined forge battlements across the horizon
    const skyline = [
      [0.0, 48], [0.05, 72], [0.07, 138], [0.09, 70], [0.13, 56],
      [0.17, 112], [0.185, 165], [0.2, 112], [0.24, 62], [0.3, 44],
      [0.35, 88], [0.37, 128], [0.39, 86], [0.45, 52], [0.5, 42],
      [0.56, 68], [0.6, 116], [0.615, 174], [0.63, 116], [0.68, 58],
      [0.74, 82], [0.76, 134], [0.78, 76], [0.84, 54], [0.89, 108],
      [0.91, 152], [0.93, 98], [0.97, 64], [1.0, 50],
    ];

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (const [nx, h] of skyline) {
      ctx.lineTo(nx * width, baseY - h * scale);
    }
    ctx.lineTo(width, baseY);
    ctx.closePath();
    ctx.fill();
  }

  _drawPerspectiveFloorLines(ctx, width, height, horizonY, color) {
    const cx = width / 2;
    const floorHeight = height - horizonY;

    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();

    // Radiating perspective flagstones
    const rays = 14;
    for (let i = -rays; i <= rays; i += 1) {
      const topX = cx + i * 52;
      const bottomX = cx + i * 165;
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(bottomX, height);
    }

    // Horizontal depth intervals
    const rows = 5;
    for (let r = 1; r <= rows; r += 1) {
      const t = (r / rows) ** 1.65;
      const y = horizonY + floorHeight * t;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }

    ctx.stroke();
  }

  _drawAstrolabe(ctx) {
    const { center } = this.config;
    const cx = center.x;
    const cy = center.y - 24;

    ctx.save();
    ctx.translate(cx, cy);

    // Subtle outer bimetallic rune ring
    ctx.save();
    ctx.rotate(this.time * 0.06);
    ctx.strokeStyle = 'rgba(217, 119, 69, 0.11)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 238, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 230, Math.sin(a) * 230);
      ctx.lineTo(Math.cos(a) * 246, Math.sin(a) * 246);
      ctx.stroke();
    }
    ctx.restore();

    // Inner counter-rotating steel astrolabe ring
    ctx.save();
    ctx.rotate(-this.time * 0.09);
    ctx.strokeStyle = 'rgba(110, 196, 232, 0.1)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([12, 16]);
    ctx.beginPath();
    ctx.arc(0, 0, 178, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.restore();
  }

  _createMotes(count) {
    const { width, height } = this.config;
    const motes = [];
    for (let i = 0; i < count; i += 1) {
      const isCopper = i % 2 === 0;
      motes.push({
        x: ((i * 97) % width) + (i % 7) * 5,
        y: (i * 53) % height,
        radius: 1 + (i % 3) * 0.65,
        speedY: 10 + (i % 5) * 4.5,
        swayAmp: 6 + (i % 4) * 3,
        swayFreq: 0.7 + (i % 5) * 0.2,
        phase: i * 0.85,
        alpha: 0.18 + (i % 4) * 0.1,
        isCopper,
      });
    }
    return motes;
  }

  _drawMotes(ctx) {
    for (const mote of this.motes) {
      const flicker = 0.75 + 0.25 * Math.sin(this.time * 2 + mote.phase);
      const alpha = mote.alpha * flicker;
      ctx.fillStyle = mote.isCopper
        ? `rgba(217, 119, 69, ${alpha})`
        : `rgba(110, 196, 232, ${alpha})`;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawSafeStageFrame(ctx) {
    const { safeArea } = this.config.layout;
    const len = 18;

    ctx.save();
    ctx.lineWidth = 1.5;

    // Top-left & bottom-right warm copper brackets; top-right & bottom-left cool steel
    const corners = [
      { x: safeArea.x, y: safeArea.y, dx: 1, dy: 1, color: 'rgba(217, 119, 69, 0.36)' },
      { x: safeArea.x + safeArea.width, y: safeArea.y, dx: -1, dy: 1, color: 'rgba(110, 196, 232, 0.36)' },
      { x: safeArea.x, y: safeArea.y + safeArea.height, dx: 1, dy: -1, color: 'rgba(110, 196, 232, 0.36)' },
      { x: safeArea.x + safeArea.width, y: safeArea.y + safeArea.height, dx: -1, dy: -1, color: 'rgba(217, 119, 69, 0.36)' },
    ];

    for (const c of corners) {
      ctx.strokeStyle = c.color;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y + c.dy * len);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(c.x + c.dx * len, c.y);
      ctx.stroke();
    }

    ctx.restore();
  }
}
