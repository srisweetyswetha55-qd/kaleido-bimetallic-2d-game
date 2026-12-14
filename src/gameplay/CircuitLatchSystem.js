import { CollisionSystem } from '../physics/CollisionSystem.js';
import { sampleBimetallicArc } from './BimetallicSystem.js';

/**
 * Single circuit latch connecting a BimetallicActuator's thermal bend socket
 * via an etched circuit path to a Symmetry Shard.
 */
class CircuitLatch {
  /**
   * @param {{
   *   id: number,
   *   actuator: object,
   *   socketX: number,
   *   socketY: number,
   *   requiredTierId: string,
   *   requiredTierLabel: string,
   *   pathPoints: Array<{ x: number, y: number }>
   * }} options
   */
  constructor(options) {
    this.id = options.id;
    this.actuator = options.actuator;
    this.socketX = options.socketX;
    this.socketY = options.socketY;
    this.socketRadius = 12;
    this.requiredTierId = options.requiredTierId;
    this.requiredTierLabel = options.requiredTierLabel;
    this.pathPoints = options.pathPoints;

    /** @type {'idle'|'charging'|'latched'|'failed'} */
    this.state = 'idle';
    this.chargeProgress = 0;
    this.failTimer = 0;
    this.remainingTime = 0;
    this.maxDuration = 0;
    this.activationBurst = 0;
    this.pulseOffset = 0;
    this.synergyAwarded = false;
    this.faultReason = '';
  }
}

/**
 * Manages circuit connection points, chamfered circuit paths, 2D collision detection,
 * heat-threshold-gated latch states (success/failure), activation animations, and shard links.
 */
