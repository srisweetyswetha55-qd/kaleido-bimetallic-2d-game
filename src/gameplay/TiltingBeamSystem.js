/**
 * Rotating bimetallic balance beam with rigid-body torque, weight distribution,
 * unstable-position detection, and smooth rotational physics.
 */
export class TiltingBeamSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    const { center } = config.layout;

    this.pivotX = center.x;
    this.pivotY = center.y + 14;
    this.halfLength = config.tiltingBeam.halfLength;

    this.angle = 0;
    this.angularVelocity = 0;
    this.time = 0;

    this.leftWeight = 0;
    this.rightWeight = 0;
    this.netTorque = 0;
    this.weightImbalance = 0;

    /** @type {'level'|'tilting'|'critical'} */
    this.zone = 'level';
    this.isUnstable = false;
  }

  reset() {
    this.angle = 0;
    this.angularVelocity = 0;
    this.leftWeight = 0;
    this.rightWeight = 0;
    this.netTorque = 0;
    this.weightImbalance = 0;
    this.zone = 'level';
    this.isUnstable = false;
  }

  /**
   * Computes exact 2D world coordinates on the rotated curved beam surface.
   * @param {number} offsetX - Signed distance along the beam [-halfLength, halfLength]
   * @param {number} [heightOffset=0] - Vertical lift above the beam surface
   * @returns {{ x: number, y: number }}
   */
  getSurfacePoint(offsetX, heightOffset = 0) {
    const curve = this.config.crystalPayload.cradleCurve;
    const yLocal = curve * offsetX * offsetX - 16 - heightOffset;
    const cos = Math.cos(this.angle);
    const sin = Math.sin(this.angle);

    return {
      x: this.pivotX + offsetX * cos - yLocal * sin,
      y: this.pivotY + offsetX * sin + yLocal * cos,
    };
  }

  /**
   * Runs rotational torque and balance calculations.
   * @param {number} dt
   * @param {{
   *   actuators?: Array<object>,
   *   payload?: import('../entities/CrystalPayload.js').CrystalPayload,
   *   player?: import('../entities/PlayerShard.js').PlayerShard,
   *   heatTierId?: string
   * }} state
   * @returns {{
   *   angle: number,
   *   angularVelocity: number,
   *   zone: 'level'|'tilting'|'critical',
   *   isUnstable: boolean,
   *   weightImbalance: number
   * }}
   */
  update(dt, state = {}) {
    this.time += dt;
    const bCfg = this.config.tiltingBeam;
    const cCfg = this.config.crystalPayload;
    const {
      actuators = [],
      payload = null,
      player = null,
      heatTierId = 'temperate',
      torqueScale = 1,
    } = state;

    // 1. Left & right bimetallic thermal weight loads
    let leftLoad = 0;
    let rightLoad = 0;
    for (const act of actuators) {
      const side = Math.sign(act.anchorX - this.pivotX);
      const load = Math.abs(act.bendAngle) * (act.temperature >= this.config.bimetallic.referenceTemp ? 1.1 : 0.7);
      if (side < 0) leftLoad += load;
      else if (side > 0) rightLoad += load;
    }

    // 2. Crystal payload gravitational weight torque: tau = m * g * r * cos(theta)
    let crystalTorque = 0;
    let crystalBias = 0;
    if (payload && !payload.isFractured) {
      const mass = cCfg.mass || 1.8;
      crystalTorque = mass * 6.5 * payload.offsetX * Math.cos(this.angle);
      crystalBias = payload.offsetX / 45;
    }

    // 3. Player proximity counterweight torque (stepping onto high arm pulls it level)
    let playerTorque = 0;
    let playerLeft = 0;
    let playerRight = 0;
    if (player) {
      const dist = Math.hypot(player.x - this.pivotX, player.y - this.pivotY);
      if (dist <= 155) {
        const proximity = 1 - dist / 155;
        const dx = Math.max(-this.halfLength, Math.min(this.halfLength, player.x - this.pivotX));
        playerTorque = dx * bCfg.playerTorqueGain * proximity;
        if (dx < 0) playerLeft = Math.abs(dx / this.halfLength) * proximity;
        else playerRight = Math.abs(dx / this.halfLength) * proximity;
      }
    }

    // 4. Thermal turbulence during Surge / Overheat
    let thermalTurbulence = 0;
    if (heatTierId === 'surge') {
      thermalTurbulence = Math.sin(this.time * 4.4) * 52;
    } else if (heatTierId === 'overheat') {
      thermalTurbulence = Math.sin(this.time * 9.2) * 125;
    }

    const bimetallicTorque = (rightLoad - leftLoad) * bCfg.bimetallicTorqueGain * torqueScale;
    const springTorque = -bCfg.restoringSpring * this.angle;

    this.leftWeight = leftLoad + playerLeft + Math.max(0, -crystalBias);
    this.rightWeight = rightLoad + playerRight + Math.max(0, crystalBias);
    this.weightImbalance = this.rightWeight - this.leftWeight;

    this.netTorque =
      crystalTorque +
      bimetallicTorque +
      playerTorque +
      thermalTurbulence +
      springTorque;

    // 5. Rigid-body rotational integration: alpha = (tau - c * omega) / I
    const angularAccel =
      (this.netTorque - bCfg.angularDamping * this.angularVelocity) / bCfg.momentOfInertia;

    this.angularVelocity += angularAccel * dt;
    this.angle += this.angularVelocity * dt;

    if (this.angle > bCfg.maxAngle) {
      this.angle = bCfg.maxAngle;
      this.angularVelocity = Math.min(0, -this.angularVelocity * 0.25);
    } else if (this.angle < -bCfg.maxAngle) {
      this.angle = -bCfg.maxAngle;
      this.angularVelocity = Math.max(0, -this.angularVelocity * 0.25);
    }

    const absAngle = Math.abs(this.angle);
    if (absAngle >= bCfg.criticalAngle) {
      this.zone = 'critical';
    } else if (absAngle >= bCfg.unstableAngle) {
      this.zone = 'tilting';
    } else {
      this.zone = 'level';
    }

    this.isUnstable = this.zone !== 'level' || Math.abs(this.angularVelocity) > 0.35;

    return {
      angle: this.angle,
      angularVelocity: this.angularVelocity,
      zone: this.zone,
      isUnstable: this.isUnstable,
      weightImbalance: this.weightImbalance,
    };
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { palette } = this.config;

    this._drawFulcrumPedestal(ctx, palette);
    this._drawRotatingBeam(ctx, palette);
    this._drawAngleGauge(ctx, palette);
  }

  _drawFulcrumPedestal(ctx, palette) {
    const { pivotX, pivotY } = this;

    ctx.save();
    // Dark Plum fulcrum base triangle
    ctx.fillStyle = '#1d0c28';
    ctx.strokeStyle = this.isUnstable ? palette.amber : palette.roseGold;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY + 2);
    ctx.lineTo(pivotX - 15, pivotY + 24);
    ctx.lineTo(pivotX + 15, pivotY + 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fulcrum axle pin
    ctx.fillStyle = this.zone === 'level' ? palette.roseGoldLight : palette.amberBright;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawRotatingBeam(ctx, palette) {
    const { pivotX, pivotY, halfLength, angle, isUnstable, zone } = this;
    const cCfg = this.config.crystalPayload;

    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(angle);

    // Main bimetallic balance beam arm (curved upper trough + dark plum spine)
    ctx.strokeStyle = zone === 'critical'
      ? palette.amberBright
      : isUnstable
        ? palette.amber
        : palette.roseGold;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let ox = -halfLength; ox <= halfLength; ox += 8) {
      const cy = cCfg.cradleCurve * ox * ox;
      if (ox === -halfLength) ctx.moveTo(ox, cy);
      else ctx.lineTo(ox, cy);
    }
    ctx.stroke();

    // Lower structural Rose Gold truss rib
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-halfLength + 10, 8);
    ctx.lineTo(0, 2);
    ctx.lineTo(halfLength - 10, 8);
    ctx.stroke();

    // Safe balance zone brackets on beam
    const bz = cCfg.balanceZone;
    ctx.strokeStyle = zone === 'level' ? palette.amethystBright : 'rgba(245, 158, 11, 0.6)';
    ctx.lineWidth = 1.6;
    for (const sx of [-bz, bz]) {
      ctx.beginPath();
      ctx.moveTo(sx, -5);
      ctx.lineTo(sx, 6);
      ctx.stroke();
    }

    // End counterweight pans & live load indicators
    this._drawEndPan(ctx, -halfLength, cCfg.cradleCurve * halfLength * halfLength, this.leftWeight, palette, 'left');
    this._drawEndPan(ctx, halfLength, cCfg.cradleCurve * halfLength * halfLength, this.rightWeight, palette, 'right');

    ctx.restore();
  }

  _drawEndPan(ctx, x, y, load, palette, side) {
    const clampedLoad = Math.min(1.5, Math.max(0, load));
    const isHeavy = (side === 'left' && this.weightImbalance < -0.25) ||
                    (side === 'right' && this.weightImbalance > 0.25);

    ctx.save();
    ctx.translate(x, y);

    // End stop jewel
    ctx.fillStyle = isHeavy ? palette.amberBright : palette.roseGold;
    ctx.beginPath();
    ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Suspended counterweight bar hanging vertically in world space (counter-rotate by -angle)
    ctx.rotate(-this.angle);
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(0, 14);
    ctx.stroke();

    const panW = 14;
    const barH = 3 + clampedLoad * 7;
    ctx.fillStyle = isHeavy ? palette.amber : palette.amethyst;
    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 1;
    ctx.fillRect(-panW / 2, 14, panW, barH);
    ctx.strokeRect(-panW / 2, 14, panW, barH);

    ctx.restore();
  }

  _drawAngleGauge(ctx, palette) {
    const { pivotX, pivotY, angle, zone } = this;
    const gaugeY = pivotY + 28;
    const deg = Math.round((angle * 180) / Math.PI);
    const sign = deg > 0 ? '+' : '';

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = zone === 'level' ? palette.textMuted : palette.amberBright;
    ctx.fillText(`BEAM ${sign}${deg}°`, pivotX, gaugeY);
    ctx.restore();
  }
}
