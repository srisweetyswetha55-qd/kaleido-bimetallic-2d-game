import { CrystalPayload } from '../entities/CrystalPayload.js';
import { PlayerShard } from '../entities/PlayerShard.js';
import { EffectsSystem } from '../effects/EffectsSystem.js';
import { VisualEnvironment } from '../environment/VisualEnvironment.js';
import { BimetallicSystem } from '../gameplay/BimetallicSystem.js';
import { CircuitLatchSystem } from '../gameplay/CircuitLatchSystem.js';
import { HeatThresholdSystem } from '../gameplay/HeatThresholdSystem.js';
import { LevelManager } from '../gameplay/LevelManager.js';
import { SymmetrySystem } from '../gameplay/SymmetrySystem.js';
import { TiltingBeamSystem } from '../gameplay/TiltingBeamSystem.js';
import { CollisionSystem } from '../physics/CollisionSystem.js';

/**
 * Active Sanctuary stage scene entered when clicking Play from the Main Menu.
 * Manages Level 1 (Tutorial Vault), Level 2 (Dual Target Vault), audio, and visual FX.
 */
export class PlayScene {
  constructor() {
    this.time = 0;
    this.environment = null;
    this.effects = null;
    this.levels = null;
    this.player = null;
    this.symmetry = null;
    this.bimetallic = null;
    this.heatSystem = null;
    this.circuitSystem = null;
    this.beam = null;
    this.payload = null;
    this.collisions = null;
    this.ambientCrystalTimer = 0;
    this.barriers = [];
    this.hudState = this._createInitialHudState();
  }

  enter(context) {
    this.time = 0;
    this.ambientCrystalTimer = 0;
    this.environment = context.environment || new VisualEnvironment(context.config);
    this.effects = context.effects || new EffectsSystem(context.config);
    this.levels = new LevelManager();
    this.player = new PlayerShard(context.config);
    this.symmetry = new SymmetrySystem(context.config);
    this.bimetallic = new BimetallicSystem(context.config);
    this.heatSystem = new HeatThresholdSystem(context.config, context.config.bimetallic.referenceTemp);
    this.circuitSystem = new CircuitLatchSystem(context.config);
    this.beam = new TiltingBeamSystem(context.config);
    this.payload = new CrystalPayload(context.config);
    this.collisions = new CollisionSystem(context.config);

    this.hudState = this._createInitialHudState();
    this._setupLevel(1, context);

    if (context.input) {
      context.input.reset();
    }
    if (context.hud) {
      context.hud.hideLevelComplete();
      context.hud.setNextLevelHandler(() => this.advanceLevel(context));
      context.hud.update(this.hudState);
    }
  }

  exit(context) {
    if (context.input) {
      context.input.reset();
    }
    if (context.hud) {
      context.hud.hideLevelComplete();
    }
  }

  advanceLevel(context) {
    if (!this.levels || !this.levels.completed) return;
    if (this.effects) {
      this.effects.triggerTransition(0.5);
    }
    if (context.audio) {
      context.audio.playUiClick();
    }
    const nextLevel = this.levels.currentLevel + 1;
    this._setupLevel(nextLevel, context);
    if (context.hud) {
      context.hud.hideLevelComplete();
      context.hud.update(this.hudState);
    }
  }

