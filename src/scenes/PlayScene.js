import { CrystalPayload } from '../entities/CrystalPayload.js';
import { PlayerShard } from '../entities/PlayerShard.js';
import { VisualEnvironment } from '../environment/VisualEnvironment.js';
import { BimetallicSystem } from '../gameplay/BimetallicSystem.js';
import { CircuitLatchSystem } from '../gameplay/CircuitLatchSystem.js';
import { HeatThresholdSystem } from '../gameplay/HeatThresholdSystem.js';
import { SymmetrySystem } from '../gameplay/SymmetrySystem.js';
import { TiltingBeamSystem } from '../gameplay/TiltingBeamSystem.js';
import { CollisionSystem } from '../physics/CollisionSystem.js';

/**
 * Active Sanctuary stage scene entered when clicking Play from the Main Menu.
 * Integrates PlayerShard controls, SymmetrySystem, BimetallicSystem,
 * HeatThresholdSystem, CircuitLatchSystem, TiltingBeamSystem, CrystalPayload,
 * CollisionSystem, and real-time HUD telemetry.
 */
export class PlayScene {
  constructor() {
    this.time = 0;
    this.environment = null;
    this.player = null;
    this.symmetry = null;
    this.bimetallic = null;
    this.heatSystem = null;
    this.circuitSystem = null;
    this.beam = null;
    this.payload = null;
    this.collisions = null;
    this.hudState = this._createInitialHudState();
  }

  enter(context) {
    this.time = 0;
    this.hudState = this._createInitialHudState();
    this.environment = context.environment || new VisualEnvironment(context.config);
    this.player = new PlayerShard(context.config);
    this.symmetry = new SymmetrySystem(context.config);
    this.bimetallic = new BimetallicSystem(context.config);
    this.bimetallic.syncWithShards(this.symmetry.shards);
    this.heatSystem = new HeatThresholdSystem(context.config, this.hudState.heat);
    this.circuitSystem = new CircuitLatchSystem(context.config);
    this.circuitSystem.syncWithActuators(this.bimetallic.actuators);
    this.beam = new TiltingBeamSystem(context.config);
    this.payload = new CrystalPayload(context.config);
    this.collisions = new CollisionSystem(context.config);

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

    if (this.symmetry && this.player && context.input) {
      // Allow reforging the fragile crystal payload if fractured
      if (
        this.payload &&
        this.payload.isFractured &&
        (context.input.wasKeyPressed('Space') || context.input.wasKeyPressed('KeyR'))
      ) {
        this.payload.reset();
        if (this.beam) this.beam.reset();
        this.hudState.heat = context.config.bimetallic.referenceTemp;
        this.hudState.stability = this.payload.stability;
      }

      const symResult = this.symmetry.update(dt, context.input, this.player);
      const playerEvents = this.player.update(dt, context.input, symResult);

      if (playerEvents.pulsed) {
        const polarityShift = this.player.polarity === 'amber' ? 12 : -12;
        this.hudState.heat = Math.max(0, Math.min(100, this.hudState.heat + polarityShift));
      }

      this.hudState.heat = Math.min(100, this.hudState.heat + symResult.heatDelta);
      this.hudState.score += symResult.scoreDelta;
      this.hudState.level = this.symmetry.level;

      // Gentle ambient thermal drift toward reference temperature when not manually calibrating
      const manualAdjusting = context.input.isKeyDown('KeyZ') || context.input.isKeyDown('KeyX');
      if (!manualAdjusting) {
        const refTemp = context.config.bimetallic.referenceTemp;
        this.hudState.heat += (refTemp - this.hudState.heat) * Math.min(1, dt * 0.32);
      }

      if (this.bimetallic) {
        const bimResult = this.bimetallic.update(
          dt,
          context.input,
          this.player,
          this.symmetry.shards,
          this.hudState.heat
        );
        this.hudState.heat = bimResult.heatOutput;
        this.hudState.score += bimResult.scoreBonus;
      }

      let heatResult = null;
      if (this.heatSystem) {
        heatResult = this.heatSystem.update(dt, this.hudState.heat);
        this.hudState.heat = heatResult.temperature;
        this.hudState.heatTierId = heatResult.tierId;
        this.hudState.heatTierLabel = heatResult.tierLabel;
        this.hudState.heatTrend = heatResult.trend;
      }

      let circuitRes = null;
      let latchSummary = '';
      if (this.circuitSystem && this.bimetallic) {
        circuitRes = this.circuitSystem.update(
          dt,
          context.input,
          this.player,
          this.bimetallic.actuators,
          heatResult
        );
        this.hudState.score += circuitRes.scoreDelta;
        latchSummary = circuitRes.failedCount > 0
          ? ' • Circuit Fault!'
          : ` • Latches (${circuitRes.latchedCount}/${circuitRes.totalCount})`;
      }

      if (this.beam) {
        this.beam.update(dt, {
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          payload: this.payload,
          player: this.player,
          heatTierId: heatResult ? heatResult.tierId : 'temperate',
        });
      }

      if (this.payload) {
        const externalStabilityDelta =
          symResult.stabilityDelta +
          (heatResult ? heatResult.stabilityDelta : 0) +
          (circuitRes ? circuitRes.stabilityDelta : 0);

        const payloadRes = this.payload.update(dt, {
          beam: this.beam,
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          player: this.player,
          heatTierId: heatResult ? heatResult.tierId : 'temperate',
          externalStabilityDelta,
          playerPulsed: playerEvents.pulsed,
        });
        this.hudState.stability = payloadRes.stability;
      }

      // Unified collision detection & solid-structure separation
      if (this.collisions) {
        this.collisions.update(dt, {
          player: this.player,
          shards: this.symmetry.shards,
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          beam: this.beam,
          payload: this.payload,
        });
      }

      this.hudState.objective = `Prisms (${symResult.alignedCount}/${symResult.totalCount})${latchSummary}`;
    }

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

    if (this.heatSystem) {
      this.heatSystem.render(ctx);
    }

    if (this.circuitSystem) {
      this.circuitSystem.render(ctx);
    }

    if (this.bimetallic) {
      this.bimetallic.render(ctx);
    }

    if (this.symmetry) {
      this.symmetry.render(ctx, this.player, context.assets);
    }

    if (this.beam) {
      this.beam.render(ctx);
    }

    if (this.payload) {
      this.payload.render(ctx, !this.beam);
    }

    if (this.player) {
      this.player.render(ctx, context.assets);
    }

    if (this.collisions) {
      this.collisions.render(ctx);
    }

    if (pointer.inside) {
      this._drawReticle(ctx, pointer.x, pointer.y, palette);
    }

    this._drawControlsHint(ctx, width, height, palette);
  }

  _createInitialHudState() {
    return {
      level: 1,
      objective: 'Prisms (0/3) • Latches (0/3)',
      elapsedSeconds: 0,
      score: 0,
      heat: 32,
      heatTierId: 'temperate',
      heatTierLabel: 'TEMPERATE',
      heatTrend: 'steady',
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
    ctx.font = '500 11.5px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = palette.textMuted;
    ctx.globalAlpha = 0.78;
    ctx.fillText(
      'Click Shard / Wheel: Rotate  •  WASD: Move  •  Z / X: Cool / Heat Strips  •  Space: Pulse',
      width / 2,
      height - 24
    );
    ctx.restore();
  }
}
