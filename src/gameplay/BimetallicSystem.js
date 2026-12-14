/**
 * Computes a 2D circular-arc centerline and dual-layer strip geometry
 * for a bimetallic strip of length L bending by total angle theta.
 */
export function sampleBimetallicArc(
  anchorX,
  anchorY,
  baseAngle,
  length,
  bendAngle,
  segments = 16,
  outPoints = null
) {
  const points = Array.isArray(outPoints) && outPoints.length === segments + 1
    ? outPoints
    : Array.from({ length: segments + 1 }, () => ({ x: 0, y: 0, angle: 0 }));

  const nearZero = Math.abs(bendAngle) < 0.0005;

  if (nearZero) {
    const cos = Math.cos(baseAngle);
    const sin = Math.sin(baseAngle);
    for (let i = 0; i <= segments; i += 1) {
      const dist = length * (i / segments);
      const pt = points[i];
      pt.x = anchorX + cos * dist;
      pt.y = anchorY + sin * dist;
      pt.angle = baseAngle;
    }
    return points;
  }

  // Exact circular arc kinematics: R = L / theta, tangent rotates from baseAngle to baseAngle + theta
  const radius = length / bendAngle;
  const normalAngle = baseAngle + Math.PI / 2;
  const centerX = anchorX + Math.cos(normalAngle) * radius;
  const centerY = anchorY + Math.sin(normalAngle) * radius;
  const startAngleFromCenter = baseAngle - Math.PI / 2;

  for (let i = 0; i <= segments; i += 1) {
    const s = i / segments;
    const tangentAngle = baseAngle + bendAngle * s;
    const radialAngle = startAngleFromCenter + bendAngle * s;
    const pt = points[i];
    pt.x = centerX + Math.cos(radialAngle) * radius;
    pt.y = centerY + Math.sin(radialAngle) * radius;
    pt.angle = tangentAngle;
  }

  return points;
}

/**
 * Single bend-driven bimetallic mechanical actuator linked to a Symmetry Shard.
 * Simulates differential thermal expansion and second-order spring-damper bending.
 */
class BimetallicActuator {
  /**
   * @param {{
   *   id: number,
   *   anchorX: number,
   *   anchorY: number,
   *   baseAngle: number,
   *   length: number,
   *   targetTemp: number,
   *   shard: import('../entities/GeometricShard.js').GeometricShard,
   *   physics: object
   * }} options
   */
  constructor(options) {
    this.id = options.id;
    this.anchorX = options.anchorX;
    this.anchorY = options.anchorY;
    this.baseAngle = options.baseAngle;
    this.length = options.length;
    this.targetTemp = options.targetTemp;
    this.targetTierId = options.targetTierId || 'harmonic';
    this.shard = options.shard;
    this.physics = options.physics;

    // Temperature & second-order mechanical bend state
    this.temperature = this.physics.referenceTemp;
    this.localThermalBias = 0;
    this.bendAngle = 0;
    this.bendVelocity = 0;

    // Driven gear & tip kinematics state
    this.gearAngle = 0;
    this.tipX = this.anchorX + Math.cos(this.baseAngle) * this.length;
    this.tipY = this.anchorY + Math.sin(this.baseAngle) * this.length;
    this.tipAngle = this.baseAngle;

    this.contactEngaged = false;
    this.conduitPulsePos = 0;
    this.arcPoints = sampleBimetallicArc(this.anchorX, this.anchorY, this.baseAngle, this.length, 0);
  }

