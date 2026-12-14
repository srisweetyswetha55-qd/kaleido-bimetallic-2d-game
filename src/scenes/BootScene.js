import { FantasyBackground } from '../core/FantasyBackground.js';

/**
 * Initial stage scene showcasing the responsive dark fantasy 2D canvas setup.
 */
export class BootScene {
  constructor() {
    this.angle = 0;
    this.fps = 0;
    this.background = null;
  }

  enter(context) {
    this.angle = 0;
    this.background = new FantasyBackground(context.config);
  }

  update(dt, _context, stats) {
    this.angle += dt * 0.65;
    this.fps = stats ? stats.fps : 0;
    if (this.background) {
      this.background.update(dt);
    }
  }

  render(ctx, context) {
    const { width, height, palette, title, version, layout } = context.config;
    const { pointer } = context.input;

    if (this.background) {
      this.background.render(ctx);
    } else {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);
    }

    this._drawBimetallicEmblem(ctx, layout.center.x, layout.center.y - 24, palette);
    this._drawOverlayText(ctx, width, height, palette, title, version, pointer, layout);
  }

  _drawBimetallicEmblem(ctx, cx, cy, palette) {
    // Soft ambient forge/frost halo behind emblem
    const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, 120);
    halo.addColorStop(0, 'rgba(110, 196, 232, 0.14)');
    halo.addColorStop(0.55, 'rgba(217, 119, 69, 0.08)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 120, 0, Math.PI * 2);
    ctx.fill();

    // Outer copper arcs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.angle);
    ctx.strokeStyle = palette.copper;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    for (let i = 0; i < 4; i += 1) {
      const start = (i * Math.PI) / 2 + 0.2;
      const end = start + Math.PI / 2 - 0.4;
      ctx.beginPath();
      ctx.arc(0, 0, 86, start, end);
      ctx.stroke();
    }
    ctx.restore();

    // Inner counter-rotating steel arcs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-this.angle * 1.4);
    ctx.strokeStyle = palette.steel;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    for (let i = 0; i < 6; i += 1) {
      const start = (i * Math.PI) / 3 + 0.14;
      const end = start + Math.PI / 3 - 0.28;
      ctx.beginPath();
      ctx.arc(0, 0, 58, start, end);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawOverlayText(ctx, width, height, palette, title, version, pointer, layout) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = palette.textPrimary;
    ctx.font = '700 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(title.toUpperCase(), layout.center.x, layout.center.y + 122);

    ctx.fillStyle = palette.textMuted;
    ctx.font = '500 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `v${version}  •  Dark Fantasy 2D Stage Ready (${width}×${height})`,
      layout.center.x,
      layout.center.y + 158
    );

    // Corner telemetry inside safe-area bounds
    const padX = layout.safeArea.x + 12;
    const padY = layout.safeArea.y + 10;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.textMuted;
    const px = Math.round(pointer.x);
    const py = Math.round(pointer.y);
    ctx.fillText(`FPS: ${this.fps}  |  Pointer: ${px}, ${py}`, padX, padY);
  }
}