  _setupLevel(levelNumber, context) {
    const spec = this.levels.startLevel(levelNumber);

    this.symmetry.loadLevel(levelNumber, spec);
    this.bimetallic.syncWithShards(
      this.symmetry.shards,
      spec.latchCount,
      spec.latchPresets,
      spec.contactWindow
    );
    this.circuitSystem.syncWithActuators(this.bimetallic.actuators);
    this.beam.reset();
    this.payload.reset();

    // Build split-lane stained-glass barriers for Level 2+ (leaving central fulcrum crossing open)
    if (spec.splitLanes) {
      const { arena, center } = context.config.layout;
      this.barriers = [
        { x1: center.x, y1: arena.top + 8, x2: center.x, y2: 248, halfWidth: 10 },
        { x1: center.x, y1: 482, x2: center.x, y2: arena.bottom - 8, halfWidth: 10 },
      ];
      this.player.x = center.x - 108;
      this.player.y = center.y + 72;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.moveTarget = null;
    } else {
      this.barriers = [];
    }

    this.hudState.level = levelNumber;
    this.hudState.heat = context.config.bimetallic.referenceTemp;
    this.hudState.stability = 100;
    this.hudState.objective = `${spec.name} • Prisms 0/${spec.shardCount} • Latches 0/${spec.latchCount}`;
    this.hudState.tutorialSteps = this.levels.evaluate(0, {
      alignedCount: 0,
      totalShards: spec.shardCount,
      latchedCount: 0,
      totalLatches: spec.latchCount,
      isCrystalBalanced: true,
      isCrystalFractured: false,
      heatTierId: 'temperate',
    }).steps;
  }

