import { VisualEnvironment } from '../environment/VisualEnvironment.js';

/**
 * Active Sanctuary stage scene entered when clicking Play from the Main Menu.
 * Prepared for Phase 5+ gameplay entities while maintaining the live visual environment.
 */
export class PlayScene {
  constructor() {
    this.time = 0;
    this.fps = 0;
    this.environment = null;
  }

  enter(context) {
    this.time = 0;
    this.environment = context.environment || new VisualEnvironment(context.config);
  }

  update(dt, context, stats) {
    this.time += dt;
    this.fps = stats ? stats.fps : 0;

    const settings = context.settings;
    const envOptions = settings
      ? {
          clockworkMotion: settings.get('clockworkMotion'),
          ambientFx: settings.get('ambientFx'),
        }
      : undefined;

    if (this.environment) {
      this.environment.update(dt, envOptions);
    }
  }

  render(ctx, context) {
    const { width, height, palette, layout } = context.config;
    const { pointer } = context.input;
    const settings = context.settings;
    const envOptions = settings
      ? { ambientFx: settings.get('ambientFx') }
      : undefined;

    if (this.environment) {
      this.environment.render(ctx, envOptions);
    } else {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);
    }

    // Subtle pointer aim reticle in Rose Gold & Amber
    if (pointer.inside) {
      this._drawReticle(ctx, pointer.x, pointer.y, palette);
    }

    // Top-left minimal stage status
    const padX = layout.safeArea.x + 16;
    const padY = layout.safeArea.y + 12;
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.textMuted;
    ctx.fillText(`SANCTUARY STAGE  |  FPS: ${this.fps}  |  ESC: Menu`, padX, padY);
    ctx.restore();
  }

  _drawReticle(ctx, x, y, palette) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.time * 0.8);
    ctx.strokeStyle = palette.roseGold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = palette.amberBright;
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
