/**
 * Centralized 2D Collision Detection & Response System.
 * Uses AABB broad-phase pre-checks and squared-distance narrow-phase math
 * to avoid unnecessary sqrt/allocations while preventing solid-body overlap.
 */
export class CollisionSystem {
  /**
   * @param {object} config - GAME_CONFIG instance
   */
  constructor(config) {
    this.config = config;
    this.contactEffects = [];
    this.lastSparkTime = 0;
    this.time = 0;
  }

  /**
   * Fast AABB broad-phase + squared-distance circle overlap test (zero sqrt).
   * @param {number} x1
   * @param {number} y1
   * @param {number} r1
   * @param {number} x2
   * @param {number} y2
   * @param {number} r2
   * @returns {boolean}
   */
  static testCircleCircleSq(x1, y1, r1, x2, y2, r2) {
    const rSum = r1 + r2;
    const dx = x1 - x2;
    if (dx > rSum || dx < -rSum) return false;
    const dy = y1 - y2;
    if (dy > rSum || dy < -rSum) return false;
    return dx * dx + dy * dy <= rSum * rSum;
  }

  /**
   * Computes closest point on line segment AB to point P.
   * @returns {{ x: number, y: number, t: number }}
   */
  static closestPointOnSegment(px, py, ax, ay, bx, by) {
    const abx = bx - ax;
    const aby = by - ay;
    const abLenSq = abx * abx + aby * aby;
    if (abLenSq <= 1e-6) {
      return { x: ax, y: ay, t: 0 };
    }
    const rawT = ((px - ax) * abx + (py - ay) * aby) / abLenSq;
    const t = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
    return {
      x: ax + abx * t,
      y: ay + aby * t,
      t,
    };
  }