  update(dt, context) {
    this.time += dt;
    const audio = context.audio || null;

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
    if (this.effects) {
      this.effects.update(dt);
    }

    // Pause simulation while displaying level completion overlay
    if (this.levels && this.levels.completed) {
      if (this.symmetry) {
        this.symmetry.update(dt, context.input, this.player);
      }
      if (context.input && (context.input.wasKeyPressed('Enter') || context.input.wasKeyPressed('Space'))) {
        this.advanceLevel(context);
      }
      return;
    }

    this.hudState.elapsedSeconds += dt;

    if (this.symmetry && this.player && context.input) {
      const spec = this.levels.getLevelSpec(this.levels.currentLevel);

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
        if (audio) audio.playShardAligned();
        if (this.effects) {
          this.effects.spawnSuccessBurst(this.payload.x, this.payload.y, 'REFORGED');
        }
      }

      const symResult = this.symmetry.update(dt, context.input, this.player);
      const playerEvents = this.player.update(dt, context.input, symResult);

      // Shard rotation & alignment SFX + VFX
      for (const shard of symResult.rotatedShards) {
        if (audio) audio.playShardRotate();
        if (this.effects) this.effects.spawnShardRotateFx(shard.x, shard.y, shard.angle);
      }
      for (const shard of symResult.alignedShards) {
        if (audio) audio.playShardAligned();
        if (this.effects) this.effects.spawnSuccessBurst(shard.x, shard.y);
      }

      if (playerEvents.rotated && this.effects) {
        this.effects.spawnShardRotateFx(this.player.x, this.player.y, this.player.angle);
      }

      if (playerEvents.pulsed) {
        const polarityShift = this.player.polarity === 'amber' ? 12 : -12;
        this.hudState.heat = Math.max(0, Math.min(100, this.hudState.heat + polarityShift));
        if (audio) audio.playPulse(this.player.polarity);
        if (this.effects) {
          this.effects.spawnCrystalParticles(this.player.x, this.player.y, this.player.polarity, 8);
        }
      }

      this.hudState.heat = Math.min(100, this.hudState.heat + symResult.heatDelta);
      this.hudState.score += symResult.scoreDelta;
      this.hudState.level = spec.level;

      // Ambient thermal drift toward reference temperature (faster in Level 2+)
      const manualAdjusting = context.input.isKeyDown('KeyZ') || context.input.isKeyDown('KeyX');
      if (!manualAdjusting) {
        const refTemp = context.config.bimetallic.referenceTemp;
        this.hudState.heat += (refTemp - this.hudState.heat) * Math.min(1, dt * spec.ambientDriftRate);
      }

      if (this.bimetallic) {
        const bimResult = this.bimetallic.update(
          dt,
          context.input,
          this.player,
          this.symmetry.shards,
          this.hudState.heat,
          {
            maxActuators: spec.latchCount,
            presets: spec.latchPresets,
            contactWindow: spec.contactWindow,
            splitLanes: spec.splitLanes,
          }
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

        if (heatResult.activatedTier && this.effects) {
          if (heatResult.activatedTier.id === 'overheat') {
            this.effects.triggerShake(3.5, 0.2);
          } else if (heatResult.activatedTier.id === 'harmonic') {
            this.effects.triggerSuccessScreenFlash(0.18);
          }
        }
      }

      let circuitRes = null;
      if (this.circuitSystem && this.bimetallic) {
        circuitRes = this.circuitSystem.update(
          dt,
          context.input,
          this.player,
          this.bimetallic.actuators,
          heatResult,
          spec.latchDuration
        );
        this.hudState.score += circuitRes.scoreDelta;

        for (const latch of circuitRes.newlyLatched) {
          if (audio) audio.playCircuitLatch();
          if (this.effects) this.effects.spawnCircuitSuccessFx(latch.socketX, latch.socketY);
        }
        for (const latch of circuitRes.newlyFailed) {
          if (audio) audio.playCircuitFault();
          if (this.effects) {
            this.effects.spawnCircuitFaultFx(latch.socketX, latch.socketY, latch.faultReason || 'FAULT');
          }
        }
      }

      if (this.beam) {
        this.beam.update(dt, {
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          payload: this.payload,
          player: this.player,
          heatTierId: heatResult ? heatResult.tierId : 'temperate',
          torqueScale: spec.beamTorqueScale,
        });
      }

      let payloadRes = null;
      if (this.payload) {
        const externalStabilityDelta =
          symResult.stabilityDelta +
          (heatResult ? heatResult.stabilityDelta : 0) +
          (circuitRes ? circuitRes.stabilityDelta : 0);

        payloadRes = this.payload.update(dt, {
          beam: this.beam,
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          player: this.player,
          heatTierId: heatResult ? heatResult.tierId : 'temperate',
          externalStabilityDelta,
          playerPulsed: playerEvents.pulsed,
        });
        this.hudState.stability = payloadRes.stability;

        // Crystal impact & ambient particle FX
        if (payloadRes.justImpacted || payloadRes.justFractured) {
          if (audio) audio.playCrystalImpact();
          if (this.effects) {
            this.effects.spawnCrystalParticles(this.payload.x, this.payload.y, 'amber', 10);
            this.effects.triggerShake(payloadRes.justFractured ? 7 : 3.5, 0.24);
          }
        }

        if (!payloadRes.isFractured && this.effects) {
          this.ambientCrystalTimer += dt;
          if (this.ambientCrystalTimer >= (payloadRes.isBalanced ? 0.35 : 0.14)) {
            this.ambientCrystalTimer = 0;
            this.effects.spawnCrystalParticles(
              this.payload.x,
              this.payload.y,
              payloadRes.isBalanced ? 'amethyst' : 'amber',
              1
            );
          }
        }
      }

      if (this.collisions) {
        this.collisions.update(dt, {
          player: this.player,
          shards: this.symmetry.shards,
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          barriers: this.barriers,
          beam: this.beam,
          payload: this.payload,
        });
      }

      // Evaluate level completion conditions
      const evalResult = this.levels.evaluate(dt, {
        alignedCount: symResult.alignedCount,
        totalShards: symResult.totalCount,
        latchedCount: circuitRes ? circuitRes.latchedCount : 0,
        totalLatches: circuitRes ? circuitRes.totalCount : spec.latchCount,
        isCrystalBalanced: payloadRes ? payloadRes.isBalanced : true,
        isCrystalFractured: payloadRes ? payloadRes.isFractured : false,
        heatTierId: heatResult ? heatResult.tierId : 'temperate',
      });

      this.hudState.objective = circuitRes && circuitRes.failedCount > 0
        ? 'Circuit Fault! Stabilize Heat'
        : evalResult.objectiveText;
      this.hudState.tutorialSteps = evalResult.steps;

      if (evalResult.justCompleted) {
        this.hudState.score += spec.completionBonus;
        this.symmetry.triggerHarmonyBurst();
        if (audio) audio.playLevelComplete();
        if (this.effects) {
          this.effects.triggerSuccessScreenFlash(0.42);
          this.effects.spawnSuccessBurst(this.symmetry.center.x, this.symmetry.center.y);
        }
        if (context.hud) {
          const scoreStr = Math.floor(this.hudState.score).toLocaleString('en-US');
          context.hud.showLevelComplete({
            title: `${spec.name} Cleared`,
            summary: `Score: ${scoreStr}  •  Stability: ${Math.round(this.hudState.stability)}%  •  Bonus: +${spec.completionBonus}`,
          });
        }
      }
    }

    if (context.hud) {
      context.hud.update(this.hudState);
    }
  }

