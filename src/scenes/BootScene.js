/**
 * Initial starter scene verifying the 2D canvas, game loop, and input pipeline.
 */
export class BootScene {
  constructor() {
    this.angle = 0;
    this.fps = 0;
  }

  enter() {
    this.angle = 0;
  }

  update(dt, _context, stats) {
    this.angle += dt * 0.65;
    this.fps = stats ? stats.fps : 0;
  }

  render(ctx, context) {
    const { width, height, palette, title, version } = context.config;
    const { pointer } = context.input;

    // Clear frame
    ctx.fillStyle = palette.background;
    ctx.fillRect(0, 0, width, height);

    this._drawGrid(ctx, width, height, palette.grid);
    this._drawBimetallicEmblem(ctx, width / 2, height / 2 - 20, palette);
    this._drawOverlayText(ctx, width, height, palette, title, version, pointer);
  }

  _drawGrid(ctx, width, height, color) {
    const spacing = 48;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let x = spacing; x < width; x += spacing) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = spacing; y < height; y += spacing) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }

    ctx.stroke();
  }

  _drawBimetallicEmblem(ctx, cx, cy, palette) {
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

  _drawOverlayText(ctx, width, height, palette, title, version, pointer) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = palette.textPrimary;
    ctx.font = '700 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(title.toUpperCase(), width / 2, height / 2 + 125);

    ctx.fillStyle = palette.textMuted;
    ctx.font = '500 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `v${version}  •  2D Canvas Engine Ready (${width}×${height})`,
      width / 2,
      height / 2 + 162
    );

    // Subtle diagnostic corner readout
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.textMuted;
    const px = Math.round(pointer.x);
    const py = Math.round(pointer.y);
    ctx.fillText(`FPS: ${this.fps}  |  Pointer: ${px}, ${py}`, 18, 16);
  }
}