  /**
   * Resolves all solid-structure collisions, boundary checks, shard interactions,
   * and crystal-beam interactions for the current frame.
   * @param {number} dt
   * @param {{
   *   player: import('../entities/PlayerShard.js').PlayerShard,
   *   shards: Array<import('../entities/GeometricShard.js').GeometricShard>,
   *   actuators: Array<object>,
   *   beam: import('../gameplay/TiltingBeamSystem.js').TiltingBeamSystem|null,
   *   payload: import('../entities/CrystalPayload.js').CrystalPayload|null
   * }} entities
   * @returns {{
   *   boundaryHits: number,
   *   solidHits: number,
   *   crystalBeamTouching: boolean,
   *   interactingShard: object|null
   * }}
   */
  update(dt, entities) {
    this.time += dt;

    const {
      player,
      shards = [],
      actuators = [],
      barriers = [],
      obstacles = [],
      beam = null,
      payload = null,
    } = entities;
    const summary = {
      boundaryHits: 0,
      solidHits: 0,
      obstacleHits: 0,
      crystalBeamTouching: false,
      interactingShard: null,
    };

    if (player) {
      const playerR = this.config.player.radius;

      // 1. Solid Geometric Shard core collision + proximity interaction detection
      let bestInteractDistSq = 114 * 114;
      for (let i = 0; i < shards.length; i += 1) {
        const shard = shards[i];
        const dx = player.x - shard.x;
        const dy = player.y - shard.y;
        const distSq = dx * dx + dy * dy;

        if (distSq <= bestInteractDistSq) {
          bestInteractDistSq = distSq;
          summary.interactingShard = shard;
        }

        const solidR = shard.radius * 0.72;
        const hit = this._resolveCircleStatic(player, playerR, shard.x, shard.y, solidR, 0.2);
        if (hit) {
          summary.solidHits += 1;
          // Cancel click-to-glide target if pointing directly inside the solid shard
          if (player.moveTarget) {
            const mdx = player.moveTarget.x - shard.x;
            const mdy = player.moveTarget.y - shard.y;
            if (mdx * mdx + mdy * mdy < (playerR + solidR) * (playerR + solidR)) {
              player.moveTarget = null;
            }
          }
          this._spawnContactEffect(hit.cx, hit.cy, 'roseGold');
        }
      }

      // 2. Solid Bimetallic Anchor Mount collisions
      for (let i = 0; i < actuators.length; i += 1) {
        const act = actuators[i];
        const hit = this._resolveCircleStatic(player, playerR, act.anchorX, act.anchorY, 14, 0.15);
        if (hit) {
          summary.solidHits += 1;
          this._clearBlockedTarget(player, act.anchorX, act.anchorY, playerR + 14);
          this._spawnContactEffect(hit.cx, hit.cy, 'amber');
        }
      }

      // 3. Solid Tilting Balance Beam capsule & Fulcrum collision
      if (beam) {
        const cos = Math.cos(beam.angle);
        const sin = Math.sin(beam.angle);
        const ax = beam.pivotX - beam.halfLength * cos;
        const ay = beam.pivotY - beam.halfLength * sin;
        const bx = beam.pivotX + beam.halfLength * cos;
        const by = beam.pivotY + beam.halfLength * sin;

        const closest = CollisionSystem.closestPointOnSegment(player.x, player.y, ax, ay, bx, by);
        const beamHalfThick = 6;
        const hit = this._resolveCircleStatic(player, playerR, closest.x, closest.y, beamHalfThick, 0.18);
        if (hit) {
          summary.solidHits += 1;
          // Transfer subtle rotational bump impulse to the tilting beam
          const lever = closest.x - beam.pivotX;
          beam.angularVelocity += (lever * hit.ny * 0.0012);
          this._spawnContactEffect(hit.cx, hit.cy, 'roseGold');
        }

        // Solid fulcrum base pedestal
        const fulcrumHit = this._resolveCircleStatic(player, playerR, beam.pivotX, beam.pivotY + 12, 13, 0.15);
        if (fulcrumHit) {
          summary.solidHits += 1;
        }
      }

      // 3b. Solid Split-Lane Divider Barriers
      for (let i = 0; i < barriers.length; i += 1) {
        const b = barriers[i];
        const closest = CollisionSystem.closestPointOnSegment(player.x, player.y, b.x1, b.y1, b.x2, b.y2);
        const hit = this._resolveCircleStatic(player, playerR, closest.x, closest.y, b.halfWidth, 0.2);
        if (hit) {
          summary.solidHits += 1;
          if (player.moveTarget) {
            const targetClosest = CollisionSystem.closestPointOnSegment(
              player.moveTarget.x,
              player.moveTarget.y,
              b.x1,
              b.y1,
              b.x2,
              b.y2
            );
            this._clearBlockedTarget(player, targetClosest.x, targetClosest.y, playerR + b.halfWidth);
          }
          this._spawnContactEffect(hit.cx, hit.cy, 'amethyst');
        }
      }

      // 3c. Moving Mechanical Labyrinth Obstacles (elastic knockback)
      for (let i = 0; i < obstacles.length; i += 1) {
        const obs = obstacles[i];
        const hit = this._resolveCircleStatic(player, playerR, obs.x, obs.y, obs.radius + 2, 0.65);
        if (hit) {
          summary.solidHits += 1;
          summary.obstacleHits += 1;
          player.vx += hit.nx * 145 + obs.vx * 0.35;
          player.vy += hit.ny * 145 + obs.vy * 0.35;
          player.moveTarget = null;
          this._spawnContactEffect(hit.cx, hit.cy, 'amber');
        }
      }

      // 4. Solid PlayerShard vs. CrystalPayload (gentle cushion nudge)
      if (payload && !payload.isFractured) {
        const crystalR = 15;
        const hit = this._resolveCircleStatic(player, playerR, payload.x, payload.y, crystalR, 0.25);
        if (hit) {
          summary.solidHits += 1;
          payload.vx += hit.nx * -48;
          this._spawnContactEffect(hit.cx, hit.cy, 'amethyst');
        }
      }

      // 5. Arena Boundary collision enforcement (always last so player never leaves bounds)
      summary.boundaryHits += this._resolveArenaBoundaries(player, playerR);
    }

    // 6. Crystal Payload & Tilting Beam contact verification
    if (payload && beam && !payload.isFractured) {
      const surface = beam.getSurfacePoint(payload.offsetX, 0);
      const dy = surface.y - payload.y;
      summary.crystalBeamTouching = payload.heightOffset <= 1.5 && Math.abs(dy) <= 4;

      if (payload.y > surface.y && payload.heightOffset <= 0) {
        payload.y = surface.y;
      }
    }

    // Update contact feedback animations
    for (let i = this.contactEffects.length - 1; i >= 0; i -= 1) {
      this.contactEffects[i].life -= dt;
      if (this.contactEffects[i].life <= 0) {
        this.contactEffects.splice(i, 1);
      }
    }

    return summary;
  }

