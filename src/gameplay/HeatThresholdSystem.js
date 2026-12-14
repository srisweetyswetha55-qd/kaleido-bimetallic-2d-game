/**
 * Manages temperature tracking, exact heat threshold evaluation,
 * hysteresis + dwell + cooldown anti-chatter protection, and heat-based visual effects.
 */
export class HeatThresholdSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   * @param {number} [initialTemp]
   */
  constructor(config, initialTemp = config.bimetallic.referenceTemp) {
    this.config = config;
    this.cfg = config.heatThresholds;
    this.tiers = this.cfg.tiers;

    this.time = 0;
    this.temperature = this._clampTemp(initialTemp);
    this.prevTemperature = this.temperature;
    this.rateOfChange = 0;
    /** @type {'rising'|'falling'|'steady'} */
    this.trend = 'steady';

    this.activeTierIndex = this._findRawTierIndex(this.temperature);
    this.candidateTierIndex = this.activeTierIndex;
    this.candidateDwell = 0;

    /** @type {Record<string, number>} */
    this.lastActivatedAt = {};
    this.activationWaves = [];
    this.banner = null;
  }

  get activeTier() {
    return this.tiers[this.activeTierIndex];
  }

  /** Resets heat state, threshold dwell, cooldowns, and banners on level start/retry. */
  reset(initialTemp = this.config.bimetallic.referenceTemp) {
    this.time = 0;
    this.temperature = this._clampTemp(initialTemp);
    this.prevTemperature = this.temperature;
    this.rateOfChange = 0;
    this.trend = 'steady';
    this.activeTierIndex = this._findRawTierIndex(this.temperature);
    this.candidateTierIndex = this.activeTierIndex;
    this.candidateDwell = 0;
    this.lastActivatedAt = {};
    this.activationWaves = [];
    this.banner = null;
  }

  /**
   * Evaluates updated temperature, prevents invalid/chatter activations via hysteresis
   * and dwell confirmation, and returns gameplay/HUD telemetry.
   * @param {number} dt
   * @param {number} nextTemperature
   * @returns {{
   *   temperature: number,
   *   tierId: string,
   *   tierLabel: string,
   *   trend: 'rising'|'falling'|'steady',
   *   rateOfChange: number,
   *   activatedTier: object|null,
   *   stabilityDelta: number
   * }}
   */
  update(dt, nextTemperature) {
    this.time += dt;
    this.prevTemperature = this.temperature;
    this.temperature = this._clampTemp(nextTemperature);

    const instantRate = dt > 0 ? (this.temperature - this.prevTemperature) / dt : 0;
    this.rateOfChange += (instantRate - this.rateOfChange) * Math.min(1, dt * 8);

    if (this.rateOfChange > 1.5) this.trend = 'rising';
    else if (this.rateOfChange < -1.5) this.trend = 'falling';
    else this.trend = 'steady';

    // Determine candidate tier index respecting hysteresis on downward transitions
    const desiredIndex = this._evaluateWithHysteresis(this.temperature, this.activeTierIndex);
    let activatedTier = null;

    if (desiredIndex !== this.activeTierIndex) {
      if (desiredIndex === this.candidateTierIndex) {
        this.candidateDwell += dt;
      } else {
        this.candidateTierIndex = desiredIndex;
        this.candidateDwell = dt;
      }

      if (this.candidateDwell >= this.cfg.dwellSeconds) {
        const nextTier = this.tiers[desiredIndex];
        const lastTime = this.lastActivatedAt[nextTier.id] ?? -Infinity;

        this.activeTierIndex = desiredIndex;
        this.candidateDwell = 0;

        // Enforce per-threshold cooldown to prevent activation spam
        if (this.time - lastTime >= this.cfg.cooldownSeconds) {
          this.lastActivatedAt[nextTier.id] = this.time;
          activatedTier = nextTier;
          this._triggerActivationVisual(nextTier);
        }
      }
    } else {
      this.candidateTierIndex = this.activeTierIndex;
      this.candidateDwell = 0;
    }

    // Tier-based Crystal Stability effects
    let stabilityDelta = 0;
    const tierId = this.activeTier.id;
    if (tierId === 'overheat') {
      stabilityDelta = -5.5 * dt;
    } else if (tierId === 'harmonic') {
      stabilityDelta = 1.8 * dt;
    }

    // Update activation shockwaves & banner
    for (let i = this.activationWaves.length - 1; i >= 0; i -= 1) {
      const w = this.activationWaves[i];
      w.radius += w.speed * dt;
      w.life -= dt;
      if (w.life <= 0) {
        this.activationWaves.splice(i, 1);
      }
    }

    if (this.banner) {
      this.banner.life -= dt;
      if (this.banner.life <= 0) {
        this.banner = null;
      }
    }

    return {
      temperature: this.temperature,
      tierId,
      tierLabel: this.activeTier.label,
      trend: this.trend,
      rateOfChange: this.rateOfChange,
      activatedTier,
      stabilityDelta,
    };
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { width, height, palette, layout } = this.config;
    const tierId = this.activeTier.id;

    // 1. Cryo Royal Amethyst frost glow when cooled below 20%
    if (tierId === 'cryo') {
      const intensity = 0.14 + 0.08 * (1 - this.temperature / 20);
      this._drawEdgeGlow(ctx, width, height, `rgba(165, 98, 219, ${intensity})`);
    }

    // 2. Surge / Overheat Amber edge glow and thermal shimmer waves
    if (tierId === 'surge' || tierId === 'overheat') {
      const ratio = Math.min(1, (this.temperature - 75) / 25);
      const pulse = tierId === 'overheat' ? 0.78 + 0.22 * Math.sin(this.time * 9) : 1;
      const alpha = (0.12 + ratio * 0.18) * pulse;
      this._drawEdgeGlow(ctx, width, height, `rgba(245, 158, 11, ${alpha})`);
      this._drawHeatShimmer(ctx, layout.arena, ratio);
    }

    // 3. Harmonic subtle Amber/Rose Gold ring shimmer
    if (tierId === 'harmonic') {
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 3);
      ctx.save();
      ctx.strokeStyle = `rgba(245, 158, 11, ${0.08 + pulse * 0.07})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(
        layout.arena.left + 2,
        layout.arena.top + 2,
        layout.arena.right - layout.arena.left - 4,
        layout.arena.bottom - layout.arena.top - 4
      );
      ctx.restore();
    }

    // 4. Threshold activation shockwaves
    for (const w of this.activationWaves) {
      const alpha = Math.max(0, w.life / w.maxLife) * 0.65;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = w.tone === 'cryo' ? palette.amethystBright : palette.amberBright;
      ctx.lineWidth = 3 * (w.life / w.maxLife);
      ctx.beginPath();
      ctx.arc(layout.center.x, layout.center.y - 4, w.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Threshold activation notice banner
    if (this.banner) {
      this._drawActivationBanner(ctx, layout.center.x, layout.arena.top + 28, palette);
    }
  }

  _clampTemp(value) {
    if (!Number.isFinite(value)) return this.config.bimetallic.referenceTemp;
    return Math.min(100, Math.max(0, value));
  }

  _findRawTierIndex(temp) {
    for (let i = this.tiers.length - 1; i >= 0; i -= 1) {
      if (temp >= this.tiers[i].min) {
        return i;
      }
    }
    return 0;
  }

  _evaluateWithHysteresis(temp, currentIndex) {
    const h = this.cfg.hysteresis;

    // Step upward immediately once temperature reaches higher tier minimum
    for (let i = this.tiers.length - 1; i > currentIndex; i -= 1) {
      if (temp >= this.tiers[i].min) {
        return i;
      }
    }

    // Step downward only after crossing below current tier's minimum minus hysteresis buffer
    const currentMin = this.tiers[currentIndex].min;
    if (currentIndex > 0 && temp < currentMin - h) {
      for (let i = currentIndex - 1; i >= 0; i -= 1) {
        if (temp >= this.tiers[i].min - h || i === 0) {
          return i;
        }
      }
    }

    return currentIndex;
  }

  _triggerActivationVisual(tier) {
    const labelMap = {
      cryo: 'CRYO CONTRACTION',
      temperate: 'TEMPERATE EQUILIBRIUM',
      harmonic: 'HARMONIC RESONANCE',
      surge: 'THERMAL SURGE',
      overheat: 'CRITICAL OVERHEAT',
    };

    this.activationWaves.push({
      radius: 40,
      speed: 420,
      life: 0.75,
      maxLife: 0.75,
      tone: tier.id === 'cryo' ? 'cryo' : 'amber',
    });

    this.banner = {
      text: labelMap[tier.id] || tier.label,
      tierId: tier.id,
      life: 1.45,
      maxLife: 1.45,
    };
  }

  _drawEdgeGlow(ctx, width, height, edgeColor) {
    ctx.save();
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      height * 0.34,
      width / 2,
      height / 2,
      width * 0.65
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, edgeColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  _drawHeatShimmer(ctx, arena, ratio) {
    ctx.save();
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.07 + ratio * 0.1})`;
    ctx.lineWidth = 1.5;

    for (let i = 0; i < 6; i += 1) {
      const y = arena.top + 36 + i * 82 + Math.sin(this.time * 4 + i) * 6;
      ctx.beginPath();
      for (let x = arena.left + 20; x <= arena.right - 20; x += 48) {
        const wy = y + Math.sin(x * 0.025 + this.time * 6 + i) * 3.5;
        if (x === arena.left + 20) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawActivationBanner(ctx, cx, y, palette) {
    const b = this.banner;
    const alpha = Math.min(1, b.life / (b.maxLife * 0.35));

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 13px system-ui, -apple-system, sans-serif';
    ctx.shadowColor = 'rgba(8, 3, 12, 0.92)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = b.tierId === 'cryo' ? palette.amethystBright : palette.amberBright;
    ctx.fillText(b.text, cx, y);
    ctx.restore();
  }
}
