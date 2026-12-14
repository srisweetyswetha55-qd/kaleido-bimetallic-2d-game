import { GeometricShard } from '../entities/GeometricShard.js';

const SHAPES = ['diamond', 'hexPrism', 'triBlade', 'octaStar'];

/**
 * Manages kaleidoscopic symmetry axes, multiple geometric shards,
 * alignment detection, interaction mechanics, and harmony feedback.
 */
export class SymmetrySystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.center = {
      x: config.layout.center.x,
      y: config.layout.center.y - 4,
    };

    this.level = 1;
    this.time = 0;
    this.axes = [];
    this.shards = [];

    this.hoveredShard = null;
    this.linkedShard = null;

    this.harmonyActive = false;
    this.harmonyTimer = 0;
    this.harmonyWaveRadius = 0;
    this.fullShardBonusAwarded = false;
    this.floatingNotices = [];

    this.loadLevel(1);
  }

  /**
   * Generates symmetry axes and geometric shards for the given level.
   * @param {number} level
   * @param {{ axisCount?: number, shardCount?: number }} [spec]
   */
  loadLevel(level, spec = null) {
    this.level = level;
    this.harmonyActive = false;
    this.harmonyTimer = 0;
    this.harmonyWaveRadius = 0;
    this.fullShardBonusAwarded = false;

    const axisCount = spec?.axisCount ?? (level === 1 ? 1 : level === 2 ? 2 : 3);
    this.axes = [];
    for (let i = 0; i < axisCount; i += 1) {
      this.axes.push((i * Math.PI) / axisCount);
    }

    const shardCount = spec?.shardCount ?? Math.min(6, 1 + level);
    const stepAngle = spec?.shardStepAngle ?? Math.PI / 4;
    const orbitRx = level === 1 ? 230 : shardCount >= 8 ? 276 : shardCount >= 6 ? 268 : 256;
    const orbitRy = level === 1 ? 142 : shardCount >= 8 ? 165 : shardCount >= 6 ? 168 : 156;

    const offsetsPool = level === 1
      ? [-1, 2]
      : spec?.hasMasterVault
        ? [-5, 5, -4, 4, -5, 3, -3, 5]
        : spec?.hasLabyrinth
          ? [-5, 4, -4, 5, -3, 3]
          : shardCount >= 6
            ? [-4, 3, -3, 4, -2, 2]
            : [-3, 2, -2, 3, -1, 1];
    this.shards = [];

    for (let i = 0; i < shardCount; i += 1) {
      // Place shards symmetrically across split lanes
      let baseTheta;
      if (shardCount === 2) {
        baseTheta = [Math.PI, 0][i];
      } else if (shardCount === 4) {
        baseTheta = [Math.PI * 0.78, Math.PI * 0.22, -Math.PI * 0.22, -Math.PI * 0.78][i];
      } else if (shardCount === 6) {
        baseTheta = [
          Math.PI * 0.78,
          Math.PI * 0.22,
          -Math.PI * 0.78,
          -Math.PI * 0.22,
          Math.PI,
          0,
        ][i];
      } else if (shardCount === 8) {
        baseTheta = [
          Math.PI * 0.76,
          Math.PI * 0.24,
          -Math.PI * 0.76,
          -Math.PI * 0.24,
          Math.PI * 0.92,
          Math.PI * 0.08,
          -Math.PI * 0.92,
          -Math.PI * 0.08,
        ][i];
      } else {
        baseTheta = (i / shardCount) * Math.PI * 2 - Math.PI / 2;
      }

      const x = this.center.x + Math.cos(baseTheta) * orbitRx;
      const y = this.center.y + Math.sin(baseTheta) * orbitRy;

      // Master Vault (Level 5) mixes inward, outward, and orthogonal angles;
      // Labyrinth (Level 4) alternates inward/outward; Level 3 flips mid-lane outward
      const inwardAngle = Math.atan2(this.center.y - y, this.center.x - x);
      let targetAngle = inwardAngle;
      if (spec?.hasMasterVault) {
        if (i % 3 === 1) {
          targetAngle = inwardAngle + Math.PI;
        } else if (i % 3 === 2) {
          targetAngle = inwardAngle + (i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2);
        }
      } else {
        const flipOutward = spec?.hasLabyrinth ? (i % 2 === 1) : (shardCount >= 6 && i >= 4);
        targetAngle = flipOutward ? inwardAngle + Math.PI : inwardAngle;
      }
      const offsetSteps = level === 1
        ? offsetsPool[i % offsetsPool.length]
        : offsetsPool[(i + level) % offsetsPool.length];

      this.shards.push(
        new GeometricShard({
          id: i + 1,
          x,
          y,
          shape: SHAPES[(i + level - 1) % SHAPES.length],
          polarity: i % 2 === 0 ? 'amber' : 'amethyst',
          targetAngle,
          initialOffsetSteps: offsetSteps,
          stepAngle,
          radius: 30,
        })
      );
    }
  }

  /** Triggers the celebratory full-sanctuary harmony wave upon level completion. */
  triggerHarmonyBurst() {
    this.harmonyActive = true;
    this.harmonyTimer = 1.6;
    this.harmonyWaveRadius = 24;
    this._spawnNotice(this.center.x, this.center.y - 68, 'VAULT HARMONIZED!', 'amber');
  }

  /**
   * Processes mouse and PlayerShard interactions, then updates alignment state.
   * @param {number} dt
   * @param {import('../core/Input.js').Input} input
   * @param {import('../entities/PlayerShard.js').PlayerShard} player
   * @returns {{
   *   consumedLeftClick: boolean,
   *   consumedRightClick: boolean,
   *   consumedWheel: boolean,
   *   consumedKeysQE: boolean,
   *   scoreDelta: number,
   *   stabilityDelta: number,
   *   heatDelta: number,
   *   alignedCount: number,
   *   totalCount: number,
   *   levelCompleted: boolean
   * }}
   */
  update(dt, input, player) {
    this.time += dt;

    const result = {
      consumedLeftClick: false,
      consumedRightClick: false,
      consumedWheel: false,
      consumedKeysQE: false,
      rotatedShards: [],
      alignedShards: [],
      scoreDelta: 0,
      stabilityDelta: 0,
      heatDelta: 0,
      alignedCount: 0,
      totalCount: this.shards.length,
      levelCompleted: false,
    };

    // Update floating feedback notices
    for (let i = this.floatingNotices.length - 1; i >= 0; i -= 1) {
      const n = this.floatingNotices[i];
      n.y -= 28 * dt;
      n.life -= dt;
      if (n.life <= 0) {
        this.floatingNotices.splice(i, 1);
      }
    }

    // Advance expanding harmony wave animation when triggered by LevelManager
    if (this.harmonyActive) {
      this.harmonyTimer = Math.max(0, this.harmonyTimer - dt);
      this.harmonyWaveRadius += 540 * dt;
      if (this.harmonyTimer <= 0) {
        this.harmonyActive = false;
      }
    }

    // 1. Identify hovered shard & nearest linked shard to PlayerShard
    this.hoveredShard = this._findHoveredShard(input.pointer);
    this.linkedShard = this._findLinkedShard(player);

    for (const shard of this.shards) {
      shard.hovered = shard === this.hoveredShard;
      shard.linked = shard === this.linkedShard;
    }

    // 2. Mouse interaction directly on hovered shard
    if (this.hoveredShard && input.pointer.inside) {
      if (input.pointer.justPressed) {
        this.hoveredShard.rotateBySteps(1);
        result.consumedLeftClick = true;
        result.rotatedShards.push(this.hoveredShard);
        result.heatDelta += 4;
      }
      if (input.pointer.rightJustPressed) {
        this.hoveredShard.rotateBySteps(-1);
        result.consumedRightClick = true;
        result.rotatedShards.push(this.hoveredShard);
        result.heatDelta += 4;
      }

      const wheelSteps = input.consumeWheelSteps();
      if (wheelSteps !== 0) {
        this.hoveredShard.rotateBySteps(wheelSteps);
        result.consumedWheel = true;
        result.rotatedShards.push(this.hoveredShard);
        result.heatDelta += 3;
      }
    }

    // 3. PlayerShard proximity interaction (Space / Q / E)
    if (this.linkedShard) {
      if (input.isKeyDown('KeyQ') || input.isKeyDown('KeyE')) {
        result.consumedKeysQE = true;
      }
      if (input.wasKeyPressed('Space')) {
        this.linkedShard.rotateBySteps(1);
        result.rotatedShards.push(this.linkedShard);
        result.heatDelta += 6;
      }
      if (input.wasKeyPressed('KeyE')) {
        this.linkedShard.rotateBySteps(1);
        result.rotatedShards.push(this.linkedShard);
        result.heatDelta += 4;
      } else if (input.wasKeyPressed('KeyQ')) {
        this.linkedShard.rotateBySteps(-1);
        result.rotatedShards.push(this.linkedShard);
        result.heatDelta += 4;
      }
    }

    // 4. Update all shards and detect alignment transitions
    let alignedCount = 0;
    for (const shard of this.shards) {
      const status = shard.update(dt);
      if (shard.aligned) {
        alignedCount += 1;
      }
      if (status.justAligned) {
        result.alignedShards.push(shard);
        if (!shard.scored) {
          shard.scored = true;
          result.scoreDelta += 250;
          this._spawnNotice(shard.x, shard.y - 42, '+250 ALIGNED', 'amber');
        } else {
          this._spawnNotice(shard.x, shard.y - 42, 'ALIGNED', 'roseGold');
        }
        result.stabilityDelta += 6;
      }
    }

    result.alignedCount = alignedCount;

    // 5. Award one-time full shard-set alignment bonus (level advancement is gated by LevelManager)
    if (alignedCount === this.shards.length && this.shards.length > 0 && !this.fullShardBonusAwarded) {
      this.fullShardBonusAwarded = true;
      result.scoreDelta += 300;
      result.stabilityDelta += 8;
      this._spawnNotice(this.center.x, this.center.y - 54, 'PRISMS ALIGNED +300', 'amber');
    }

    return result;
  }

  /**
   * Renders symmetry axes, harmonic beams, shards, proximity tether, and feedback notices.
   * @param {CanvasRenderingContext2D} ctx
   * @param {import('../entities/PlayerShard.js').PlayerShard} player
   * @param {import('../assets/AssetManager.js').AssetManager} [assets]
   */
  render(ctx, player, assets = null) {
    const { palette } = this.config;

    this._drawSymmetryAxes(ctx, palette);
    this._drawHarmonicBeams(ctx, palette);
    this._drawSanctuaryCore(ctx, palette, assets);
    this._drawPlayerTether(ctx, player, palette);

    for (const shard of this.shards) {
      shard.render(ctx, palette, assets);
    }

    this._drawHarmonyWave(ctx, palette);
    this._drawFloatingNotices(ctx, palette);
  }

  _findHoveredShard(pointer) {
    if (!pointer.inside) return null;
    for (const shard of this.shards) {
      const hitR = shard.radius + 18;
      const dx = pointer.x - shard.x;
      if (dx > hitR || dx < -hitR) continue;
      const dy = pointer.y - shard.y;
      if (dy > hitR || dy < -hitR) continue;
      if (dx * dx + dy * dy <= hitR * hitR) {
        return shard;
      }
    }
    return null;
  }

  _findLinkedShard(player) {
    if (!player) return null;
    const maxDist = 114;
    let closest = null;
    let bestDistSq = maxDist * maxDist;

    for (const shard of this.shards) {
      const dx = player.x - shard.x;
      if (dx > maxDist || dx < -maxDist) continue;
      const dy = player.y - shard.y;
      if (dy > maxDist || dy < -maxDist) continue;
      const distSq = dx * dx + dy * dy;
      if (distSq <= bestDistSq) {
        bestDistSq = distSq;
        closest = shard;
      }
    }
    return closest;
  }

  _spawnNotice(x, y, text, tone) {
    this.floatingNotices.push({
      x,
      y,
      text,
      tone,
      life: 1.05,
      maxLife: 1.05,
    });
  }

  _drawSymmetryAxes(ctx, palette) {
    const { arena } = this.config.layout;
    const { x: cx, y: cy } = this.center;
    const span = Math.max(arena.right - arena.left, arena.bottom - arena.top) * 0.56;

    ctx.save();
    // Clip axes cleanly within playable arena
    ctx.beginPath();
    ctx.rect(arena.left, arena.top, arena.right - arena.left, arena.bottom - arena.top);
    ctx.clip();

    for (const axisAngle of this.axes) {
      const dx = Math.cos(axisAngle) * span;
      const dy = Math.sin(axisAngle) * span;

      ctx.strokeStyle = this.harmonyActive
        ? 'rgba(251, 191, 36, 0.45)'
        : 'rgba(222, 156, 154, 0.2)';
      ctx.lineWidth = this.harmonyActive ? 2 : 1.25;
      ctx.setLineDash(this.harmonyActive ? [] : [8, 8]);
      ctx.beginPath();
      ctx.moveTo(cx - dx, cy - dy);
      ctx.lineTo(cx + dx, cy + dy);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Symmetry reference circle
    ctx.strokeStyle = this.harmonyActive
      ? 'rgba(251, 191, 36, 0.36)'
      : 'rgba(165, 98, 219, 0.16)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(cx, cy, this.level === 1 ? 230 : 250, this.level === 1 ? 142 : 154, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  _drawHarmonicBeams(ctx, palette) {
    const { x: cx, y: cy } = this.center;

    for (const shard of this.shards) {
      if (!shard.aligned) continue;

      ctx.save();
      const grad = ctx.createLinearGradient(shard.x, shard.y, cx, cy);
      grad.addColorStop(0, palette.amberBright);
      grad.addColorStop(0.5, palette.roseGold);
      grad.addColorStop(1, palette.amethystBright);

      ctx.strokeStyle = grad;
      ctx.globalAlpha = 0.55 + 0.15 * Math.sin(this.time * 4 + shard.id);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(shard.x, shard.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawSanctuaryCore(ctx, palette, assets = null) {
    const { x: cx, y: cy } = this.center;
    const alignedCount = this.shards.filter((s) => s.aligned).length;
    const ratio = this.shards.length > 0 ? alignedCount / this.shards.length : 0;

    ctx.save();
    ctx.translate(cx, cy);

    // Core harmonic aura
    const auraR = 46 + ratio * 24;
    const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, auraR);
    aura.addColorStop(0, `rgba(251, 191, 36, ${0.22 + ratio * 0.45})`);
    aura.addColorStop(0.6, `rgba(126, 61, 179, ${0.18 + ratio * 0.28})`);
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraR, 0, Math.PI * 2);
    ctx.fill();

    if (assets && assets.isReady('sprite.sanctuary.core')) {
      assets.drawSprite(ctx, 'sprite.sanctuary.core', 0, 0, 56, 56, this.time * (0.4 + ratio * 0.9));
    } else {
      // Vector fallback prism
      ctx.save();
      ctx.rotate(this.time * (0.4 + ratio * 0.9));
      ctx.strokeStyle = ratio === 1 ? palette.amberBright : palette.roseGold;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-14, -14, 28, 28);

      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = palette.amethystBright;
      ctx.strokeRect(-14, -14, 28, 28);
      ctx.restore();
    }

    // Alignment pips around the Sanctuary Core
    for (let i = 0; i < this.shards.length; i += 1) {
      const a = (i / this.shards.length) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(a) * 30;
      const py = Math.sin(a) * 30;
      const isLit = i < alignedCount;

      ctx.fillStyle = isLit ? palette.amberBright : 'rgba(29, 12, 40, 0.9)';
      ctx.strokeStyle = isLit ? palette.roseGoldLight : 'rgba(222, 156, 154, 0.45)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawPlayerTether(ctx, player, palette) {
    if (!player || !this.linkedShard) return;
    const shard = this.linkedShard;

    ctx.save();
    ctx.strokeStyle = palette.amberBright;
    ctx.globalAlpha = 0.55 + 0.2 * Math.sin(this.time * 6);
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.lineTo(shard.x, shard.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Small interaction prompt badge above linked shard
    ctx.globalAlpha = 0.9;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = '600 10px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = palette.roseGoldLight;
    ctx.fillText('E / Q / SPACE: ROTATE', shard.x, shard.y - shard.radius - 18);
    ctx.restore();
  }

  _drawHarmonyWave(ctx, palette) {
    if (!this.harmonyActive) return;
    const progress = 1 - Math.max(0, this.harmonyTimer / 1.45);
    const alpha = (1 - progress) * 0.85;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = palette.amberBright;
    ctx.lineWidth = 4 * (1 - progress * 0.6);
    ctx.beginPath();
    ctx.arc(this.center.x, this.center.y, this.harmonyWaveRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = palette.roseGoldLight;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.center.x, this.center.y, Math.max(4, this.harmonyWaveRadius * 0.72), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawFloatingNotices(ctx, palette) {
    for (const n of this.floatingNotices) {
      const alpha = Math.min(1, n.life / (n.maxLife * 0.45));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 13px system-ui, -apple-system, sans-serif';
      ctx.shadowColor = 'rgba(8, 3, 12, 0.9)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = n.tone === 'amber' ? palette.amberBright : palette.roseGoldLight;
      ctx.fillText(n.text, n.x, n.y);
      ctx.restore();
    }
  }
}