  /** @param {CanvasRenderingContext2D} ctx */
  render(ctx) {
    const { palette } = this.config;
    for (const fx of this.contactEffects) {
      const progress = 1 - fx.life / fx.maxLife;
      const r = 4 + progress * 16;
      const alpha = (1 - progress) * 0.72;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = fx.tone === 'amber'
        ? palette.amberBright
        : fx.tone === 'amethyst'
          ? palette.amethystBright
          : palette.roseGoldLight;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _resolveCircleStatic(body, bodyR, obsX, obsY, obsR, restitution = 0.2) {
    const rSum = bodyR + obsR;
    const dx = body.x - obsX;
    if (dx > rSum || dx < -rSum) return null;
    const dy = body.y - obsY;
    if (dy > rSum || dy < -rSum) return null;

    const distSq = dx * dx + dy * dy;
    if (distSq >= rSum * rSum) return null;

    let nx;
    let ny;
    let dist;
    if (distSq <= 1e-6) {
      nx = 0;
      ny = 1;
      dist = 0;
    } else {
      dist = Math.sqrt(distSq);
      nx = dx / dist;
      ny = dy / dist;
    }

    const penetration = rSum - dist;
    body.x += nx * penetration;
    body.y += ny * penetration;

    const vn = body.vx * nx + body.vy * ny;
    if (vn < 0) {
      body.vx -= (1 + restitution) * vn * nx;
      body.vy -= (1 + restitution) * vn * ny;
    }

    return {
      nx,
      ny,
      cx: obsX + nx * obsR,
      cy: obsY + ny * obsR,
    };
  }

  _resolveArenaBoundaries(player, radius) {
    const { arena } = this.config.layout;
    const minX = arena.left + radius;
    const maxX = arena.right - radius;
    const minY = arena.top + radius;
    const maxY = arena.bottom - radius;
    let hits = 0;

    if (player.x < minX) {
      player.x = minX;
      if (player.vx < 0) player.vx = -player.vx * 0.15;
      player.boundaryFlashes.left = 0.4;
      hits += 1;
    } else if (player.x > maxX) {
      player.x = maxX;
      if (player.vx > 0) player.vx = -player.vx * 0.15;
      player.boundaryFlashes.right = 0.4;
      hits += 1;
    }

    if (player.y < minY) {
      player.y = minY;
      if (player.vy < 0) player.vy = -player.vy * 0.15;
      player.boundaryFlashes.top = 0.4;
      hits += 1;
    } else if (player.y > maxY) {
      player.y = maxY;
      if (player.vy > 0) player.vy = -player.vy * 0.15;
      player.boundaryFlashes.bottom = 0.4;
      hits += 1;
    }

    return hits;
  }

  _clearBlockedTarget(player, obsX, obsY, minClearR) {
    if (!player.moveTarget) return;
    const dx = player.moveTarget.x - obsX;
    const dy = player.moveTarget.y - obsY;
    if (dx * dx + dy * dy <= minClearR * minClearR) {
      player.moveTarget = null;
    }
  }

  _spawnContactEffect(x, y, tone) {
    if (this.time - this.lastSparkTime < 0.08) return;
    this.lastSparkTime = this.time;
    this.contactEffects.push({
      x,
      y,
      tone,
      life: 0.26,
      maxLife: 0.26,
    });
  }
}
