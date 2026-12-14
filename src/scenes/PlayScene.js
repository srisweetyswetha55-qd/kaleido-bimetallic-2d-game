import { CrystalPayload } from '../entities/CrystalPayload.js';
import { PlayerShard } from '../entities/PlayerShard.js';
import { EffectsSystem } from '../effects/EffectsSystem.js';
import { VisualEnvironment } from '../environment/VisualEnvironment.js';
import { BimetallicSystem } from '../gameplay/BimetallicSystem.js';
import { CircuitLatchSystem } from '../gameplay/CircuitLatchSystem.js';
import { HeatThresholdSystem } from '../gameplay/HeatThresholdSystem.js';
import { LabyrinthObstacles } from '../gameplay/LabyrinthObstacles.js';
import { LevelManager } from '../gameplay/LevelManager.js';
import { SymmetrySystem } from '../gameplay/SymmetrySystem.js';
import { TiltingBeamSystem } from '../gameplay/TiltingBeamSystem.js';
import { CollisionSystem } from '../physics/CollisionSystem.js';

/**
 * Active Sanctuary stage scene managing all gameplay states:
 * playing, paused, levelComplete, victory, and gameOver.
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
    this.obstacles = null;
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
    this.obstacles = new LabyrinthObstacles(context.config);

    this.hudState = this._createInitialHudState();
    this._setupLevel(1, context);

    if (context.gameState) {
      context.gameState.transitionTo('playing');
    }
    if (context.input) {
      context.input.reset();
    }
    if (context.hud) {
      context.hud.hideAllStateModals();
      context.hud.setActions({
        onPauseToggle: () => this.togglePause(context),
        onResume: () => this.resumeGame(context),
        onNextLevel: () => this.advanceLevel(context),
        onRetryLevel: () => this.retryLevel(context),
        onRestartGame: () => this.restartGame(context),
        onReturnMenu: () => context.returnToMenu?.(),
      });
      context.hud.update(this.hudState);
    }
  }

  exit(context) {
    if (context.input) {
      context.input.reset();
      context.input.canvas.style.cursor = 'crosshair';
    }
    if (this.effects) {
      this.effects.reset();
    }
    if (context.hud) {
      context.hud.hideAllStateModals();
    }
  }

  togglePause(context) {
    const gs = context.gameState;
    if (!gs) return;
    if (gs.is('playing')) {
      this.pauseGame(context);
    } else if (gs.is('paused')) {
      this.resumeGame(context);
    }
  }

  pauseGame(context) {
    const gs = context.gameState;
    if (!gs || !gs.transitionTo('paused')) return;
    if (context.audio) context.audio.playUiClick();
    if (context.input) context.input.reset();
    if (context.hud) context.hud.showPauseModal();
  }

  resumeGame(context) {
    const gs = context.gameState;
    if (!gs || !gs.transitionTo('playing')) return;
    if (context.audio) context.audio.playUiClick();
    if (context.input) context.input.reset();
    if (context.hud) context.hud.hidePauseModal();
  }

  retryLevel(context) {
    const level = this.levels ? this.levels.currentLevel : 1;
    if (context.audio) context.audio.playUiClick();
    if (this.effects) {
      this.effects.reset();
      this.effects.triggerTransition(0.45);
    }
    if (context.gameState) context.gameState.transitionTo('playing');
    if (context.hud) context.hud.hideAllStateModals();
    if (context.input) context.input.reset();

    this._setupLevel(level, context);
    if (context.hud) context.hud.update(this.hudState);
  }

  restartGame(context) {
    if (context.audio) context.audio.playUiClick();
    if (this.effects) {
      this.effects.reset();
      this.effects.triggerTransition(0.5);
    }
    if (context.gameState) context.gameState.transitionTo('playing');
    if (context.hud) context.hud.hideAllStateModals();
    if (context.input) context.input.reset();

    this.hudState = this._createInitialHudState();
    this._setupLevel(1, context);
    if (context.hud) context.hud.update(this.hudState);
  }

  advanceLevel(context) {
    const gs = context.gameState;
    if (!this.levels || !this.levels.completed) return;
    if (gs && !gs.is('levelComplete')) return;

    if (this.effects) this.effects.triggerTransition(0.5);
    if (context.audio) context.audio.playUiClick();
    if (gs) gs.transitionTo('playing');
    if (context.hud) context.hud.hideAllStateModals();
    if (context.input) context.input.reset();

    const nextLevel = this.levels.currentLevel + 1;
    this._setupLevel(nextLevel, context);
    if (context.hud) context.hud.update(this.hudState);
  }

  _setupLevel(levelNumber, context) {
    const spec = this.levels.startLevel(levelNumber);

    this.ambientCrystalTimer = 0;
    this.bimetallic.reset();
    this.circuitSystem.reset();
    if (this.heatSystem) {
      this.heatSystem.reset(context.config.bimetallic.referenceTemp);
    }

    this.symmetry.loadLevel(levelNumber, spec);
    this.bimetallic.syncWithShards(
      this.symmetry.shards,
      spec.latchCount,
      spec.latchPresets,
      spec.contactWindow,
      spec.advancedBending
    );
    this.circuitSystem.syncWithActuators(this.bimetallic.actuators);
    this.beam.reset();
    this.payload.reset();
    if (this.obstacles) {
      this.obstacles.configure(Boolean(spec.hasLabyrinth), Boolean(spec.hasMasterVault));
    }

    // Build split-lane & labyrinth barriers cleanly clear of shards, sockets, and tracks
    const { arena, center } = context.config.layout;
    if (spec.hasLabyrinth) {
      this.barriers = [
        { x1: center.x, y1: arena.top + 8, x2: center.x, y2: 248, halfWidth: 10 },
        { x1: center.x, y1: 482, x2: center.x, y2: arena.bottom - 8, halfWidth: 10 },
        { x1: 240, y1: 185, x2: 420, y2: 185, halfWidth: 8 },
        { x1: 860, y1: 185, x2: 1040, y2: 185, halfWidth: 8 },
        { x1: 240, y1: 525, x2: 420, y2: 525, halfWidth: 8 },
        { x1: 860, y1: 525, x2: 1040, y2: 525, halfWidth: 8 },
        { x1: 530, y1: 268, x2: 530, y2: 344, halfWidth: 8 },
        { x1: 750, y1: 368, x2: 750, y2: 444, halfWidth: 8 },
      ];
      this.player.x = center.x - 165;
      this.player.y = center.y + 72;
    } else if (spec.splitLanes) {
      this.barriers = [
        { x1: center.x, y1: arena.top + 8, x2: center.x, y2: 248, halfWidth: 10 },
        { x1: center.x, y1: 482, x2: center.x, y2: arena.bottom - 8, halfWidth: 10 },
      ];
      this.player.x = center.x - 108;
      this.player.y = center.y + 72;
    } else {
      this.barriers = [];
      this.player.x = center.x;
      this.player.y = center.y + 82;
    }
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.moveTarget = null;

    this.hudState.level = levelNumber;
    this.hudState.heat = context.config.bimetallic.referenceTemp;
    this.hudState.heatTierId = 'temperate';
    this.hudState.heatTierLabel = 'TEMPERATE';
    this.hudState.heatTrend = 'steady';
    this.hudState.stability = 100;
    this.hudState.guideTitle = `Level ${spec.level} • ${spec.name}`;
    this.hudState.guideBadge = spec.isTutorial
      ? 'Guided Trial'
      : spec.isFinalLevel
        ? 'Final Trial'
        : 'Split-Lane Trial';
    this.hudState.objective = `${spec.name} • Prisms 0/${spec.shardCount} • Latches 0/${spec.latchCount}`;
    this.hudState.tutorialSteps = this.levels.evaluate(0, {
      alignedCount: 0,
      totalShards: spec.shardCount,
      latchedCount: 0,
      totalLatches: spec.latchCount,
      isCrystalBalanced: true,
      isCrystalFractured: false,
      stability: 100,
      heatTierId: 'temperate',
    }).steps;
  }

  update(dt, context) {
    this.time += dt;
    const audio = context.audio || null;
    const gs = context.gameState || null;
    const currentState = gs ? gs.state : 'playing';

    const settings = context.settings;
    const envOptions = settings
      ? {
          clockworkMotion: settings.get('clockworkMotion') && currentState !== 'paused',
          ambientFx: settings.get('ambientFx'),
        }
      : undefined;

    if (this.environment) {
      this.environment.update(dt, envOptions);
    }
    if (this.effects) {
      this.effects.update(dt);
    }

    // Handle Pause / Resume hotkeys (P or Escape)
    if (context.input && (context.input.wasKeyPressed('KeyP') || context.input.wasKeyPressed('Escape'))) {
      if (currentState === 'playing' || currentState === 'paused') {
        this.togglePause(context);
        return;
      }
    }

    // Freeze gameplay simulation during Pause, Level Complete, Victory, or Game Over
    if (currentState !== 'playing') {
      if (currentState === 'levelComplete' && this.symmetry) {
        this.symmetry.update(dt, context.input, this.player);
      }
      return;
    }

    this.hudState.elapsedSeconds += dt;

    if (this.symmetry && this.player && context.input) {
      const spec = this.levels.getLevelSpec(this.levels.currentLevel);

      const symResult = this.symmetry.update(dt, context.input, this.player);
      const playerEvents = this.player.update(dt, context.input, symResult);

      // Tactile cursor cue when hovering an interactive prism
      context.input.canvas.style.cursor = this.symmetry.hoveredShard ? 'pointer' : 'crosshair';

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
            advancedBending: spec.advancedBending,
          }
        );
        this.hudState.heat = bimResult.heatOutput;
        this.hudState.score += bimResult.scoreBonus;
      }

      if (this.obstacles) {
        this.obstacles.update(dt, this.hudState.heat);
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

        // Lose condition: Heart Crystal shattered -> Game Over
        if (payloadRes.isFractured) {
          this._handleGameOver(context, heatResult ? heatResult.tierId : 'temperate');
          if (context.hud) context.hud.update(this.hudState);
          return;
        }
      }

      if (this.collisions) {
        const colResult = this.collisions.update(dt, {
          player: this.player,
          shards: this.symmetry.shards,
          actuators: this.bimetallic ? this.bimetallic.actuators : [],
          barriers: this.barriers,
          obstacles: this.obstacles ? this.obstacles.obstacles : [],
          beam: this.beam,
          payload: this.payload,
        });

        if (colResult.obstacleHits > 0) {
          if (audio) audio.playCrystalImpact();
          if (this.effects) {
            this.effects.triggerShake(4.2, 0.18);
            this.effects.spawnCrystalParticles(this.player.x, this.player.y, 'amber', 6);
          }
        }
      }

      // Evaluate level completion conditions -> Level Complete or Final Victory
      const evalResult = this.levels.evaluate(dt, {
        alignedCount: symResult.alignedCount,
        totalShards: symResult.totalCount,
        latchedCount: circuitRes ? circuitRes.latchedCount : 0,
        totalLatches: circuitRes ? circuitRes.totalCount : spec.latchCount,
        isCrystalBalanced: payloadRes ? payloadRes.isBalanced : true,
        isCrystalFractured: payloadRes ? payloadRes.isFractured : false,
        stability: payloadRes ? payloadRes.stability : this.hudState.stability,
        heatTierId: heatResult ? heatResult.tierId : 'temperate',
      });

      this.hudState.objective = circuitRes && circuitRes.failedCount > 0
        ? 'Circuit Fault! Stabilize Heat'
        : evalResult.objectiveText;
      this.hudState.tutorialSteps = evalResult.steps;

      if (evalResult.justCompleted) {
        this._handleLevelCleared(context, spec);
      }
    }

    if (context.hud) {
      context.hud.update(this.hudState);
    }
  }

  _handleLevelCleared(context, spec) {
    this.hudState.score += spec.completionBonus;
    this.symmetry.triggerHarmonyBurst();
    if (context.audio) context.audio.playLevelComplete();
    if (this.effects) {
      this.effects.triggerSuccessScreenFlash(0.42);
      this.effects.spawnSuccessBurst(this.symmetry.center.x, this.symmetry.center.y);
    }

    const isVictory = Boolean(spec.isFinalLevel);
    const nextState = isVictory ? 'victory' : 'levelComplete';
    if (context.gameState) {
      context.gameState.transitionTo(nextState, { level: spec.level });
    }
    if (context.input) {
      context.input.reset();
    }

    if (context.hud) {
      const scoreStr = Math.floor(this.hudState.score).toLocaleString('en-US');
      const timeStr = this._formatTime(this.hudState.elapsedSeconds);
      context.hud.showOutcomeModal({
        outcome: nextState,
        eyebrow: isVictory ? 'Grand Resonance Achieved' : 'Chamber Harmonized',
        title: isVictory ? 'Sanctuary Restored — Victory' : `${spec.name} Cleared`,
        message: spec.completionMessage,
        summary: `Score: ${scoreStr}  •  Time: ${timeStr}  •  Bonus: +${spec.completionBonus}`,
      });
    }
  }

  _handleGameOver(context, heatTierId) {
    if (context.audio) context.audio.playGameOver();
    if (context.gameState) {
      context.gameState.transitionTo('gameOver', { level: this.levels.currentLevel });
    }
    if (context.input) {
      context.input.reset();
    }

    if (context.hud) {
      const scoreStr = Math.floor(this.hudState.score).toLocaleString('en-US');
      const timeStr = this._formatTime(this.hudState.elapsedSeconds);
      const causeMsg = heatTierId === 'overheat'
        ? 'Sustained thermal overload shattered the fragile Heart Crystal.'
        : 'Excessive cradle imbalance and impacts shattered the Heart Crystal.';

      context.hud.showOutcomeModal({
        outcome: 'gameOver',
        eyebrow: 'Crystal Fractured',
        title: 'Sanctuary Lost — Game Over',
        message: causeMsg,
        summary: `Chamber ${this.levels.currentLevel}  •  Score: ${scoreStr}  •  Time: ${timeStr}`,
      });
    }
  }

  _formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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

    if (this.obstacles) {
      this.obstacles.render(ctx);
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
      guideTitle: 'Level 1 • Tutorial Vault',
      guideBadge: 'Guided Trial',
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
      const isVertical = Math.abs(b.x2 - b.x1) < Math.abs(b.y2 - b.y1);
      const x = Math.min(b.x1, b.x2) - (isVertical ? b.halfWidth : 0);
      const y = Math.min(b.y1, b.y2) - (isVertical ? 0 : b.halfWidth);
      const w = isVertical ? b.halfWidth * 2 : Math.abs(b.x2 - b.x1);
      const h = isVertical ? Math.abs(b.y2 - b.y1) : b.halfWidth * 2;

      const grad = isVertical
        ? ctx.createLinearGradient(x, y, x + w, y)
        : ctx.createLinearGradient(x, y, x, y + h);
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
      if (isVertical) {
        for (let py = y + 14; py < y + h - 10; py += 22) {
          ctx.beginPath();
          ctx.moveTo(b.x1, py - 6);
          ctx.lineTo(b.x1 + 5, py);
          ctx.lineTo(b.x1, py + 6);
          ctx.lineTo(b.x1 - 5, py);
          ctx.closePath();
          ctx.stroke();
        }
      } else {
        const midY = (b.y1 + b.y2) / 2;
        for (let px = x + 16; px < x + w - 12; px += 24) {
          ctx.beginPath();
          ctx.moveTo(px - 6, midY);
          ctx.lineTo(px, midY - 4.5);
          ctx.lineTo(px + 6, midY);
          ctx.lineTo(px, midY + 4.5);
          ctx.closePath();
          ctx.stroke();
        }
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
      'Click Shard / Wheel: Rotate  •  WASD: Move  •  Z / X: Cool / Heat Strips  •  P / ESC: Pause',
      width / 2,
      height - 24
    );
    ctx.restore();
  }
}
