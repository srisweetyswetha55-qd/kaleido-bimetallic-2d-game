import { VisualEnvironment } from '../environment/VisualEnvironment.js';

/**
 * Main Menu canvas scene: runs the dark fantasy sanctuary backdrop
 * alongside an animated kaleidoscopic crest and button-reactive shockwaves.
 */
export class MenuScene {
  constructor() {
    this.time = 0;
    this.environment = null;
    this.pulses = [];
  }

  enter(context) {
    this.time = 0;
    this.pulses = [];
    this.environment = context.environment || new VisualEnvironment(context.config);
  }

  /**
   * Spawns a subtle canvas resonance ring when menu controls are hovered or clicked.
   * @param {'hover'|'modal'|'play'|'close'} kind
   */
  triggerPulse(kind) {
    const isStrong = kind === 'play' || kind === 'modal';
    this.pulses.push({
      radius: isStrong ? 90 : 120,
      maxRadius: isStrong ? 420 : 280,
      alpha: isStrong ? 0.55 : 0.24,
      speed: isStrong ? 380 : 240,
      color: kind === 'play' ? 'amber' : 'roseGold',
    });
  }

  update(dt, context) {
    this.time += dt;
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

    if (context.effects) {
      context.effects.update(dt);
    }

    for (let i = this.pulses.length - 1; i >= 0; i -= 1) {
      const p = this.pulses[i];
      p.radius += p.speed * dt;
      if (p.radius >= p.maxRadius) {
        this.pulses.splice(i, 1);
      }
    }
  }

  render(ctx, context) {
    const { width, height, layout, palette } = context.config;
    const settings = context.settings;
    const envOptions = settings
      ? { ambientFx: settings.get('ambientFx') }
      : undefined;

    if (this.environment) {
      this.environment.render(ctx, envOptions);
    } else {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);
    }

    const cx = layout.center.x;
    const cy = layout.center.y - 24;

    this._drawKaleidoAuraRings(ctx, cx, cy, palette);
    this._drawOrbitingShards(ctx, cx, cy, palette);
    this._drawPulses(ctx, cx, cy);

    if (context.effects) {
      context.effects.renderOverlay(ctx);
    }
  }

  _drawKaleidoAuraRings(ctx, cx, cy, palette) {
    ctx.save();
    ctx.translate(cx, cy);

    // Outer Rose Gold rotating geometric octagram halo
    ctx.save();
    ctx.rotate(this.time * 0.18);
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 2; i += 1) {
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-185, -185, 370, 370);
    }
    ctx.restore();

    // Counter-rotating Amber & Royal Amethyst segmented arcs
    ctx.save();
    ctx.rotate(-this.time * 0.28);
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i += 1) {
      const a0 = (i * Math.PI) / 4 + 0.1;
      const a1 = a0 + Math.PI / 4 - 0.2;
      ctx.strokeStyle = i % 2 === 0
        ? 'rgba(245, 158, 11, 0.34)'
        : 'rgba(165, 98, 219, 0.34)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 290, a0, a1);
      ctx.stroke();
    }
    ctx.restore();

    // Inner subtle pulse ring
    const breathe = 225 + Math.sin(this.time * 1.6) * 6;
    ctx.strokeStyle = palette.roseGoldGlow;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, breathe, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  _drawOrbitingShards(ctx, cx, cy, palette) {
    const count = 6;
    const orbitR = 328;

    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < count; i += 1) {
      const angle = this.time * 0.22 + (i * Math.PI * 2) / count;
      const x = Math.cos(angle) * orbitR;
      const y = Math.sin(angle) * (orbitR * 0.66);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + Math.PI / 4);
      ctx.fillStyle = i % 2 === 0 ? palette.amber : palette.roseGold;
      ctx.globalAlpha = 0.48;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 7);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  _drawPulses(ctx, cx, cy) {
    for (const p of this.pulses) {
      const progress = p.radius / p.maxRadius;
      const alpha = p.alpha * (1 - progress);
      ctx.save();
      ctx.strokeStyle = p.color === 'amber'
        ? `rgba(251, 191, 36, ${alpha})`
        : `rgba(222, 156, 154, ${alpha})`;
      ctx.lineWidth = 2.5 * (1 - progress * 0.6);
      ctx.beginPath();
      ctx.arc(cx, cy, p.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
}
