/**
 * Renders mechanical bimetallic background elements: interlocking Amber and Rose Gold
 * clockwork gears, spoked astrolabe wheels, and swaying counterweight pendulums.
 */
export class ClockworkRenderer {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;

    const { width } = config;
    // Left and right meshed gear assemblies + central upper escapement wheel
    this.gears = [
      // Central grand clockwork wheel behind rose window
      { x: width / 2, y: 268, radius: 268, teeth: 36, speed: 0.045, spokes: 8, tone: 'roseGold', alpha: 0.34 },

      // Left gear cluster (meshed ratios)
      { x: 112, y: 175, radius: 96, teeth: 20, speed: 0.14, spokes: 6, tone: 'amber', alpha: 0.45 },
      { x: 245, y: 132, radius: 58, teeth: 12, speed: -0.14 * (20 / 12), spokes: 5, tone: 'roseGold', alpha: 0.48 },
      { x: 86, y: 342, radius: 72, teeth: 16, speed: -0.14 * (20 / 16), spokes: 6, tone: 'roseGold', alpha: 0.36 },

      // Right gear cluster (meshed ratios)
      { x: width - 112, y: 175, radius: 96, teeth: 20, speed: -0.14, spokes: 6, tone: 'amber', alpha: 0.45 },
      { x: width - 245, y: 132, radius: 58, teeth: 12, speed: 0.14 * (20 / 12), spokes: 5, tone: 'roseGold', alpha: 0.48 },
      { x: width - 86, y: 342, radius: 72, teeth: 16, speed: 0.14 * (20 / 16), spokes: 6, tone: 'roseGold', alpha: 0.36 },
    ];
  }

  /** @param {number} dt */
  update(dt) {
    this.time += dt;
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    this._drawPendulumChain(ctx, 278, 34, 240, 0.025, 0);
    this._drawPendulumChain(ctx, this.config.width - 278, 34, 240, 0.025, Math.PI * 0.7);

    for (const gear of this.gears) {
      this._drawGear(ctx, gear);
    }
  }

  _drawPendulumChain(ctx, anchorX, anchorY, length, maxSwing, phase) {
    const angle = Math.sin(this.time * 1.15 + phase) * maxSwing;

    ctx.save();
    ctx.translate(anchorX, anchorY);
    ctx.rotate(angle);

    // Chain links
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.24)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, length);
    ctx.stroke();
    ctx.setLineDash([]);

    // Amber-bronze counterweight bob
    ctx.fillStyle = 'rgba(146, 64, 14, 0.55)';
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, length);
    ctx.lineTo(10, length + 16);
    ctx.lineTo(0, length + 32);
    ctx.lineTo(-10, length + 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  _drawGear(ctx, gear) {
    const angle = this.time * gear.speed;
    const isAmber = gear.tone === 'amber';
    const fillPrimary = isAmber ? '#5c2a0b' : '#4f2833';
    const strokeEdge = isAmber ? '#f59e0b' : '#de9c9a';

    ctx.save();
    ctx.globalAlpha = gear.alpha;
    ctx.translate(gear.x, gear.y);
    ctx.rotate(angle);

    const outerR = gear.radius;
    const rootR = outerR - Math.max(7, outerR * 0.09);
    const rimInnerR = rootR * 0.76;
    const hubR = rootR * 0.24;

    // Gear outer silhouette with trapezoidal teeth
    ctx.beginPath();
    const step = (Math.PI * 2) / gear.teeth;
    for (let i = 0; i < gear.teeth; i += 1) {
      const a0 = i * step;
      const a1 = a0 + step * 0.2;
      const a2 = a0 + step * 0.32;
      const a3 = a0 + step * 0.62;
      const a4 = a0 + step * 0.74;

      if (i === 0) {
        ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
      } else {
        ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
      }
      ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
      ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
      ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
      ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
    }
    ctx.closePath();

    // Carve out inner wheel ring using evenodd fill
    ctx.moveTo(rimInnerR, 0);
    ctx.arc(0, 0, rimInnerR, 0, Math.PI * 2, true);

    ctx.fillStyle = fillPrimary;
    ctx.fill('evenodd');

    ctx.strokeStyle = strokeEdge;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Radial spokes
    ctx.fillStyle = fillPrimary;
    ctx.strokeStyle = strokeEdge;
    ctx.lineWidth = 1.2;
    const spokeWidth = Math.max(6, outerR * 0.08);
    for (let s = 0; s < gear.spokes; s += 1) {
      ctx.save();
      ctx.rotate((s / gear.spokes) * Math.PI * 2);
      ctx.fillRect(hubR - 2, -spokeWidth / 2, rimInnerR - hubR + 4, spokeWidth);
      ctx.strokeRect(hubR - 2, -spokeWidth / 2, rimInnerR - hubR + 4, spokeWidth);
      ctx.restore();
    }

    // Central riveted hub
    ctx.beginPath();
    ctx.arc(0, 0, hubR, 0, Math.PI * 2);
    ctx.fillStyle = '#240f2c';
    ctx.fill();
    ctx.strokeStyle = strokeEdge;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, hubR * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = strokeEdge;
    ctx.fill();

    ctx.restore();
  }
}
