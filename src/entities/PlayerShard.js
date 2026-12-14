/**
 * Controllable Bimetallic Crystal Shard entity.
 * Supports smooth keyboard movement, mouse click-to-glide, multi-source shard rotation
 * (Q/E, Mouse Wheel, Right-Click), bimetallic pulsing, and visual action feedback.
 */
export class PlayerShard {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    const { center } = config.layout;

    this.x = center.x;
    this.y = center.y + 82;
    this.vx = 0;
    this.vy = 0;

    this.angle = -Math.PI / 2;
    this.targetAngle = this.angle;
    this.rotationFeedback = 0;
    this.rotationDir = 1;

    /** @type {'amber'|'amethyst'} */
    this.polarity = 'amber';
    this.pulseTimer = 0;
    this.polarityTimer = 0;
    this.time = 0;

    this.moveTarget = null;
    this.trail = [];
    this.trailSpawnTimer = 0;
    this.pulses = [];
    this.boundaryFlashes = { left: 0, right: 0, top: 0, bottom: 0 };
  }

  /**
   * Processes player input and updates smooth physics and feedback effects.
   * @param {number} dt
   * @param {import('../core/Input.js').Input} input
   * @param {{
   *   consumedLeftClick?: boolean,
   *   consumedRightClick?: boolean,
   *   consumedWheel?: boolean,
   *   consumedKeysQE?: boolean
   * }} [consumed]
   * @returns {{ pulsed: boolean, rotated: boolean, polaritySwitched: boolean }}
   */
  update(dt, input, consumed = {}) {
    this.time += dt;
    this.pulseTimer = Math.max(0, this.pulseTimer - dt);
    this.polarityTimer = Math.max(0, this.polarityTimer - dt);
    this.rotationFeedback = Math.max(0, this.rotationFeedback - dt * 2.4);

    const events = {
      pulsed: false,
      rotated: false,
      polaritySwitched: false,
    };

    const pCfg = this.config.player;
    const axis = input.getMovementAxis();
    const hasKeyboardMove = axis.x !== 0 || axis.y !== 0;

    // Keyboard movement immediately overrides any active mouse waypoint
    if (hasKeyboardMove) {
      this.moveTarget = null;
    }

    // Left-click: click on shard to pulse, or click arena to glide smoothly
    if (!consumed.consumedLeftClick && input.pointer.justPressed && input.pointer.inside) {
      const distToShard = Math.hypot(input.pointer.x - this.x, input.pointer.y - this.y);
      if (distToShard <= pCfg.radius * 1.45) {
        if (this._tryPulse()) {
          events.pulsed = true;
        }
      } else {
        this.moveTarget = this._clampToArena(input.pointer.x, input.pointer.y);
        this._spawnClickMarker(this.moveTarget.x, this.moveTarget.y);
      }
    }

    // Smooth movement acceleration (keyboard or click-to-glide)
    this._updateMovement(dt, axis, hasKeyboardMove, pCfg);

    // Shard rotation controls: Q / E hold, Mouse Wheel, Right-Click snap
    events.rotated = this._updateRotation(dt, input, pCfg, consumed);

    // Spacebar: emit bimetallic pulse & toggle polarity
    if (input.wasKeyPressed('Space')) {
      if (this._tryPulse()) {
        events.pulsed = true;
        events.polaritySwitched = this._tryTogglePolarity();
      }
    }

    // R key: quick polarity shift without pulse
    if (input.wasKeyPressed('KeyR')) {
      events.polaritySwitched = this._tryTogglePolarity();
    }

    this._updateEffects(dt);
    return events;
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @param {import('../assets/AssetManager.js').AssetManager} [assets]
   */
  render(ctx, assets = null) {
    const { palette, layout } = this.config;

    this._drawBoundaryFlashes(ctx, layout.arena, palette);
    this._drawMoveTarget(ctx, palette);
    this._drawTrail(ctx, palette);
    this._drawPulses(ctx, palette);
    this._drawRotationArc(ctx, palette);
    this._drawShardBody(ctx, palette, assets);
  }

  _updateMovement(dt, axis, hasKeyboardMove, pCfg) {
    let dirX = axis.x;
    let dirY = axis.y;

    if (!hasKeyboardMove && this.moveTarget) {
      const dx = this.moveTarget.x - this.x;
      const dy = this.moveTarget.y - this.y;
      const dist = Math.hypot(dx, dy);

      if (dist <= 6) {
        this.moveTarget = null;
      } else {
        const slowRadius = 56;
        const speedFactor = Math.min(1, dist / slowRadius);
        dirX = (dx / dist) * speedFactor;
        dirY = (dy / dist) * speedFactor;
      }
    }

    if (dirX !== 0 || dirY !== 0) {
      this.vx += dirX * pCfg.acceleration * dt;
      this.vy += dirY * pCfg.acceleration * dt;

      const speed = Math.hypot(this.vx, this.vy);
      if (speed > pCfg.maxSpeed) {
        const scale = pCfg.maxSpeed / speed;
        this.vx *= scale;
        this.vy *= scale;
      }
    } else {
      const decay = Math.exp(-pCfg.damping * dt);
      this.vx *= decay;
      this.vy *= decay;
      if (Math.hypot(this.vx, this.vy) < 2) {
        this.vx = 0;
        this.vy = 0;
      }
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Enforce valid arena bounds and flash wall if pushed against edge
    const { arena } = this.config.layout;
    const minX = arena.left + pCfg.radius;
    const maxX = arena.right - pCfg.radius;
    const minY = arena.top + pCfg.radius;
    const maxY = arena.bottom - pCfg.radius;

    if (this.x < minX) {
      this.x = minX;
      this.vx = 0;
      this.boundaryFlashes.left = 0.4;
      if (this.moveTarget) this.moveTarget.x = Math.max(minX, this.moveTarget.x);
    } else if (this.x > maxX) {
      this.x = maxX;
      this.vx = 0;
      this.boundaryFlashes.right = 0.4;
      if (this.moveTarget) this.moveTarget.x = Math.min(maxX, this.moveTarget.x);
    }

    if (this.y < minY) {
      this.y = minY;
      this.vy = 0;
      this.boundaryFlashes.top = 0.4;
      if (this.moveTarget) this.moveTarget.y = Math.max(minY, this.moveTarget.y);
    } else if (this.y > maxY) {
      this.y = maxY;
      this.vy = 0;
      this.boundaryFlashes.bottom = 0.4;
      if (this.moveTarget) this.moveTarget.y = Math.min(maxY, this.moveTarget.y);
    }

    // Spawn smooth motion trail motes when gliding
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > 35) {
      this.trailSpawnTimer += dt;
      if (this.trailSpawnTimer >= 0.028) {
        this.trailSpawnTimer = 0;
        this.trail.push({
          x: this.x,
          y: this.y,
          angle: this.angle,
          life: 0.28,
          maxLife: 0.28,
          polarity: this.polarity,
        });
      }
    }
  }

  _updateRotation(dt, input, pCfg, consumed = {}) {
    let rotated = false;

    if (!consumed.consumedKeysQE) {
      const ccw = input.isKeyDown('KeyQ');
      const cw = input.isKeyDown('KeyE');
      const holdDir = (cw ? 1 : 0) - (ccw ? 1 : 0);

      if (holdDir !== 0) {
        this.targetAngle += holdDir * pCfg.rotateHoldSpeed * dt;
        this.rotationDir = holdDir;
        this.rotationFeedback = 1;
        rotated = true;
      }
    }

    if (!consumed.consumedWheel) {
      const wheelSteps = input.consumeWheelSteps();
      if (wheelSteps !== 0) {
        this.targetAngle += wheelSteps * pCfg.rotateStepRad;
        this.rotationDir = Math.sign(wheelSteps);
        this.rotationFeedback = 1;
        rotated = true;
      }
    }

    if (!consumed.consumedRightClick && input.pointer.rightJustPressed && input.pointer.inside) {
      this.targetAngle += pCfg.snapStepRad;
      this.rotationDir = 1;
      this.rotationFeedback = 1;
      rotated = true;
    }

    const lerpFactor = 1 - Math.exp(-pCfg.angleLerpSpeed * dt);
    this.angle += (this.targetAngle - this.angle) * lerpFactor;

    return rotated;
  }

  _tryPulse() {
    if (this.pulseTimer > 0) return false;
    this.pulseTimer = this.config.player.pulseCooldown;
    this.pulses.push({
      x: this.x,
      y: this.y,
      angle: this.angle,
      radius: this.config.player.radius * 0.7,
      maxRadius: 155,
      life: 0.42,
      maxLife: 0.42,
      polarity: this.polarity,
      kind: 'burst',
    });
    return true;
  }

  _tryTogglePolarity() {
    if (this.polarityTimer > 0) return false;
    this.polarityTimer = this.config.player.polarityCooldown;
    this.polarity = this.polarity === 'amber' ? 'amethyst' : 'amber';
    return true;
  }

  _spawnClickMarker(x, y) {
    this.pulses.push({
      x,
      y,
      angle: 0,
      radius: 26,
      maxRadius: 4,
      life: 0.34,
      maxLife: 0.34,
      polarity: this.polarity,
      kind: 'waypoint',
    });
  }

  _clampToArena(x, y) {
    const { arena } = this.config.layout;
    const r = this.config.player.radius;
    return {
      x: Math.min(arena.right - r, Math.max(arena.left + r, x)),
      y: Math.min(arena.bottom - r, Math.max(arena.top + r, y)),
    };
  }

  _updateEffects(dt) {
    for (let i = this.trail.length - 1; i >= 0; i -= 1) {
      this.trail[i].life -= dt;
      if (this.trail[i].life <= 0) {
        this.trail.splice(i, 1);
      }
    }

    for (let i = this.pulses.length - 1; i >= 0; i -= 1) {
      const p = this.pulses[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.pulses.splice(i, 1);
      }
    }

    for (const edge of ['left', 'right', 'top', 'bottom']) {
      this.boundaryFlashes[edge] = Math.max(0, this.boundaryFlashes[edge] - dt * 1.8);
    }
  }

  _drawBoundaryFlashes(ctx, arena, palette) {
    const flashes = [
      { key: 'left', x1: arena.left, y1: arena.top, x2: arena.left, y2: arena.bottom },
      { key: 'right', x1: arena.right, y1: arena.top, x2: arena.right, y2: arena.bottom },
      { key: 'top', x1: arena.left, y1: arena.top, x2: arena.right, y2: arena.top },
      { key: 'bottom', x1: arena.left, y1: arena.bottom, x2: arena.right, y2: arena.bottom },
    ];

    for (const f of flashes) {
      const alpha = this.boundaryFlashes[f.key];
      if (alpha <= 0) continue;

      ctx.save();
      ctx.strokeStyle = palette.roseGold;
      ctx.globalAlpha = Math.min(0.85, alpha * 2);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(f.x1, f.y1);
      ctx.lineTo(f.x2, f.y2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawMoveTarget(ctx, palette) {
    if (!this.moveTarget) return;
    const { x, y } = this.moveTarget;

    ctx.save();
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.translate(x, y);
    ctx.rotate(this.time * 1.4);
    ctx.strokeStyle = palette.roseGold;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-7, -7, 14, 14);
    ctx.restore();
  }

  _drawTrail(ctx, palette) {
    for (const node of this.trail) {
      const t = node.life / node.maxLife;
      ctx.save();
      ctx.translate(node.x, node.y);
      ctx.rotate(node.angle);
      ctx.globalAlpha = t * 0.34;
      ctx.fillStyle = node.polarity === 'amber' ? palette.amber : palette.amethystBright;
      ctx.beginPath();
      ctx.moveTo(14 * t, 0);
      ctx.lineTo(0, 7 * t);
      ctx.lineTo(-10 * t, 0);
      ctx.lineTo(0, -7 * t);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  _drawPulses(ctx, palette) {
    for (const p of this.pulses) {
      const progress = 1 - p.life / p.maxLife;
      const r = p.radius + (p.maxRadius - p.radius) * progress;
      const alpha = (1 - progress) * 0.78;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = p.polarity === 'amber' ? palette.amberBright : palette.amethystBright;
      ctx.lineWidth = p.kind === 'burst' ? 3 * (1 - progress * 0.5) : 1.8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, r), 0, Math.PI * 2);
      ctx.stroke();

      if (p.kind === 'burst') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1, r * 0.72), -0.45, 0.45);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  _drawRotationArc(ctx, palette) {
    if (this.rotationFeedback <= 0.02) return;
    const r = this.config.player.radius + 13;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = Math.min(0.85, this.rotationFeedback);
    ctx.strokeStyle = palette.amberBright;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    const span = 1.15;
    ctx.beginPath();
    ctx.arc(0, 0, r, -span / 2, span / 2);
    ctx.stroke();

    // Directional arrowhead on rotation arc
    const tipAngle = (this.rotationDir >= 0 ? 1 : -1) * (span / 2);
    const tx = Math.cos(tipAngle) * r;
    const ty = Math.sin(tipAngle) * r;
    ctx.fillStyle = palette.amberBright;
    ctx.beginPath();
    ctx.arc(tx, ty, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawShardBody(ctx, palette, assets = null) {
    const r = this.config.player.radius;
    const isAmber = this.polarity === 'amber';
    const primary = isAmber ? palette.amber : palette.amethystBright;
    const secondary = isAmber ? palette.amberDark : palette.amethystDark;
    const spriteKey = isAmber ? 'sprite.player.amber' : 'sprite.player.amethyst';

    ctx.save();
    ctx.translate(this.x, this.y);

    // Ambient glow under shard
    const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 1.9);
    aura.addColorStop(0, isAmber ? 'rgba(245, 158, 11, 0.34)' : 'rgba(165, 98, 219, 0.36)');
    aura.addColorStop(0.6, 'rgba(222, 156, 154, 0.1)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Outer Rose Gold gimbal ring
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
    ctx.stroke();

    if (assets && assets.isReady(spriteKey)) {
      const size = r * 2.55;
      assets.drawSprite(ctx, spriteKey, 0, 0, size, size, this.angle);
      ctx.restore();
      return;
    }

    // Vector fallback when sprite asset is still loading
    ctx.rotate(this.angle);

    // Upper facet (active polarity) & lower facet (Dark Plum contrast)
    ctx.fillStyle = primary;
    ctx.beginPath();
    ctx.moveTo(r + 4, 0);
    ctx.lineTo(-r * 0.25, -r * 0.68);
    ctx.lineTo(-r * 0.85, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = secondary;
    ctx.beginPath();
    ctx.moveTo(r + 4, 0);
    ctx.lineTo(-r * 0.85, 0);
    ctx.lineTo(-r * 0.25, r * 0.68);
    ctx.closePath();
    ctx.fill();

    // Rose Gold metallic bevel outline & spine
    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r + 4, 0);
    ctx.lineTo(-r * 0.25, -r * 0.68);
    ctx.lineTo(-r * 0.85, 0);
    ctx.lineTo(-r * 0.25, r * 0.68);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = palette.roseGold;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(r + 4, 0);
    ctx.lineTo(-r * 0.85, 0);
    ctx.stroke();

    // Glowing bimetallic core jewel
    ctx.fillStyle = isAmber ? palette.amberBright : palette.roseGoldLight;
    ctx.beginPath();
    ctx.arc(-2, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