export class CircuitLatchSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;
    this.latches = [];
    this.sparks = [];
    this.lastActuatorSignature = '';
  }

  /** Clears all latch timers, fault flags, and cached actuator signatures. */
  reset() {
    this.time = 0;
    this.latches = [];
    this.sparks = [];
    this.lastActuatorSignature = '';
  }

  /**
   * Builds socket connection points and chamfered circuit paths for active actuators.
   * @param {Array<object>} actuators
   */
  syncWithActuators(actuators) {
    const signature = `${actuators.length}:${actuators
      .map((a) => `${a.id}:${Math.round(a.anchorX)},${Math.round(a.anchorY)},${a.targetTemp}`)
      .join('|')}`;
    if (signature === this.lastActuatorSignature) return;
    this.lastActuatorSignature = signature;

    const p = this.config.bimetallic;
    const tierMap = new Map(this.config.heatThresholds.tiers.map((t) => [t.id, t]));
    this.latches = [];

    for (const act of actuators) {
      // Exact 2D socket location where the bimetallic tip lands at targetTemp
      const deltaT = act.targetTemp - p.referenceTemp;
      const targetBend = Math.max(
        -p.maxBendRad,
        Math.min(p.maxBendRad, p.bendGain * (p.alphaAmber - p.alphaRose) * deltaT)
      );
      const arc = sampleBimetallicArc(act.anchorX, act.anchorY, act.baseAngle, act.length, targetBend);
      const socketPt = arc[arc.length - 1];

      const shard = act.shard;
      const pathPoints = this._buildCircuitPath(socketPt.x, socketPt.y, shard.x, shard.y);
      const tier = tierMap.get(act.targetTierId);

      this.latches.push(
        new CircuitLatch({
          id: act.id,
          actuator: act,
          socketX: socketPt.x,
          socketY: socketPt.y,
          requiredTierId: act.targetTierId,
          requiredTierLabel: tier ? tier.label : act.targetTierId.toUpperCase(),
          pathPoints,
        })
      );
    }
  }

  /**
   * Performs 2D collision detection, heat threshold validation, state transitions,
   * and shard circuit coupling.
   * @param {number} dt
   * @param {import('../core/Input.js').Input} input
   * @param {import('../entities/PlayerShard.js').PlayerShard} player
   * @param {Array<object>} actuators
   * @param {{ tierId: string, temperature: number }} heatResult
   * @param {number} [latchDuration=0] - Countdown seconds before unlatching (0 = persistent)
   * @returns {{
   *   latchedCount: number,
   *   totalCount: number,
   *   failedCount: number,
   *   scoreDelta: number,
   *   stabilityDelta: number
   * }}
   */
  update(dt, input, player, actuators, heatResult, latchDuration = 0) {
    this.time += dt;
    this.syncWithActuators(actuators);

    const tierMap = new Map(this.config.heatThresholds.tiers.map((t) => [t.id, t]));
    const globalTierId = heatResult ? heatResult.tierId : 'temperate';
    const isOverheat = globalTierId === 'overheat';

    let latchedCount = 0;
    let failedCount = 0;
    let scoreDelta = 0;
    let stabilityDelta = 0;
    const newlyLatched = [];
    const newlyFailed = [];

    for (const latch of this.latches) {
      const act = latch.actuator;
      const shard = act.shard;
      const reqTier = tierMap.get(latch.requiredTierId);

      latch.activationBurst = Math.max(0, latch.activationBurst - dt * 1.7);
      latch.pulseOffset = (latch.pulseOffset + dt * (latch.state === 'latched' ? 1.4 : 0.7)) % 1;

      // 2D Circle-Circle collision checks using broad-phase + squared-distance math
      const tipColliding = CollisionSystem.testCircleCircleSq(
        act.tipX,
        act.tipY,
        7,
        latch.socketX,
        latch.socketY,
        latch.socketRadius
      );

      const playerColliding = player
        ? CollisionSystem.testCircleCircleSq(
            player.x,
            player.y,
            this.config.player.radius,
            latch.socketX,
            latch.socketY,
            latch.socketRadius
          )
        : false;

      // Exact heat threshold membership for this actuator's local temperature
      const temp = act.temperature;
      const inRequiredBand = reqTier
        ? temp >= reqTier.min && (reqTier.max >= 100 ? temp <= 100 : temp < reqTier.max)
        : false;

      if (latch.state === 'failed') {
        latch.failTimer -= dt;
        failedCount += 1;
        if (latch.failTimer <= 0 && !isOverheat) {
          latch.state = 'idle';
          latch.faultReason = '';
        }
        continue;
      }

      // Overheat trips active/charging latches into failure state
      if (isOverheat && (latch.state === 'charging' || latch.state === 'latched' || tipColliding)) {
        this._tripFault(latch, 'OVERLOAD');
        newlyFailed.push(latch);
        failedCount += 1;
        stabilityDelta -= 4;
        continue;
      }

      // Player pulsing on socket with mismatched polarity (Amber on Cryo, or Amethyst on Surge) trips fault
      const wrongPolarity =
        (latch.requiredTierId === 'cryo' && player && player.polarity === 'amber') ||
        (latch.requiredTierId === 'surge' && player && player.polarity === 'amethyst');

      if (playerColliding && input.wasKeyPressed('Space') && wrongPolarity) {
        this._tripFault(latch, 'MISMATCH');
        newlyFailed.push(latch);
        failedCount += 1;
        stabilityDelta -= 3;
        continue;
      }

      if (latch.state === 'latched') {
        // Timed latch countdown for advanced levels (Level 2+)
        if (latchDuration > 0) {
          latch.maxDuration = latchDuration;
          // Refresh timer gently while tip remains held in required threshold
          if (tipColliding && inRequiredBand) {
            latch.remainingTime = latchDuration;
          } else {
            latch.remainingTime -= dt;
          }

          if (latch.remainingTime <= 0) {
            latch.state = 'idle';
            latch.chargeProgress = 0;
            latch.remainingTime = 0;
            continue;
          }
        } else {
          latch.remainingTime = 0;
          latch.maxDuration = 0;
        }

        latchedCount += 1;
        // Connect latched circuit state directly with Symmetry Shard synergy
        if (shard) {
          shard.hoverGlow = Math.max(shard.hoverGlow, 0.45);
          if (shard.aligned && !latch.synergyAwarded) {
            latch.synergyAwarded = true;
            latch.activationBurst = 0.85;
            scoreDelta += 150;
            stabilityDelta += 4;
          }
        }
        continue;
      }

      // Valid connection: bimetallic tip collides with socket at exact required Heat Threshold
      if (tipColliding && inRequiredBand) {
        latch.state = 'charging';
        latch.chargeProgress = Math.min(1, latch.chargeProgress + dt / 0.28);

        if (latch.chargeProgress >= 1) {
          latch.state = 'latched';
          latch.remainingTime = latchDuration > 0 ? latchDuration : 0;
          latch.maxDuration = latchDuration > 0 ? latchDuration : 0;
          latch.activationBurst = 1;
          latchedCount += 1;
          scoreDelta += 200;
          stabilityDelta += 5;
          newlyLatched.push(latch);
          this._spawnCircuitSparks(latch.socketX, latch.socketY, 'amber', 10);
          if (shard) {
            this._spawnCircuitSparks(shard.x, shard.y, 'roseGold', 6);
          }
        }
      } else {
        latch.state = 'idle';
        latch.chargeProgress = Math.max(0, latch.chargeProgress - dt * 2.5);
      }
    }

    // Update circuit sparks
    for (let i = this.sparks.length - 1; i >= 0; i -= 1) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) {
        this.sparks.splice(i, 1);
      }
    }

    return {
      latchedCount,
      totalCount: this.latches.length,
      failedCount,
      newlyLatched,
      newlyFailed,
      scoreDelta,
      stabilityDelta,
    };
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { palette } = this.config;

    for (const latch of this.latches) {
      this._drawCircuitPath(ctx, latch, palette);
      this._drawSocketNode(ctx, latch, palette);
      this._drawActivationAnimation(ctx, latch, palette);
    }

    this._drawSparks(ctx, palette);
  }

  _tripFault(latch, reason) {
    latch.state = 'failed';
    latch.chargeProgress = 0;
    latch.failTimer = 1.35;
    latch.activationBurst = 0.9;
    latch.faultReason = reason;
    this._spawnCircuitSparks(latch.socketX, latch.socketY, 'fault', 10);
  }

  _buildCircuitPath(sx, sy, tx, ty) {
    const dx = tx - sx;
    const dy = ty - sy;
    const midX = sx + dx * 0.45;
    const midY = sy + dy * 0.18;
    const bendX = sx + dx * 0.65;
    const bendY = sy + dy * 0.82;

    return [
      { x: sx, y: sy },
      { x: midX, y: midY },
      { x: bendX, y: bendY },
      { x: tx, y: ty },
    ];
  }

  _drawCircuitPath(ctx, latch, palette) {
    const pts = latch.pathPoints;
    if (pts.length < 2) return;

    const isLatched = latch.state === 'latched';
    const isFailed = latch.state === 'failed';
    const isCharging = latch.state === 'charging';
    const shardAligned = Boolean(latch.actuator.shard && latch.actuator.shard.aligned);

    ctx.save();
    // Dark Plum etched trace channel
    ctx.strokeStyle = 'rgba(18, 7, 26, 0.85)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    this._tracePolyline(ctx, pts);
    ctx.stroke();

    // Inner conductive metallic trace
    if (isFailed) {
      const flicker = 0.45 + 0.55 * Math.abs(Math.sin(this.time * 24));
      ctx.strokeStyle = `rgba(217, 119, 6, ${flicker})`;
      ctx.setLineDash([7, 6]);
      ctx.lineWidth = 2.2;
    } else if (isLatched) {
      ctx.strokeStyle = shardAligned ? palette.amberBright : palette.roseGoldLight;
      ctx.lineWidth = shardAligned ? 2.8 : 2.2;
    } else if (isCharging) {
      ctx.strokeStyle = palette.amber;
      ctx.lineWidth = 2;
    } else {
      ctx.strokeStyle = 'rgba(165, 98, 219, 0.32)';
      ctx.lineWidth = 1.6;
    }

    this._tracePolyline(ctx, pts);
    ctx.stroke();
    ctx.setLineDash([]);

    // Current packet flowing along latched or charging path
    if (isLatched || isCharging) {
      const pos = this._samplePolyline(pts, latch.pulseOffset);
      ctx.fillStyle = palette.amberBright;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, isLatched ? 3.5 : 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Etched via pads at intermediate vertices
    for (let i = 1; i < pts.length - 1; i += 1) {
      ctx.fillStyle = isLatched ? palette.amber : '#2b123b';
      ctx.strokeStyle = isLatched ? palette.roseGoldLight : 'rgba(222, 156, 154, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawSocketNode(ctx, latch, palette) {
    const { socketX, socketY, socketRadius, state, chargeProgress, requiredTierId, requiredTierLabel } = latch;
    const isLatched = state === 'latched';
    const isFailed = state === 'failed';
    const isCharging = state === 'charging';

    ctx.save();
    ctx.translate(socketX, socketY);

    // Socket housing
    ctx.fillStyle = isLatched ? '#3b1c4d' : '#12071a';
    ctx.strokeStyle = isFailed
      ? palette.amber
      : isLatched
        ? palette.amberBright
        : requiredTierId === 'cryo'
          ? palette.amethystBright
          : palette.roseGold;
    ctx.lineWidth = isLatched ? 2.4 : 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, socketRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Charging or timed-latch countdown progress ring
    if (isCharging && chargeProgress > 0) {
      ctx.strokeStyle = palette.amberBright;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, socketRadius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * chargeProgress);
      ctx.stroke();
    } else if (isLatched && latch.maxDuration > 0 && latch.remainingTime > 0) {
      const ratio = Math.max(0, Math.min(1, latch.remainingTime / latch.maxDuration));
      ctx.strokeStyle = ratio < 0.3 ? palette.amberBright : palette.roseGoldLight;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, socketRadius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
      ctx.stroke();
    }

    // Inner contact diamond
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = isFailed
      ? palette.amberDark
      : isLatched
        ? palette.amberBright
        : 'rgba(222, 156, 154, 0.35)';
    ctx.fillRect(-4, -4, 8, 8);
    ctx.rotate(-Math.PI / 4);

    // Threshold / Status label next to connection point
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    if (isFailed) {
      ctx.fillStyle = palette.amberBright;
      ctx.fillText(latch.faultReason || 'FAULT', 0, -socketRadius - 5);
    } else if (isLatched) {
      ctx.fillStyle = palette.amberBright;
      const timerSuffix = latch.maxDuration > 0 ? ` ${Math.ceil(latch.remainingTime)}s` : '';
      ctx.fillText(`LATCHED${timerSuffix}`, 0, -socketRadius - 5);
    } else {
      ctx.fillStyle = requiredTierId === 'cryo' ? palette.amethystBright : palette.roseGoldLight;
      ctx.fillText(requiredTierLabel, 0, -socketRadius - 5);
    }

    ctx.restore();
  }

  _drawActivationAnimation(ctx, latch, palette) {
    if (latch.activationBurst <= 0) return;

    const progress = 1 - latch.activationBurst;
    const r = latch.socketRadius + progress * 38;
    const isFailed = latch.state === 'failed';

    ctx.save();
    ctx.globalAlpha = latch.activationBurst * 0.85;
    ctx.strokeStyle = isFailed ? palette.amber : palette.amberBright;
    ctx.lineWidth = 2.6 * latch.activationBurst;
    ctx.beginPath();
    ctx.arc(latch.socketX, latch.socketY, r, 0, Math.PI * 2);
    ctx.stroke();

    if (!isFailed) {
      ctx.strokeStyle = palette.roseGoldLight;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(latch.socketX, latch.socketY, r * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _tracePolyline(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
  }

  _samplePolyline(pts, t) {
    const segs = pts.length - 1;
    const scaled = Math.max(0, Math.min(segs - 0.0001, t * segs));
    const idx = Math.floor(scaled);
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return {
      x: a.x + (b.x - a.x) * localT,
      y: a.y + (b.y - a.y) * localT,
    };
  }

  _spawnCircuitSparks(x, y, tone, count) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const spd = 30 + Math.random() * 68;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.32 + Math.random() * 0.25,
        maxLife: 0.57,
        tone,
      });
    }
  }

  _drawSparks(ctx, palette) {
    for (const s of this.sparks) {
      const alpha = Math.max(0, s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.tone === 'roseGold'
        ? palette.roseGoldLight
        : s.tone === 'fault'
          ? palette.amber
          : palette.amberBright;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.3 * alpha + 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
