/**
 * Moving mechanical obstacles for Level 4 (Bimetallic Labyrinth) and Level 5 (Kaleido Master Vault):
 * oscillating corridor pistons and patrolling clockwork cogs driven by sanctuary heat.
 */
export class LabyrinthObstacles {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.time = 0;
    this.active = false;
    this.masterMode = false;
    this.obstacles = [];
  }

  /**
   * Enables or disables labyrinth/master obstacles for the active level.
   * @param {boolean} enabled
   * @param {boolean} [masterMode=false]
   */
  configure(enabled, masterMode = false) {
    this.active = Boolean(enabled);
    this.masterMode = Boolean(enabled && masterMode);
    this.time = 0;

    if (!this.active) {
      this.obstacles = [];
      return;
    }

    const paceScale = this.masterMode ? 1.15 : 1;
    const { center } = this.config.layout;
    this.obstacles = [
      // Left corridor vertical piston cog
      {
        id: 'left-piston',
        x1: 290,
        y1: 230,
        x2: 290,
        y2: 482,
        x: 290,
        y: 356,
        vx: 0,
        vy: 0,
        radius: 18,
        speed: 1.35,
        phase: 0,
        spin: 0,
        tone: 'amethyst',
      },
      // Right corridor counter-phase vertical piston cog
      {
        id: 'right-piston',
        x1: 990,
        y1: 230,
        x2: 990,
        y2: 482,
        x: 990,
        y: 356,
        vx: 0,
        vy: 0,
        radius: 18,
        speed: 1.35,
        phase: Math.PI,
        spin: 0,
        tone: 'amber',
      },
      // Upper-left corridor horizontal sweeper gear
      {
        id: 'upper-sweeper',
        x1: 482,
        y1: 142,
        x2: 602,
        y2: 142,
        x: 542,
        y: 142,
        vx: 0,
        vy: 0,
        radius: 15,
        speed: 1.75,
        phase: 0.7,
        spin: 0,
        tone: 'roseGold',
      },
      // Lower-right corridor horizontal sweeper gear
      {
        id: 'lower-sweeper',
        x1: 678,
        y1: 570,
        x2: 798,
        y2: 570,
        x: 738,
        y: 570,
        vx: 0,
        vy: 0,
        radius: 15,
        speed: 1.75 * paceScale,
        phase: 2.3,
        spin: 0,
        tone: 'roseGold',
      },
    ];

    if (this.masterMode) {
      for (const obs of this.obstacles) {
        if (obs.id === 'left-piston' || obs.id === 'right-piston' || obs.id === 'upper-sweeper') {
          obs.speed *= paceScale;
        }
      }
      this.obstacles.push(
        {
          id: 'master-upper-sentinel',
          x1: 760,
          y1: 142,
          x2: 900,
          y2: 142,
          x: 830,
          y: 142,
          vx: 0,
          vy: 0,
          radius: 15,
          speed: 1.95,
          phase: 1.1,
          spin: 0,
          tone: 'amber',
        },
        {
          id: 'master-lower-sentinel',
          x1: 380,
          y1: 570,
          x2: 520,
          y2: 570,
          x: 450,
          y: 570,
          vx: 0,
          vy: 0,
          radius: 15,
          speed: 1.95,
          phase: 3.6,
          spin: 0,
          tone: 'amethyst',
        }
      );
    }

    // Unused center reference check avoided cleanly
    void center;
  }

  /**
   * Advances obstacle positions smoothly along their tracks, accelerated by thermal energy.
   * @param {number} dt
   * @param {number} [temperature=32]
   */
  update(dt, temperature = 32) {
    if (!this.active) return;

    const heatFactor = 1 + Math.max(0, Math.min(100, temperature)) * 0.0035;
    this.time += dt * heatFactor;

    for (const obs of this.obstacles) {
      const prevX = obs.x;
      const prevY = obs.y;
      const t = 0.5 + 0.5 * Math.sin(this.time * obs.speed + obs.phase);

      obs.x = obs.x1 + (obs.x2 - obs.x1) * t;
      obs.y = obs.y1 + (obs.y2 - obs.y1) * t;
      obs.vx = dt > 0 ? (obs.x - prevX) / dt : 0;
      obs.vy = dt > 0 ? (obs.y - prevY) / dt : 0;
      obs.spin += dt * obs.speed * 2.2 * heatFactor * (obs.tone === 'amber' ? 1 : -1);
    }
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    if (!this.active) return;
    const { palette } = this.config;

    for (const obs of this.obstacles) {
      this._drawTrack(ctx, obs);
      this._drawMovingCog(ctx, obs, palette);
    }
  }

  _drawTrack(ctx, obs) {
    ctx.save();
    ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(obs.x1, obs.y1);
    ctx.lineTo(obs.x2, obs.y2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(18, 7, 26, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(obs.x1, obs.y1);
    ctx.lineTo(obs.x2, obs.y2);
    ctx.stroke();

    // Track end bumpers
    ctx.fillStyle = 'rgba(222, 156, 154, 0.45)';
    for (const [bx, by] of [[obs.x1, obs.y1], [obs.x2, obs.y2]]) {
      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawMovingCog(ctx, obs, palette) {
    const r = obs.radius;
    const teeth = 8;
    const accent = obs.tone === 'amber'
      ? palette.amberBright
      : obs.tone === 'amethyst'
        ? palette.amethystBright
        : palette.roseGoldLight;

    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.rotate(obs.spin);

    ctx.fillStyle = '#1d0c28';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < teeth; i += 1) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = a0 + (Math.PI / teeth) * 0.55;
      const rOut = r + 3.5;
      ctx.lineTo(Math.cos(a0) * (r - 1), Math.sin(a0) * (r - 1));
      ctx.lineTo(Math.cos(a0 + 0.08) * rOut, Math.sin(a0 + 0.08) * rOut);
      ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
      ctx.lineTo(Math.cos(a1 + 0.08) * (r - 1), Math.sin(a1 + 0.08) * (r - 1));
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner hub
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
