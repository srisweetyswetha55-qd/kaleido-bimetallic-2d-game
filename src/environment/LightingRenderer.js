/**
 * Renders atmospheric lighting, stained-glass light shafts, pillar braziers,
 * drifting warm motes, and depth shadows using Dark Plum, Royal Amethyst, Amber, and Rose Gold.
 */
export class LightingRenderer {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;
    this.motes = this._createMotes(44);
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
    this._drawStainedGlassBeams(ctx);
    this._drawPillarSconces(ctx);
    this._drawDustMotes(ctx);
    this._drawDepthVignette(ctx);
  }

  _drawStainedGlassBeams(ctx) {
    const { width, height } = this.config;
    const cx = width / 2;
    const shimmer = 0.88 + 0.12 * Math.sin(this.time * 1.1);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Central Amber & Royal Amethyst volumetric shafts from the rose window
    this._drawLightBeam(
      ctx,
      cx - 80,
      250,
      cx - 260,
      height,
      140,
      360,
      `rgba(165, 98, 219, ${0.075 * shimmer})`
    );
    this._drawLightBeam(
      ctx,
      cx,
      255,
      cx,
      height,
      160,
      340,
      `rgba(245, 158, 11, ${0.075 * shimmer})`
    );
    this._drawLightBeam(
      ctx,
      cx + 80,
      250,
      cx + 260,
      height,
      140,
      360,
      `rgba(222, 156, 154, ${0.065 * shimmer})`
    );

    // Side lancet beams
    this._drawLightBeam(
      ctx,
      185,
      320,
      290,
      height,
      68,
      210,
      `rgba(165, 98, 219, ${0.055 * shimmer})`
    );
    this._drawLightBeam(
      ctx,
      width - 185,
      320,
      width - 290,
      height,
      68,
      210,
      `rgba(245, 158, 11, ${0.05 * shimmer})`
    );

    // Warm stained-glass reflection pool on the inlaid arena floor
    const floorGlow = ctx.createRadialGradient(cx, height * 0.82, 20, cx, height * 0.82, 340);
    floorGlow.addColorStop(0, `rgba(245, 158, 11, ${0.09 * shimmer})`);
    floorGlow.addColorStop(0.5, `rgba(126, 61, 179, ${0.08 * shimmer})`);
    floorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = floorGlow;
    ctx.beginPath();
    ctx.ellipse(cx, height * 0.82, 340, 96, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawLightBeam(ctx, xTop, yTop, xBot, yBot, topHalfW, botHalfW, color) {
    const grad = ctx.createLinearGradient(xTop, yTop, xBot, yBot);
    grad.addColorStop(0, color);
    grad.addColorStop(0.65, color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(xTop - topHalfW * 0.5, yTop);
    ctx.lineTo(xTop + topHalfW * 0.5, yTop);
    ctx.lineTo(xBot + botHalfW * 0.5, yBot);
    ctx.lineTo(xBot - botHalfW * 0.5, yBot);
    ctx.closePath();
    ctx.fill();
  }

  _drawPillarSconces(ctx) {
    const { width } = this.config;
    const sconces = [
      { x: 336, y: 378, phase: 0 },
      { x: width - 336, y: 378, phase: 2.1 },
    ];

    for (const s of sconces) {
      const flicker = 0.86 + 0.14 * Math.sin(this.time * 6.5 + s.phase)
        + 0.06 * Math.cos(this.time * 11 + s.phase);

      // Amber sconce bracket
      ctx.save();
      ctx.fillStyle = '#2d132f';
      ctx.strokeStyle = 'rgba(222, 156, 154, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(s.x - 10, s.y);
      ctx.lineTo(s.x + 10, s.y);
      ctx.lineTo(s.x + 6, s.y + 14);
      ctx.lineTo(s.x - 6, s.y + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Warm Amber flame & ambient radial glow
      ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(s.x, s.y - 6, 2, s.x, s.y - 6, 78 * flicker);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.65)');
      glow.addColorStop(0.28, 'rgba(245, 158, 11, 0.28)');
      glow.addColorStop(0.65, 'rgba(222, 156, 154, 0.08)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(s.x, s.y - 6, 78 * flicker, 0, Math.PI * 2);
      ctx.fill();

      // Flame core teardrop
      ctx.fillStyle = 'rgba(253, 230, 138, 0.92)';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - 16 * flicker);
      ctx.quadraticCurveTo(s.x + 6, s.y - 4, s.x, s.y);
      ctx.quadraticCurveTo(s.x - 6, s.y - 4, s.x, s.y - 16 * flicker);
      ctx.fill();
      ctx.restore();
    }
  }

  _createMotes(count) {
    const { width, height } = this.config;
    const motes = [];
    for (let i = 0; i < count; i += 1) {
      const palettePick = i % 3;
      motes.push({
        x: ((i * 103) % width) + (i % 7) * 4,
        y: (i * 49) % height,
        radius: 1.1 + (i % 3) * 0.6,
        speedY: 9 + (i % 5) * 4,
        swayAmp: 7 + (i % 4) * 3,
        swayFreq: 0.65 + (i % 5) * 0.18,
        phase: i * 0.9,
        alpha: 0.2 + (i % 4) * 0.1,
        tone: palettePick === 0 ? 'amber' : palettePick === 1 ? 'roseGold' : 'amethyst',
      });
    }
    return motes;
  }

  _drawDustMotes(ctx) {
    for (const mote of this.motes) {
      const flicker = 0.72 + 0.28 * Math.sin(this.time * 2.2 + mote.phase);
      const alpha = mote.alpha * flicker;

      if (mote.tone === 'amber') {
        ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
      } else if (mote.tone === 'roseGold') {
        ctx.fillStyle = `rgba(222, 156, 154, ${alpha})`;
      } else {
        ctx.fillStyle = `rgba(165, 98, 219, ${alpha})`;
      }

      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawDepthVignette(ctx) {
    const { width, height } = this.config;
    const vignette = ctx.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.3,
      width / 2,
      height / 2,
      width * 0.72
    );
    vignette.addColorStop(0, 'rgba(8, 3, 12, 0)');
    vignette.addColorStop(0.75, 'rgba(8, 3, 12, 0.35)');
    vignette.addColorStop(1, 'rgba(5, 2, 8, 0.76)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }
}
