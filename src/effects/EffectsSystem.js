/**
 * Unified Visual Effects & Transition System.
 * Renders shard rotation arcs, circuit activation/fault FX, crystal particles,
 * camera micro-shake, success/failure screen flashes, and smooth scene fades
 * using Dark Plum, Royal Amethyst, Amber, and Rose Gold.
 */
export class EffectsSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.particles = [];
    this.arcs = [];
    this.arcsElectric = [];
    this.rings = [];
    this.callouts = [];

    this.shakeTime = 0;
    this.shakeDuration = 0;
    this.shakeAmp = 0;

    this.successFlash = 0;
    this.failFlash = 0;

    this.transitionAlpha = 0;
    this.transitionTimer = 0;
    this.transitionDuration = 0.55;
  }

  /** Clears transient particles, arcs, flashes, and camera shake between runs. */
  reset() {
    this.particles = [];
    this.arcs = [];
    this.arcsElectric = [];
    this.rings = [];
    this.callouts = [];
    this.shakeTime = 0;
    this.shakeDuration = 0;
    this.shakeAmp = 0;
    this.successFlash = 0;
    this.failFlash = 0;
  }

  /** Triggers a smooth Dark Plum / Rose Gold fade-in transition on scene or level entry. */
  triggerTransition(duration = 0.55) {
    this.transitionDuration = Math.max(0.15, duration);
    this.transitionTimer = this.transitionDuration;
    this.transitionAlpha = 1;
  }

  /** Spawns a crisp orbital arc & crystal glints when a shard rotates. */
  spawnShardRotateFx(x, y, angle = 0) {
    this.arcs.push({
      x,
      y,
      angle,
      radius: 38,
      life: 0.28,
      maxLife: 0.28,
    });

    for (let i = 0; i < 4; i += 1) {
      const a = angle + (i - 1.5) * 0.45;
      const spd = 34 + Math.random() * 38;
      this.particles.push({
        x: x + Math.cos(a) * 24,
        y: y + Math.sin(a) * 24,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 2.6,
        life: 0.28,
        maxLife: 0.28,
        tone: 'roseGold',
        diamond: true,
      });
    }
  }

  /** Spawns celebratory Amber/Rose Gold particles & ring on shard alignment or level clear. */
  spawnSuccessBurst(x, y, label = '') {
    this.rings.push({
      x,
      y,
      startR: 16,
      endR: 92,
      life: 0.48,
      maxLife: 0.48,
      tone: 'amber',
      diamond: false,
    });
    this.spawnCrystalParticles(x, y, 'amber', 10);
    if (label) {
      this._spawnCallout(x, y - 34, label, 'amber');
    }
    this.successFlash = Math.max(this.successFlash, 0.22);
  }

  /** Spawns circuit latch activation shockwaves and golden sparks. */
  spawnCircuitSuccessFx(x, y) {
    this.rings.push({
      x,
      y,
      startR: 10,
      endR: 72,
      life: 0.45,
      maxLife: 0.45,
      tone: 'amber',
      diamond: true,
    });
    this.spawnCrystalParticles(x, y, 'roseGold', 12);
    this._spawnCallout(x, y - 28, 'CIRCUIT LATCHED', 'amber');
    this.successFlash = Math.max(this.successFlash, 0.18);
  }

  /** Spawns jagged electrical fault arcs, screen shake, and warning flash on failure. */
  spawnCircuitFaultFx(x, y, reason = 'FAULT') {
    this.triggerShake(5.5, 0.28);
    this.failFlash = Math.max(this.failFlash, 0.42);

    for (let i = 0; i < 3; i += 1) {
      const angle = (i * Math.PI * 2) / 3 + Math.random() * 0.6;
      this.arcsElectric.push({
        x,
        y,
        angle,
        length: 34 + Math.random() * 20,
        life: 0.34,
        maxLife: 0.34,
      });
    }

    this.spawnCrystalParticles(x, y, 'fault', 10);
    this._spawnCallout(x, y - 28, reason, 'fault');
  }

  /** Spawns faceted crystal shard particles at (x, y), capped for steady frame times. */
  spawnCrystalParticles(x, y, tone = 'amethyst', count = 8) {
    const maxParticles = 120;
    for (let i = 0; i < count; i += 1) {
      if (this.particles.length >= maxParticles) {
        this.particles.shift();
      }
      const a = Math.random() * Math.PI * 2;
      const spd = 38 + Math.random() * 88;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 14,
        size: 2.2 + Math.random() * 2.2,
        life: 0.36 + Math.random() * 0.28,
        maxLife: 0.64,
        tone,
        diamond: true,
      });
    }
  }

  triggerShake(amplitude = 4, duration = 0.22) {
    this.shakeAmp = Math.max(this.shakeAmp, amplitude);
    this.shakeDuration = Math.max(this.shakeDuration, duration);
    this.shakeTime = this.shakeDuration;
  }

  triggerSuccessScreenFlash(strength = 0.32) {
    this.successFlash = Math.max(this.successFlash, strength);
  }

  update(dt) {
    if (this.transitionTimer > 0) {
      this.transitionTimer = Math.max(0, this.transitionTimer - dt);
      this.transitionAlpha = this.transitionTimer / this.transitionDuration;
    } else {
      this.transitionAlpha = 0;
    }

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.shakeTime === 0) this.shakeAmp = 0;
    }

    this.successFlash = Math.max(0, this.successFlash - dt * 1.4);
    this.failFlash = Math.max(0, this.failFlash - dt * 1.8);

    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.vx *= Math.exp(-3.2 * dt);
      p.vy *= Math.exp(-3.2 * dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.arcs.length - 1; i >= 0; i -= 1) {
      this.arcs[i].life -= dt;
      if (this.arcs[i].life <= 0) this.arcs.splice(i, 1);
    }

    for (let i = this.arcsElectric.length - 1; i >= 0; i -= 1) {
      this.arcsElectric[i].life -= dt;
      if (this.arcsElectric[i].life <= 0) this.arcsElectric.splice(i, 1);
    }

    for (let i = this.rings.length - 1; i >= 0; i -= 1) {
      this.rings[i].life -= dt;
      if (this.rings[i].life <= 0) this.rings.splice(i, 1);
    }

    for (let i = this.callouts.length - 1; i >= 0; i -= 1) {
      const c = this.callouts[i];
      c.y -= 26 * dt;
      c.life -= dt;
      if (c.life <= 0) this.callouts.splice(i, 1);
    }
  }

  /** Returns current micro-shake translation offset for the scene. */
  getShakeOffset() {
    if (this.shakeTime <= 0 || this.shakeDuration <= 0) {
      return { x: 0, y: 0 };
    }
    const falloff = this.shakeTime / this.shakeDuration;
    const amp = this.shakeAmp * falloff;
    return {
      x: (Math.random() - 0.5) * 2 * amp,
      y: (Math.random() - 0.5) * 2 * amp,
    };
  }

  /** @param {CanvasRenderingContext2D} ctx */
  renderWorld(ctx) {
    const { palette } = this.config;

    // 1. Shard rotation orbital arcs
    for (const a of this.arcs) {
      const t = a.life / a.maxLife;
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.rotate(a.angle);
      ctx.globalAlpha = t * 0.85;
      ctx.strokeStyle = palette.roseGoldLight;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, a.radius + (1 - t) * 8, -0.75, 0.75);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Expanding circuit/alignment shockwaves
    for (const ring of this.rings) {
      const progress = 1 - ring.life / ring.maxLife;
      const r = ring.startR + (ring.endR - ring.startR) * progress;
      const alpha = (1 - progress) * 0.82;

      ctx.save();
      ctx.translate(ring.x, ring.y);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ring.tone === 'amber' ? palette.amberBright : palette.roseGoldLight;
      ctx.lineWidth = 2.5 * (1 - progress * 0.5);
      if (ring.diamond) {
        ctx.rotate(Math.PI / 4 + progress * 0.35);
        ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Jagged circuit fault sparks
    for (const e of this.arcsElectric) {
      const alpha = Math.max(0, e.life / e.maxLife);
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(e.angle);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = palette.amberBright;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(e.length * 0.35, -6);
      ctx.lineTo(e.length * 0.68, 7);
      ctx.lineTo(e.length, -2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Faceted crystal particles
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      const s = p.size * (0.5 + 0.5 * alpha);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = alpha * 0.9;
      ctx.fillStyle = p.tone === 'amber'
        ? palette.amberBright
        : p.tone === 'roseGold'
          ? palette.roseGoldLight
          : p.tone === 'fault'
            ? palette.amber
            : palette.amethystBright;

      if (p.diamond) {
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.4);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s * 1.4);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Action callout text
    for (const c of this.callouts) {
      const alpha = Math.min(1, c.life / (c.maxLife * 0.4));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.shadowColor = 'rgba(8, 3, 12, 0.95)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = c.tone === 'fault' ? palette.amber : palette.amberBright;
      ctx.fillText(c.text, c.x, c.y);
      ctx.restore();
    }
  }

  /** Renders screen-space success/failure edge flashes and smooth scene fade transitions. */
  renderOverlay(ctx) {
    const { width, height } = this.config;

    if (this.successFlash > 0.01) {
      this._paintEdgeFlash(ctx, width, height, `rgba(251, 191, 36, ${this.successFlash * 0.45})`);
    }

    if (this.failFlash > 0.01) {
      this._paintEdgeFlash(ctx, width, height, `rgba(180, 83, 9, ${this.failFlash * 0.55})`);
    }

    if (this.transitionAlpha > 0.01) {
      const eased = this.transitionAlpha ** 1.45;
      ctx.save();
      ctx.fillStyle = `rgba(11, 5, 16, ${eased * 0.94})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  _spawnCallout(x, y, text, tone) {
    this.callouts.push({
      x,
      y,
      text,
      tone,
      life: 0.9,
      maxLife: 0.9,
    });
  }

  _paintEdgeFlash(ctx, width, height, edgeColor) {
    ctx.save();
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.36,
      width / 2,
      height / 2,
      width * 0.68
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, edgeColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
}