  render(ctx, context) {
    const { width, height, palette, layout } = context.config;
    const { pointer } = context.input;
    const settings = context.settings;
    const complexityLevel = this.levels ? this.levels.currentLevel : 1;
    const envOptions = settings
      ? { ambientFx: settings.get('ambientFx'), complexityLevel }
      : { complexityLevel };

    const shake = this.effects ? this.effects.getShakeOffset() : { x: 0, y: 0 };

    ctx.save();
    if (shake.x !== 0 || shake.y !== 0) {
      ctx.translate(shake.x, shake.y);
    }

    if (this.environment) {
      this.environment.render(ctx, envOptions);
    } else {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);
    }

    this._drawArenaBounds(ctx, layout.arena);
    this._drawSplitLaneBarriers(ctx, palette, layout.arena);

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

    if (this.effects) {
      this.effects.renderWorld(ctx);
    }

    ctx.restore();

    if (this.effects) {
      this.effects.renderOverlay(ctx);
    }

    if (pointer.inside) {
      this._drawReticle(ctx, pointer.x, pointer.y, palette);
    }

    this._drawControlsHint(ctx, width, height, palette);
  }

  _createInitialHudState() {
    return {
      level: 1,
      objective: 'Tutorial Vault • Prisms 0/2 • Latch 0/1',
      elapsedSeconds: 0,
      score: 0,
      heat: 32,
      heatTierId: 'temperate',
      heatTierLabel: 'TEMPERATE',
      heatTrend: 'steady',
      stability: 100,
      tutorialSteps: [],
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

  _drawSplitLaneBarriers(ctx, palette, arena) {
    if (this.barriers.length === 0) return;

    ctx.save();
    for (const b of this.barriers) {
      const x = b.x1 - b.halfWidth;
      const y = b.y1;
      const w = b.halfWidth * 2;
      const h = b.y2 - b.y1;

      const grad = ctx.createLinearGradient(x, y, x + w, y);
      grad.addColorStop(0, '#12071a');
      grad.addColorStop(0.5, '#4d226e');
      grad.addColorStop(1, '#12071a');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = palette.roseGold;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, h);

      ctx.strokeStyle = 'rgba(222, 156, 154, 0.35)';
      ctx.lineWidth = 1;
      for (let py = y + 14; py < y + h - 10; py += 22) {
        ctx.beginPath();
        ctx.moveTo(b.x1, py - 6);
        ctx.lineTo(b.x1 + 5, py);
        ctx.lineTo(b.x1, py + 6);
        ctx.lineTo(b.x1 - 5, py);
        ctx.closePath();
        ctx.stroke();
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.amethystBright;
    ctx.globalAlpha = 0.72;
    ctx.fillText('LEFT LANE • CRYO', (arena.left + 640) / 2, arena.top + 10);

    ctx.fillStyle = palette.amberBright;
    ctx.fillText('RIGHT LANE • SURGE', (640 + arena.right) / 2, arena.top + 10);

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
