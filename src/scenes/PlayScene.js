import { PlayerShard } from '../entities/PlayerShard.js';
import { VisualEnvironment } from '../environment/VisualEnvironment.js';
import { SymmetrySystem } from '../gameplay/SymmetrySystem.js';

/**
 * Active Sanctuary stage scene entered when clicking Play from the Main Menu.
 * Integrates PlayerShard controls, SymmetrySystem puzzle alignment, and live HUD telemetry.
 */
export class PlayScene {
  constructor() {
    this.time = 0;
    this.environment = null;
    this.player = null;
    this.symmetry = null;
    this.hudState = this._createInitialHudState();
  }

  enter(context) {
    this.time = 0;
    this.hudState = this._createInitialHudState();
    this.environment = context.environment || new VisualEnvironment(context.config);
    this.player = new PlayerShard(context.config);
    this.symmetry = new SymmetrySystem(context.config);

    if (context.input) {
      context.input.reset();
    }
    if (context.hud) {
      context.hud.update(this.hudState);
    }
  }

  exit(context) {
    if (context.input) {
      context.input.reset();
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

    let symResult = null;
    if (this.symmetry && this.player && context.input) {
      symResult = this.symmetry.update(dt, context.input, this.player);
      const playerEvents = this.player.update(dt, context.input, symResult);

      if (playerEvents.pulsed) {
        this.hudState.heat = Math.min(100, this.hudState.heat + 12);
      }

      this.hudState.heat = Math.min(100, this.hudState.heat + symResult.heatDelta);
      this.hudState.score += symResult.scoreDelta;
      this.hudState.stability = Math.min(100, this.hudState.stability + symResult.stabilityDelta);
      this.hudState.level = this.symmetry.level;
      this.hudState.objective = `Align the Bimetallic Prisms (${symResult.alignedCount}/${symResult.totalCount})`;
    }

    // Gradually cool thermal heat toward sanctuary baseline (32%)
    const baselineHeat = 32;
    this.hudState.heat += (baselineHeat - this.hudState.heat) * Math.min(1, dt * 1.1);

    if (context.hud) {
      context.hud.update(this.hudState);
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

    this._drawArenaBounds(ctx, layout.arena);

    if (this.symmetry) {
      this.symmetry.render(ctx, this.player, context.assets);
    }

    if (this.player) {
      this.player.render(ctx, context.assets);
    }

    if (pointer.inside) {
      this._drawReticle(ctx, pointer.x, pointer.y, palette);
    }

    this._drawControlsHint(ctx, width, height, palette);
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

  _drawArenaBounds(ctx, arena) {
    ctx.save();
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(
      arena.left,
      arena.top,
      arena.right - arena.left,
      arena.bottom - arena.top
    );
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

  _drawControlsHint(ctx, width, height, palette) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = '500 12px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = palette.textMuted;
    ctx.globalAlpha = 0.78;
    ctx.fillText(
      'Click Shard / Wheel: Rotate  •  WASD / Arrows: Move  •  Space / Q / E near Shard: Align',
      width / 2,
      height - 24
    );
    ctx.restore();
  }
}