  /**
   * Runs JavaScript thermal expansion & damped harmonic spring physics.
   * @param {number} dt
   * @param {number} globalTemp
   * @param {import('../entities/PlayerShard.js').PlayerShard|null} player
   * @returns {{ tempChangedRate: number, engagedNow: boolean }}
   */
  update(dt, globalTemp, player) {
    const p = this.physics;
    const prevTemp = this.temperature;

    // Local thermal influence when PlayerShard is near this actuator
    if (player) {
      const dist = Math.hypot(player.x - this.tipX, player.y - this.tipY);
      if (dist < 135) {
        const proximity = 1 - dist / 135;
        const polaritySign = player.polarity === 'amber' ? 1 : -1;
        this.localThermalBias += polaritySign * proximity * 26 * dt;
      }
    }

    // Decay local bias gently back toward global sanctuary temperature
    this.localThermalBias *= Math.exp(-0.9 * dt);
    this.localThermalBias = Math.max(-35, Math.min(35, this.localThermalBias));

    const desiredTemp = Math.max(0, Math.min(100, globalTemp + this.localThermalBias));
    this.temperature += (desiredTemp - this.temperature) * Math.min(1, dt * 4.5);

    // Differential thermal expansion curvature: kappa = k * (alphaAmber - alphaRose) * (T - Tref)
    const deltaT = this.temperature - p.referenceTemp;
    const expansionDiff = p.alphaAmber - p.alphaRose;
    const targetBendAngle = Math.max(
      -p.maxBendRad,
      Math.min(p.maxBendRad, p.bendGain * expansionDiff * deltaT)
    );

    // Second-order damped spring dynamics: theta'' = wn^2 * (target - theta) - 2 * zeta * wn * theta'
    const wn = p.naturalFreq;
    const zeta = p.dampingRatio;
    const accel = wn * wn * (targetBendAngle - this.bendAngle) - 2 * zeta * wn * this.bendVelocity;

    this.bendVelocity += accel * dt;
    this.bendAngle += this.bendVelocity * dt;

    // Reuse preallocated arcPoints buffer to avoid per-frame allocations
    this.arcPoints = sampleBimetallicArc(
      this.anchorX,
      this.anchorY,
      this.baseAngle,
      this.length,
      this.bendAngle,
      16,
      this.arcPoints
    );
    const tip = this.arcPoints[this.arcPoints.length - 1];
    this.tipX = tip.x;
    this.tipY = tip.y;
    this.tipAngle = tip.angle;

    // Mechanical gear rotation driven proportionally by bimetallic bend
    this.gearAngle = this.bendAngle * 3.4;

    // Check whether bimetallic tip engages the optimal thermal resonance contact
    const prevEngaged = this.contactEngaged;
    this.contactEngaged = Math.abs(this.temperature - this.targetTemp) <= p.contactWindow;

    if (this.contactEngaged || (this.shard && this.shard.aligned)) {
      this.conduitPulsePos = (this.conduitPulsePos + dt * 1.15) % 1;
    }

    return {
      tempChangedRate: Math.abs(this.temperature - prevTemp) / Math.max(dt, 0.001),
      engagedNow: this.contactEngaged && !prevEngaged,
    };
  }
}

/**
 * Coordinates all bend-driven bimetallic mechanisms, mechanical linkages,
 * thermal particles, and real-time connections with Symmetry Shards.
 */
