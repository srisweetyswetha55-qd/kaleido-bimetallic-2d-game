import { VisualEnvironment } from '../environment/VisualEnvironment.js';

/**
 * Active Sanctuary stage scene entered when clicking Play from the Main Menu.
 * Maintains live HUD telemetry (level, heat, stability, timer, objective, score).
 */
export class PlayScene {
  constructor() {
    this.time = 0;
    this.environment = null;
    this.hudState = this._createInitialHudState();
  }

  enter(context) {
    this.time = 0;
    this.hudState = this._createInitialHudState();
    this.environment = context.environment || new VisualEnvironment(context.config);

    if (context.hud) {
      context.hud.update(this.hudState);
    }
  }

  update(dt, context) {
    this.time += dt;
    this.hudState.elapsedSeconds += dt;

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

    if (context.hud) {
      context.hud.update(this.hudState);
    }
  }

  render(ctx, context) {
    const { width, height, palette } = context.config;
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
  }

  _createInitialHudState() {
    return {
      level: 1,
      objective: 'Align the Bimetallic Prisms (0/3)',
      elapsedSeconds: 0,
      score: 0,
      heat: 32,
      stability: 100,
    };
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
