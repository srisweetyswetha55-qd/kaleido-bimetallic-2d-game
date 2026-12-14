/**
 * Normalizes an angle into [-PI, PI].
 * @param {number} rad
 * @returns {number}
 */
function normalizeAngle(rad) {
  let a = rad % (Math.PI * 2);
  if (a > Math.PI) a -= Math.PI * 2;
  if (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Interactive geometric crystal shard that players rotate into symmetry alignment.
 */
export class GeometricShard {
  /**
   * @param {{
   *   id: number,
   *   x: number,
   *   y: number,
   *   shape: 'diamond'|'hexPrism'|'triBlade'|'octaStar',
   *   polarity: 'amber'|'amethyst',
   *   targetAngle: number,
   *   initialOffsetSteps: number,
   *   symmetryStep?: number,
   *   radius?: number
   * }} options
   */
  constructor(options) {
    this.id = options.id;
    this.x = options.x;
    this.y = options.y;
    this.shape = options.shape;
    this.polarity = options.polarity;
    this.radius = options.radius ?? 30;

    this.stepAngle = options.stepAngle ?? Math.PI / 4; // 45° default, 30° for Fractured Symmetry
    this.targetAngle = options.targetAngle;
    this.symmetryPeriod = options.symmetryStep ?? Math.PI * 2;

    this.angle = this.targetAngle + options.initialOffsetSteps * this.stepAngle;
    this.desiredAngle = this.angle;

    this.aligned = false;
    this.wasAligned = false;
    this.scored = false;

    this.hovered = false;
    this.linked = false;
    this.hoverGlow = 0;
    this.alignGlow = 0;
    this.alignBurst = 0;
    this.rotateFlash = 0;
    this.time = 0;
  }

  /**
   * Rotates the shard by N discrete 45-degree steps.
   * @param {number} steps
   */
  rotateBySteps(steps) {
    if (steps === 0) return;
    this.desiredAngle += steps * this.stepAngle;
    this.rotateFlash = 1;
  }

  /**
   * Computes shortest angular error to any valid symmetric orientation.
   * @returns {number} Unsigned error in radians [0, PI]
   */
  getAlignmentError() {
    const period = this.symmetryPeriod;
    let diff = (this.angle - this.targetAngle) % period;
    if (diff < 0) diff += period;
    if (diff > period / 2) diff = period - diff;
    return Math.abs(diff);
  }

  /**
   * Computes shortest signed error from current angle to nearest target symmetry angle.
   * @returns {number}
   */
  getSignedAlignmentDelta() {
    const period = this.symmetryPeriod;
    let diff = (this.targetAngle - this.angle) % period;
    if (diff > period / 2) diff -= period;
    if (diff < -period / 2) diff += period;
    return diff;
  }

  /**
   * Updates smooth rotational spring, alignment state, and feedback timers.
   * @param {number} dt
   * @returns {{ justAligned: boolean, justBroken: boolean }}
   */
  update(dt) {
    this.time += dt;
    this.rotateFlash = Math.max(0, this.rotateFlash - dt * 2.5);
    this.alignBurst = Math.max(0, this.alignBurst - dt * 1.6);

    const targetHover = this.hovered || this.linked ? 1 : 0;
    this.hoverGlow += (targetHover - this.hoverGlow) * Math.min(1, dt * 12);

    // Smooth exponential interpolation toward desired rotation
    const lerp = 1 - Math.exp(-15 * dt);
    this.angle += (this.desiredAngle - this.angle) * lerp;

    // Check alignment against nearest valid symmetry orientation
    const error = this.getAlignmentError();
    const settling = Math.abs(this.desiredAngle - this.angle) < 0.08;
    const isAlignedNow = error <= 0.09 && settling;

    this.wasAligned = this.aligned;
    this.aligned = isAlignedNow;

    const targetAlignGlow = this.aligned ? 1 : 0;
    this.alignGlow += (targetAlignGlow - this.alignGlow) * Math.min(1, dt * 8);

    let justAligned = false;
    let justBroken = false;

    if (this.aligned && !this.wasAligned) {
      this.alignBurst = 1;
      justAligned = true;
    } else if (!this.aligned && this.wasAligned) {
      justBroken = true;
    }

    return { justAligned, justBroken };
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} palette
   * @param {import('../assets/AssetManager.js').AssetManager} [assets]
   */
  render(ctx, palette, assets = null) {
    this._drawTargetGhost(ctx, palette);
    this._drawAlignmentIndicator(ctx, palette);
    this._drawAlignBurst(ctx, palette);
    this._drawShardShape(ctx, palette, assets);
  }

  _drawTargetGhost(ctx, palette) {
    const r = this.radius + 11;
    const tx = this.x + Math.cos(this.targetAngle) * r;
    const ty = this.y + Math.sin(this.targetAngle) * r;

    ctx.save();
    // Subtle axial target guide ray from shard center
    ctx.strokeStyle = this.aligned
      ? 'rgba(251, 191, 36, 0.55)'
      : 'rgba(222, 156, 154, 0.25)';
    ctx.lineWidth = this.aligned ? 2 : 1.2;
    ctx.setLineDash(this.aligned ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);

    // Target notch diamond showing exact symmetry lock point
    ctx.translate(tx, ty);
    ctx.rotate(this.targetAngle);
    ctx.fillStyle = this.aligned ? palette.amberBright : 'rgba(222, 156, 154, 0.42)';
    ctx.strokeStyle = this.aligned ? palette.roseGoldLight : 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(0, -4.5);
    ctx.lineTo(-4, 0);
    ctx.lineTo(0, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawAlignmentIndicator(ctx, palette) {
    const ringR = this.radius + 11;
    const error = this.getAlignmentError();
    const closeness = Math.max(0, 1 - error / (Math.PI / 2));

    ctx.save();
    ctx.translate(this.x, this.y);

    // Base Dark Plum / Rose Gold ring
    ctx.strokeStyle = this.aligned
      ? 'rgba(251, 191, 36, 0.72)'
      : `rgba(222, 156, 154, ${0.18 + closeness * 0.28 + this.hoverGlow * 0.3})`;
    ctx.lineWidth = this.aligned ? 2.5 : 1.5 + this.hoverGlow * 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, ringR, 0, Math.PI * 2);
    ctx.stroke();

    // Angular delta arc guiding player rotation toward target notch
    if (!this.aligned) {
      const delta = this.getSignedAlignmentDelta();
      if (Math.abs(delta) > 0.04) {
        const startA = normalizeAngle(this.angle);
        const endA = normalizeAngle(this.angle + delta);
        ctx.strokeStyle = closeness > 0.65
          ? 'rgba(245, 158, 11, 0.65)'
          : 'rgba(165, 98, 219, 0.5)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, ringR + 4, startA, endA, delta < 0);
        ctx.stroke();
      }
    }

    // Hover / Linked interactive corner brackets
    if (this.hoverGlow > 0.05) {
      const b = ringR + 8;
      const arm = 7;
      ctx.strokeStyle = palette.roseGoldLight;
      ctx.globalAlpha = this.hoverGlow * 0.85;
      ctx.lineWidth = 1.6;
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        ctx.beginPath();
        ctx.moveTo(sx * b, sy * (b - arm));
        ctx.lineTo(sx * b, sy * b);
        ctx.lineTo(sx * (b - arm), sy * b);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  _drawAlignBurst(ctx, palette) {
    if (this.alignBurst <= 0) return;

    const progress = 1 - this.alignBurst;
    const r = this.radius + progress * 68;

    ctx.save();
    ctx.globalAlpha = this.alignBurst * 0.85;
    ctx.strokeStyle = palette.amberBright;
    ctx.lineWidth = 3 * this.alignBurst;
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawShardShape(ctx, palette, assets = null) {
    const r = this.radius;
    const isAmber = this.polarity === 'amber';
    const lightTone = this.aligned
      ? palette.amberBright
      : isAmber
        ? palette.amber
        : palette.amethystBright;
    const darkTone = isAmber ? palette.amberDark : palette.amethystDark;
    const spriteKey = `sprite.shard.${this.shape}`;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Alignment or hover glow behind crystal
    const glowStrength = Math.max(this.alignGlow * 0.45, this.hoverGlow * 0.25, this.rotateFlash * 0.3);
    if (glowStrength > 0.02) {
      const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 1.95);
      glow.addColorStop(0, `rgba(251, 191, 36, ${glowStrength})`);
      glow.addColorStop(0.55, `rgba(126, 61, 179, ${glowStrength * 0.7})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.95, 0, Math.PI * 2);
      ctx.fill();
    }

    if (assets && assets.isReady(spriteKey)) {
      const size = r * 2.4;
      assets.drawSprite(ctx, spriteKey, 0, 0, size, size, this.angle);
      ctx.restore();
      return;
    }

    ctx.rotate(this.angle);

    // Distinct geometric shard silhouettes
    this._traceShape(ctx, r);

    const grad = ctx.createLinearGradient(-r, -r, r, r);
    grad.addColorStop(0, lightTone);
    grad.addColorStop(0.55, darkTone);
    grad.addColorStop(1, '#1d0b28');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = this.aligned ? palette.amberBright : palette.roseGold;
    ctx.lineWidth = this.aligned ? 2.4 : 1.75;
    ctx.stroke();

    // Orientation crest needle pointing clearly along shard angle (0 rad)
    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r + 6, 0);
    ctx.stroke();

    ctx.fillStyle = this.aligned ? palette.amberBright : palette.roseGoldLight;
    ctx.beginPath();
    ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _traceShape(ctx, r) {
    ctx.beginPath();
    if (this.shape === 'triBlade') {
      ctx.moveTo(r * 1.1, 0);
      ctx.lineTo(-r * 0.72, -r * 0.78);
      ctx.lineTo(-r * 0.38, 0);
      ctx.lineTo(-r * 0.72, r * 0.78);
    } else if (this.shape === 'hexPrism') {
      ctx.moveTo(r * 1.08, 0);
      ctx.lineTo(r * 0.4, -r * 0.72);
      ctx.lineTo(-r * 0.65, -r * 0.52);
      ctx.lineTo(-r * 0.95, 0);
      ctx.lineTo(-r * 0.65, r * 0.52);
      ctx.lineTo(r * 0.4, r * 0.72);
    } else if (this.shape === 'octaStar') {
      ctx.moveTo(r * 1.12, 0);
      ctx.lineTo(r * 0.3, -r * 0.32);
      ctx.lineTo(0, -r * 0.88);
      ctx.lineTo(-r * 0.32, -r * 0.32);
      ctx.lineTo(-r * 0.92, 0);
      ctx.lineTo(-r * 0.32, r * 0.32);
      ctx.lineTo(0, r * 0.88);
      ctx.lineTo(r * 0.3, r * 0.32);
    } else {
      // 'diamond' default kite prism
      ctx.moveTo(r * 1.1, 0);
      ctx.lineTo(-r * 0.12, -r * 0.74);
      ctx.lineTo(-r * 0.9, 0);
      ctx.lineTo(-r * 0.12, r * 0.74);
    }
    ctx.closePath();
  }
}