export class BimetallicSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;
    this.globalTemp = config.bimetallic.referenceTemp;
    this.actuators = [];
    this.sparks = [];
    this.lastShardSignature = '';
  }

  /** Clears actuator links and cached shard signature (used on level retry/setup). */
  reset() {
    this.time = 0;
    this.globalTemp = this.config.bimetallic.referenceTemp;
    this.actuators = [];
    this.sparks = [];
    this.lastShardSignature = '';
  }

  /**
   * Rebuilds bimetallic actuators whenever the symmetry shard layout, presets, or latch count changes.
   * @param {Array<import('../entities/GeometricShard.js').GeometricShard>} shards
   * @param {number} [maxActuators=4]
   * @param {Array<{ temp: number, tierId: string }>|null} [customPresets=null]
   * @param {number|null} [contactWindowOverride=null]
   */
  syncWithShards(
    shards,
    maxActuators = 4,
    customPresets = null,
    contactWindowOverride = null,
    advancedBending = false
  ) {
    const activeCount = Math.min(shards.length, Math.max(1, maxActuators));
    const presets = customPresets || [
      { temp: 62, tierId: 'harmonic' },
      { temp: 14, tierId: 'cryo' },
      { temp: 82, tierId: 'surge' },
    ];
    const presetSig = presets.map((p) => `${p.temp}:${p.tierId}`).join(',');
    const win = contactWindowOverride ?? this.config.bimetallic.contactWindow;
    const advFlag = advancedBending ? 1 : 0;

    const signature = `${activeCount}:${win}:${advFlag}:${presetSig}:${shards.length}:${shards
      .map((s) => `${Math.round(s.x)},${Math.round(s.y)}`)
      .join('|')}`;
    if (signature === this.lastShardSignature) return;
    this.lastShardSignature = signature;

    const { arena, center } = this.config.layout;
    const physics = {
      ...this.config.bimetallic,
      contactWindow: win,
      maxBendRad: advancedBending ? 1.22 : this.config.bimetallic.maxBendRad,
    };
    const stripLen = advancedBending ? 84 : 78;
    this.actuators = [];

    for (let i = 0; i < activeCount; i += 1) {
      const shard = shards[i];
      const dx = shard.x - center.x;
      const dy = shard.y - center.y;

      let anchorX;
      let anchorY;
      if (Math.abs(dx) >= Math.abs(dy)) {
        anchorX = dx < 0 ? arena.left + 32 : arena.right - 32;
        anchorY = Math.max(arena.top + 48, Math.min(arena.bottom - 48, shard.y));
      } else {
        anchorX = Math.max(arena.left + 80, Math.min(arena.right - 80, shard.x));
        anchorY = dy < 0 ? arena.top + 28 : arena.bottom - 28;
      }

      const baseAngle = Math.atan2(shard.y - anchorY, shard.x - anchorX);
      const preset = presets[i % presets.length];

      this.actuators.push(
        new BimetallicActuator({
          id: i + 1,
          anchorX,
          anchorY,
          baseAngle,
          length: stripLen,
          targetTemp: preset.temp,
          targetTierId: preset.tierId,
          shard,
          physics,
        })
      );
    }
  }

  /**
   * Updates temperature, mechanical bending physics, linkage animations, and shard couplings.
   */
  update(dt, input, player, shards, externalHeat, options = {}) {
    const {
      maxActuators = 4,
      presets = null,
      contactWindow = null,
      splitLanes = false,
      advancedBending = false,
    } = typeof options === 'number' ? { maxActuators: options } : options;

    this.time += dt;
    this.syncWithShards(shards, maxActuators, presets, contactWindow, advancedBending);

    const p = this.config.bimetallic;
    const centerX = this.config.layout.center.x;
    let heatDelta = 0;

    // Direct manual thermal calibration: Z cools (contracts), X heats (expands)
    if (input.isKeyDown('KeyX')) {
      heatDelta += p.manualHeatRate * dt;
    }
    if (input.isKeyDown('KeyZ')) {
      heatDelta -= p.manualHeatRate * dt;
    }

    // Sync smoothly with external pulse heat while supporting Z/X manual overrides
    this.globalTemp = Math.max(0, Math.min(100, externalHeat + heatDelta));

    let scoreBonus = 0;
    for (let i = 0; i < this.actuators.length; i += 1) {
      const act = this.actuators[i];
      // Split-lane ambient thermal current: Left cools gently, Right warms gently
      const laneDrift = splitLanes
        ? (act.anchorX < centerX ? -10 : 10)
        : 0;

      // Coupled thermal bleed & harmonic flex ripple in advanced bending mode (Level 4+)
      let coupledBleed = 0;
      if (advancedBending && this.actuators.length > 1) {
        const neighbor = this.actuators[(i + 1) % this.actuators.length];
        coupledBleed =
          (neighbor.temperature - p.referenceTemp) * 0.12 +
          Math.sin(this.time * 2.6 + act.id) * 2.2;
      }

      const res = act.update(dt, this.globalTemp + laneDrift + coupledBleed, player);

      if (res.engagedNow) {
        scoreBonus += 75;
        this._spawnThermalSparks(act.tipX, act.tipY, act.temperature >= p.referenceTemp ? 'amber' : 'amethyst', 6);
      } else if (res.tempChangedRate > 12 && Math.random() < dt * 14) {
        this._spawnThermalSparks(act.tipX, act.tipY, act.temperature >= p.referenceTemp ? 'amber' : 'amethyst', 1);
      }

      // Connect mechanical bend directly to shard visual resonance ring
      if (act.shard) {
        if (act.contactEngaged) {
          act.shard.hoverGlow = Math.max(act.shard.hoverGlow, 0.55);
        }
      }
    }

    // Update thermal spark particles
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
      heatOutput: this.globalTemp,
      scoreBonus,
    };
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { palette } = this.config;

    for (const act of this.actuators) {
      this._drawShardConduit(ctx, act, palette);
      this._drawDrivenGearAndLinkage(ctx, act, palette);
      this._drawBimetallicStrip(ctx, act, palette);
      this._drawAnchorAndReadout(ctx, act, palette);
    }

    this._drawThermalSparks(ctx, palette);
  }

  _spawnThermalSparks(x, y, tone, count) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 26 + Math.random() * 52;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 12,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        tone,
      });
    }
  }

  _drawShardConduit(ctx, act, palette) {
    if (!act.shard) return;
    const { tipX, tipY, shard, contactEngaged } = act;

    ctx.save();
    // Articulated linkage conduit connecting bimetallic tip to its Symmetry Shard
    ctx.strokeStyle = contactEngaged
      ? 'rgba(251, 191, 36, 0.58)'
      : 'rgba(222, 156, 154, 0.22)';
    ctx.lineWidth = contactEngaged ? 2.2 : 1.3;
    ctx.setLineDash(contactEngaged ? [] : [5, 6]);
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(shard.x, shard.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Animated mechanical pulse packet traveling from actuator to shard
    if (contactEngaged || shard.aligned) {
      const px = tipX + (shard.x - tipX) * act.conduitPulsePos;
      const py = tipY + (shard.y - tipY) * act.conduitPulsePos;
      ctx.fillStyle = contactEngaged ? palette.amberBright : palette.roseGoldLight;
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawDrivenGearAndLinkage(ctx, act, palette) {
    const { anchorX, anchorY, baseAngle, tipX, tipY, gearAngle, contactEngaged } = act;
    // Place driven mechanical cam gear offset behind anchor along strip axis
    const gearX = anchorX + Math.cos(baseAngle) * 34;
    const gearY = anchorY + Math.sin(baseAngle) * 34;
    const gearR = 16;

    ctx.save();
    ctx.translate(gearX, gearY);
    ctx.rotate(gearAngle);

    // Mini driven escapement gear
    ctx.fillStyle = '#240f2d';
    ctx.strokeStyle = contactEngaged ? palette.amberBright : 'rgba(222, 156, 154, 0.55)';
    ctx.lineWidth = 1.4;
    const teeth = 10;
    ctx.beginPath();
    for (let i = 0; i < teeth; i += 1) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = a0 + (Math.PI / teeth) * 0.55;
      const rOut = gearR + 3.5;
      ctx.lineTo(Math.cos(a0) * gearR, Math.sin(a0) * gearR);
      ctx.lineTo(Math.cos(a0 + 0.08) * rOut, Math.sin(a0 + 0.08) * rOut);
      ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
      ctx.lineTo(Math.cos(a1 + 0.08) * gearR, Math.sin(a1 + 0.08) * gearR);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cam crank pin rotating with the gear
    const crankPinX = Math.cos(0) * (gearR * 0.62);
    const crankPinY = Math.sin(0) * (gearR * 0.62);
    ctx.fillStyle = palette.amber;
    ctx.beginPath();
    ctx.arc(crankPinX, crankPinY, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // World-space crank pin coordinates for articulated push-rod connecting to strip tip
    const worldPinX = gearX + Math.cos(gearAngle) * (gearR * 0.62);
    const worldPinY = gearY + Math.sin(gearAngle) * (gearR * 0.62);

    ctx.save();
    ctx.strokeStyle = 'rgba(243, 208, 202, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(worldPinX, worldPinY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    ctx.restore();
  }

  _drawBimetallicStrip(ctx, act, palette) {
    const pts = act.arcPoints;
    if (pts.length < 2) return;

    const halfThick = 3.2;
    const refT = this.config.bimetallic.referenceTemp;
    const isHot = act.temperature >= refT;
    const heatNorm = Math.min(1, Math.abs(act.temperature - refT) / 45);

    // Draw bonded dual layers: Amber (high-expansion) and Rose Gold / Amethyst (low-expansion)
    const drawLayerOffset = (offsetSign, color, width) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();

      for (let i = 0; i < pts.length; i += 1) {
        const pt = pts[i];
        const nx = Math.cos(pt.angle + Math.PI / 2) * halfThick * offsetSign;
        const ny = Math.sin(pt.angle + Math.PI / 2) * halfThick * offsetSign;
        if (i === 0) ctx.moveTo(pt.x + nx, pt.y + ny);
        else ctx.lineTo(pt.x + nx, pt.y + ny);
      }
      ctx.stroke();
      ctx.restore();
    };

    const amberLayerColor = isHot
      ? `rgba(245, 158, 11, ${0.72 + heatNorm * 0.28})`
      : `rgba(165, 98, 219, ${0.65 + heatNorm * 0.3})`;
    drawLayerOffset(1, amberLayerColor, 3.2);
    drawLayerOffset(-1, palette.roseGold, 3.2);

    // Metallic rivets along centerline seam
    ctx.save();
    ctx.fillStyle = palette.roseGoldLight;
    for (let i = 2; i < pts.length - 1; i += 4) {
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Glowing bimetallic tip jewel
    ctx.save();
    ctx.fillStyle = act.contactEngaged ? palette.amberBright : palette.roseGoldLight;
    ctx.strokeStyle = '#12071a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(act.tipX, act.tipY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawAnchorAndReadout(ctx, act, palette) {
    const { anchorX, anchorY, temperature, targetTemp, bendAngle, contactEngaged } = act;

    ctx.save();
    // Riveted mechanical mount base
    ctx.fillStyle = '#1d0c28';
    ctx.strokeStyle = contactEngaged ? palette.amberBright : palette.roseGold;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(anchorX, anchorY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Mini thermal target arc around anchor
    const targetNorm = targetTemp / 100;
    const currentNorm = temperature / 100;
    const startA = -Math.PI * 0.8;
    const spanA = Math.PI * 1.6;

    ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(anchorX, anchorY, 18, startA, startA + spanA);
    ctx.stroke();

    ctx.strokeStyle = temperature >= this.config.bimetallic.referenceTemp
      ? palette.amberBright
      : palette.amethystBright;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(anchorX, anchorY, 18, startA, startA + spanA * currentNorm);
    ctx.stroke();

    // Target thermal calibration pip
    const pipAngle = startA + spanA * targetNorm;
    ctx.fillStyle = palette.amberBright;
    ctx.beginPath();
    ctx.arc(anchorX + Math.cos(pipAngle) * 18, anchorY + Math.sin(pipAngle) * 18, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Compact live physics telemetry readout (Temperature & Bend Angle in degrees)
    const bendDeg = Math.round((bendAngle * 180) / Math.PI);
    const sign = bendDeg > 0 ? '+' : '';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = contactEngaged ? palette.amberBright : palette.textMuted;
    ctx.fillText(`${Math.round(temperature)}°  ${sign}${bendDeg}°`, anchorX, anchorY + 23);
    ctx.restore();
  }

  _drawThermalSparks(ctx, palette) {
    for (const s of this.sparks) {
      const alpha = Math.max(0, s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.tone === 'amber' ? palette.amberBright : palette.amethystBright;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.2 * alpha + 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
