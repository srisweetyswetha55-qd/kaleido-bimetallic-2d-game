import { VisualEnvironment } from '../environment/VisualEnvironment.js';

/**
 * Initial stage scene presenting the layered dark fantasy visual environment
 * in Royal Amethyst, Dark Plum, Amber, and Rose Gold.
 */
export class BootScene {
  constructor() {
    this.angle = 0;
    this.fps = 0;
    this.environment = null;
  }

  enter(context) {
    this.angle = 0;
    this.environment = new VisualEnvironment(context.config);
  }

  update(dt, _context, stats) {
    this.angle += dt * 0.55;
    this.fps = stats ? stats.fps : 0;
    if (this.environment) {
      this.environment.update(dt);
    }
  }

  render(ctx, context) {
    const { width, height, palette, title, version, layout } = context.config;
    const { pointer } = context.input;

    if (this.environment) {
      this.environment.render(ctx);
    } else {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);
    }

    this._drawBimetallicEmblem(ctx, layout.center.x, layout.center.y - 92, palette);
    this._drawOverlayText(ctx, width, height, palette, title, version, pointer, layout);
  }

  _drawBimetallicEmblem(ctx, cx, cy, palette) {
    // Outer Rose Gold bimetallic arcs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.angle);
    ctx.strokeStyle = palette.roseGold;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';

    for (let i = 0; i < 4; i += 1) {
      const start = (i * Math.PI) / 2 + 0.24;
      const end = start + Math.PI / 2 - 0.48;
      ctx.beginPath();
      ctx.arc(0, 0, 56, start, end);
      ctx.stroke();
    }
    ctx.restore();

    // Inner counter-rotating Amber arcs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-this.angle * 1.35);
    ctx.strokeStyle = palette.amber;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    for (let i = 0; i < 6; i += 1) {
      const start = (i * Math.PI) / 3 + 0.16;
      const end = start + Math.PI / 3 - 0.32;
      ctx.beginPath();
      ctx.arc(0, 0, 36, start, end);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawOverlayText(ctx, width, height, palette, title, version, pointer, layout) {
    const titleY = layout.center.y + 178;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Soft Dark Plum backing shadow for crisp title legibility over floor inlay
    ctx.shadowColor = 'rgba(8, 3, 12, 0.9)';
    ctx.shadowBlur = 14;

    ctx.fillStyle = palette.textPrimary;
    ctx.font = '700 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(title.toUpperCase(), layout.center.x, titleY);

    ctx.fillStyle = palette.roseGoldLight;
    ctx.font = '500 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `v${version}  •  Sanctuary Visual Environment (${width}×${height})`,
      layout.center.x,
      titleY + 34
    );
    ctx.restore();

    // Telemetry inside top-left safe area
    const padX = layout.safeArea.x + 16;
    const padY = layout.safeArea.y + 12;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.textMuted;
    const px = Math.round(pointer.x);
    const py = Math.round(pointer.y);
    ctx.fillText(`FPS: ${this.fps}  |  Pointer: ${px}, ${py}`, padX, padY);
  }
}
