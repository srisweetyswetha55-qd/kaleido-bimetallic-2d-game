/**
 * Fragile Heart Crystal Payload suspended on a bimetallic balance cradle.
 * Simulates gravity-driven slope sliding, vertical drop/bounce physics,
 * movement detection, balance-state damage prevention, and instability visuals.
 */
export class CrystalPayload {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    const { center } = config.layout;

    this.baseX = center.x;
    this.baseY = center.y - 4;

    // 2D cradle kinematics
    this.offsetX = 0;
    this.vx = 0;
    this.heightOffset = 0;
    this.vyLift = 0;
    this.cradleTilt = 0;

    this.x = this.baseX;
    this.y = this.baseY;
    this.speed = 0;
    this.time = 0;

    // Stability & state flags
    this.stability = 100;
    this.isMoving = false;
    this.isBalanced = true;
    this.isFractured = false;
    this.damageBlocked = true;

    this.impactFlash = 0;
    this.damageCooldown = 0;
    this.justImpacted = false;
    this.justFractured = false;
    this.fractureParticles = [];
  }

  /** Resets stability and cradle physics (used on stage start or reforge). */
  reset() {
    this.offsetX = 0;
    this.vx = 0;
    this.heightOffset = 0;
    this.vyLift = 0;
    this.cradleTilt = 0;
    this.x = this.baseX;
    this.y = this.baseY;
    this.speed = 0;
    this.stability = 100;
    this.isMoving = false;
    this.isBalanced = true;
    this.isFractured = false;
    this.damageBlocked = true;
    this.impactFlash = 0;
    this.damageCooldown = 0;
    this.justImpacted = false;
    this.justFractured = false;
    this.fractureParticles = [];
  }

  /**
   * Runs gravity, beam coupling, movement detection, and stability updates.
   * @param {number} dt
   * @param {{
   *   beam?: import('../gameplay/TiltingBeamSystem.js').TiltingBeamSystem,
   *   actuators?: Array<object>,
   *   player?: import('./PlayerShard.js').PlayerShard,
   *   heatTierId?: string,
   *   externalStabilityDelta?: number,
   *   playerPulsed?: boolean
   * }} state
   * @returns {{
   *   stability: number,
   *   isBalanced: boolean,
   *   isMoving: boolean,
   *   isFractured: boolean,
   *   speed: number
   * }}
   */
  update(dt, state = {}) {
    this.time += dt;
    this.impactFlash = Math.max(0, this.impactFlash - dt * 2.2);
    this.damageCooldown = Math.max(0, this.damageCooldown - dt);
    this.justImpacted = false;
    this.justFractured = false;

    const cCfg = this.config.crystalPayload;
    const {
      beam = null,
      actuators = [],
      player = null,
      heatTierId = 'temperate',
      externalStabilityDelta = 0,
      playerPulsed = false,
    } = state;

    if (this.isFractured) {
      this._updateParticles(dt);
      return this._snapshot();
    }

    // 1. Read live beam tilt directly from TiltingBeamSystem (or fallback to actuator tilt)
    if (beam) {
      this.cradleTilt = beam.angle;
    } else {
      let asymmetricBend = 0;
      for (const act of actuators) {
        const side = Math.sign(act.anchorX - this.baseX);
        asymmetricBend += act.bendAngle * side;
      }
      const targetTilt = Math.max(-0.28, Math.min(0.28, asymmetricBend * 0.14));
      this.cradleTilt += (targetTilt - this.cradleTilt) * Math.min(1, dt * 5);
    }

    // 2. Gravity along tilted curved cradle: a = g * sin(tilt) - g * bowlSlope
    const gravitySlide = cCfg.gravity * Math.sin(this.cradleTilt);
    const bowlSlope = 2 * cCfg.cradleCurve * this.offsetX;
    const restoringForce = -cCfg.gravity * bowlSlope * 0.35;

    let accelX = gravitySlide + restoringForce;

    // 3. Player proximity stabilization & pulse recovery
    if (player) {
      const dist = Math.hypot(player.x - this.x, player.y - this.y);
      if (dist <= cCfg.stabilizeRadius) {
        const proximity = 1 - dist / cCfg.stabilizeRadius;
        accelX += -Math.sign(this.offsetX) * cCfg.stabilizeForce * proximity * (Math.abs(this.offsetX) > 2 ? 1 : 0);
        this.vx *= Math.exp(-3.5 * proximity * dt);

        if (playerPulsed) {
          this.vx *= 0.35;
          this.offsetX *= 0.5;
          this.vyLift = Math.max(this.vyLift, 55);
        }
      }
    }

    // Jolt vertically during critical thermal shocks
    if (externalStabilityDelta < -1.5 && this.heightOffset <= 1) {
      this.vyLift = Math.max(this.vyLift, 110);
    }

    // Integrate horizontal motion
    this.vx += accelX * dt;
    this.vx *= Math.exp(-cCfg.damping * dt);
    this.offsetX += this.vx * dt;

    // 4. Downward vertical gravity & cradle landing bounce
    if (this.heightOffset > 0 || this.vyLift > 0) {
      this.vyLift -= cCfg.gravity * dt;
      this.heightOffset += this.vyLift * dt;

      if (this.heightOffset <= 0) {
        const impactVy = Math.abs(this.vyLift);
        this.heightOffset = 0;

        if (impactVy > 48) {
          this.vyLift = impactVy * cCfg.restitution;
          if (!this._checkBalancedState(cCfg) && impactVy > 135) {
            this._applyStabilityDamage((impactVy - 135) * 0.045);
          }
        } else {
          this.vyLift = 0;
        }
      }
    }

    // 5. Cradle end-stop collision check
    if (Math.abs(this.offsetX) >= cCfg.maxTravel) {
      this.offsetX = Math.sign(this.offsetX) * cCfg.maxTravel;
      const wallImpact = Math.abs(this.vx);
      this.vx = -this.vx * cCfg.restitution;

      if (wallImpact > 28 && this.damageCooldown <= 0) {
        this.damageCooldown = 0.45;
        this._applyStabilityDamage(4.5);
      }
    }

    // Update final 2D world coordinates along the rotating balance beam
    if (beam) {
      const surfacePos = beam.getSurfacePoint(this.offsetX, this.heightOffset);
      this.x = surfacePos.x;
      this.y = surfacePos.y;
    } else {
      const curveDrop = cCfg.cradleCurve * this.offsetX * this.offsetX;
      this.x = this.baseX + this.offsetX * Math.cos(this.cradleTilt);
      this.y = this.baseY + curveDrop + this.offsetX * Math.sin(this.cradleTilt) - this.heightOffset;
    }

    this.speed = Math.hypot(this.vx, this.vyLift);
    this.isMoving = this.speed > 10 || Math.abs(this.offsetX) > 3;
    this.isBalanced = this._checkBalancedState(cCfg);

    // 6. Prevent crystal damage when balanced; track wear when unstable
    if (this.isBalanced) {
      this.damageBlocked = true;
      const safeExternal = heatTierId === 'overheat'
        ? externalStabilityDelta
        : Math.max(0, externalStabilityDelta);
      this.stability = Math.min(100, Math.max(0, this.stability + safeExternal + 1.4 * dt));
    } else {
      this.damageBlocked = false;
      const movementWear = this.speed > 45 ? (this.speed / 130) * 1.9 * dt : 0;
      this.stability = Math.min(
        100,
        Math.max(0, this.stability + externalStabilityDelta - movementWear)
      );
      if (movementWear > 0.01 && Math.random() < dt * 8) {
        this._spawnFractureSparks(1);
      }
    }

    if (this.stability <= 0) {
      this.stability = 0;
      this.isFractured = true;
      this.justFractured = true;
      this._spawnFractureSparks(18);
    }

    this._updateParticles(dt);
    return this._snapshot();
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @param {boolean} [drawOwnCradle=false]
   */
  render(ctx, drawOwnCradle = false) {
    const { palette } = this.config;

    if (drawOwnCradle) {
      this._drawCradleBeam(ctx, palette);
    }
    this._drawCrystalBody(ctx, palette);
    this._drawParticles(ctx, palette);
    this._drawStatusReadout(ctx, palette);
  }

  _checkBalancedState(cCfg) {
    return (
      Math.abs(this.offsetX) <= cCfg.balanceZone &&
      Math.hypot(this.vx, this.vyLift) <= cCfg.balanceMaxSpeed &&
      this.heightOffset <= 3 &&
      Math.abs(this.cradleTilt) <= 0.14
    );
  }

  _applyStabilityDamage(amount) {
    if (this.isBalanced || amount <= 0) return;
    this.stability = Math.max(0, this.stability - amount);
    this.impactFlash = 1;
    this.justImpacted = true;
    this._spawnFractureSparks(6);
  }

  _spawnFractureSparks(count) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 68;
      this.fractureParticles.push({
        x: this.x,
        y: this.y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        life: 0.38 + Math.random() * 0.28,
        maxLife: 0.66,
      });
    }
  }

  _updateParticles(dt) {
    const g = this.config.crystalPayload.gravity * 0.45;
    for (let i = this.fractureParticles.length - 1; i >= 0; i -= 1) {
      const p = this.fractureParticles[i];
      p.vy += g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.fractureParticles.splice(i, 1);
      }
    }
  }

  _snapshot() {
    return {
      stability: this.stability,
      isBalanced: this.isBalanced,
      isMoving: this.isMoving,
      isFractured: this.isFractured,
      justImpacted: this.justImpacted,
      justFractured: this.justFractured,
      speed: this.speed,
    };
  }

  _drawCradleBeam(ctx, palette) {
    const cCfg = this.config.crystalPayload;
    const span = cCfg.maxTravel + 8;

    ctx.save();
    ctx.translate(this.baseX, this.baseY + 18);
    ctx.rotate(this.cradleTilt);

    // Curved bimetallic balance rail
    ctx.strokeStyle = this.isBalanced
      ? 'rgba(222, 156, 154, 0.55)'
      : 'rgba(251, 191, 36, 0.72)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let ox = -span; ox <= span; ox += 8) {
      const cy = cCfg.cradleCurve * ox * ox;
      if (ox === -span) ctx.moveTo(ox, cy);
      else ctx.lineTo(ox, cy);
    }
    ctx.stroke();

    // Safe balance zone bracket markers
    const bz = cCfg.balanceZone;
    ctx.strokeStyle = this.isBalanced ? palette.amethystBright : 'rgba(222, 156, 154, 0.35)';
    ctx.lineWidth = 1.6;
    for (const sx of [-bz, bz]) {
      ctx.beginPath();
      ctx.moveTo(sx, -5);
      ctx.lineTo(sx, 6);
      ctx.stroke();
    }

    // End-stop bumpers
    ctx.fillStyle = palette.roseGold;
    for (const ex of [-span, span]) {
      const ey = cCfg.cradleCurve * ex * ex;
      ctx.beginPath();
      ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawCrystalBody(ctx, palette) {
    const instability = 1 - this.stability / 100;
    const jitterAmp = this.isFractured
      ? 0
      : (!this.isBalanced ? 1.5 : 0) + instability * 2.8;
    const jx = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;
    const jy = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;

    const r = 17;

    ctx.save();
    ctx.translate(this.x + jx, this.y + jy);

    if (this.isFractured) {
      // Shattered plinth silhouette
      ctx.strokeStyle = palette.amber;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      return;
    }

    // Instability or balanced protective aura
    const auraR = r * 2.1;
    const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, auraR);
    if (this.impactFlash > 0.1 || !this.isBalanced) {
      aura.addColorStop(0, `rgba(251, 191, 36, ${0.35 + this.impactFlash * 0.35})`);
      aura.addColorStop(0.6, 'rgba(133, 75, 84, 0.24)');
    } else {
      aura.addColorStop(0, 'rgba(165, 98, 219, 0.38)');
      aura.addColorStop(0.6, 'rgba(222, 156, 154, 0.16)');
    }
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Tilt crystal with velocity and cradle slope
    ctx.rotate(this.cradleTilt + this.vx * 0.0012);

    // Faceted Royal Amethyst & Rose Gold payload crystal
    const grad = ctx.createLinearGradient(-r, -r, r, r);
    grad.addColorStop(0, this.impactFlash > 0.2 ? palette.amberBright : palette.amethystBright);
    grad.addColorStop(0.55, palette.amethystDark);
    grad.addColorStop(1, '#12071a');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.25);
    ctx.lineTo(r * 0.82, -r * 0.15);
    ctx.lineTo(r * 0.54, r * 0.95);
    ctx.lineTo(-r * 0.54, r * 0.95);
    ctx.lineTo(-r * 0.82, -r * 0.15);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = !this.isBalanced || this.impactFlash > 0.1
      ? palette.amberBright
      : palette.roseGoldLight;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Progressive fracture lines as stability drops
    if (this.stability < 75) {
      ctx.strokeStyle = palette.amberBright;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-4, -8);
      ctx.lineTo(2, 0);
      ctx.lineTo(-3, 7);
      if (this.stability < 45) {
        ctx.moveTo(2, 0);
        ctx.lineTo(8, -4);
        ctx.moveTo(0, 4);
        ctx.lineTo(6, 10);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawParticles(ctx, palette) {
    for (const p of this.fractureParticles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = palette.amberBright;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2 * alpha + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawStatusReadout(ctx, palette) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';

    if (this.isFractured) {
      ctx.fillStyle = palette.amberBright;
      ctx.fillText('CRYSTAL FRACTURED — PRESS SPACE / R TO REFORGE', this.baseX, this.baseY + 56);
    } else if (!this.isBalanced) {
      ctx.fillStyle = palette.amberBright;
      ctx.fillText('UNSTABLE — BALANCE BEAM NEAR CORE', this.baseX, this.baseY + 56);
    } else {
      ctx.fillStyle = palette.roseGoldLight;
      ctx.globalAlpha = 0.72;
      ctx.fillText('PAYLOAD BALANCED', this.baseX, this.baseY + 56);
    }

    ctx.restore();
  }
}
