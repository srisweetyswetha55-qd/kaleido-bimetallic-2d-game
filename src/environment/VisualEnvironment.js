import { ClockworkRenderer } from './ClockworkRenderer.js';
import { GothicDetailsRenderer } from './GothicDetailsRenderer.js';
import { LightingRenderer } from './LightingRenderer.js';
import { StainedGlassRenderer } from './StainedGlassRenderer.js';

/**
 * Orchestrates the complete layered visual environment for Kaleido Bimetallic:
 * 1. Deep Dark Plum gothic vault & colonnade (offscreen-baked)
 * 2. Live animated Amber & Rose Gold mechanical clockwork
 * 3. Stained-glass rose windows, geometric patterns & gothic pillars (offscreen-baked)
 * 4. Volumetric lighting, sconces, drifting motes & depth shadows
 */
export class VisualEnvironment {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;

    this.gothic = new GothicDetailsRenderer(config);
    this.stainedGlass = new StainedGlassRenderer(config);
    this.clockwork = new ClockworkRenderer(config);
    this.lighting = new LightingRenderer(config);

    this.backLayer = this._bakeLayer((ctx) => {
      this.gothic.renderBackdropArchitecture(ctx);
    });

    this.architectureLayer = this._bakeLayer((ctx) => {
      this.stainedGlass.renderStatic(ctx);
      this.gothic.renderForegroundArchitecture(ctx);
    });
  }

  /** @param {number} dt */
  update(dt) {
    this.time += dt;
    this.clockwork.update(dt);
    this.lighting.update(dt);
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { width, height } = this.config;

    ctx.drawImage(this.backLayer, 0, 0, width, height);
    this.clockwork.render(ctx);
    ctx.drawImage(this.architectureLayer, 0, 0, width, height);

    this.stainedGlass.renderLuminance(ctx, this.time);
    this.lighting.render(ctx);
    this._drawSafeStageFrame(ctx);
  }

  _bakeLayer(drawFn) {
    const { width, height } = this.config;
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const ctx = offscreen.getContext('2d');
    if (ctx) {
      drawFn(ctx);
    }
    return offscreen;
  }

  _drawSafeStageFrame(ctx) {
    const { safeArea } = this.config.layout;
    const len = 18;

    const corners = [
      { x: safeArea.x, y: safeArea.y, dx: 1, dy: 1, color: 'rgba(222, 156, 154, 0.42)' },
      { x: safeArea.x + safeArea.width, y: safeArea.y, dx: -1, dy: 1, color: 'rgba(245, 158, 11, 0.42)' },
      { x: safeArea.x, y: safeArea.y + safeArea.height, dx: 1, dy: -1, color: 'rgba(245, 158, 11, 0.42)' },
      { x: safeArea.x + safeArea.width, y: safeArea.y + safeArea.height, dx: -1, dy: -1, color: 'rgba(222, 156, 154, 0.42)' },
    ];

    ctx.save();
    ctx.lineWidth = 1.5;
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
