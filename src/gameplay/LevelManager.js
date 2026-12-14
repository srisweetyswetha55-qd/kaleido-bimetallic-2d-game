/**
 * Defines level configurations (starting with Level 1: Tutorial Vault),
 * evaluates all level completion conditions, and drives guided tutorial steps.
 */
export class LevelManager {
  constructor() {
    this.currentLevel = 1;
    this.completed = false;
    this.completionTimer = 0;
  }

  /**
   * Returns configuration for the requested level.
   * Level 1 is the beginner-friendly Tutorial Vault with 2 bilateral shards,
   * 1 primary symmetry axis, and 1 primary HARMONIC circuit latch.
   * @param {number} level
   */
  getLevelSpec(level) {
    if (level === 1) {
      return {
        level: 1,
        name: 'Tutorial Vault',
        subtitle: 'Awaken the Bimetallic Sanctuary',
        axisCount: 1,
        shardCount: 2,
        latchCount: 1,
        isTutorial: true,
        completionBonus: 750,
      };
    }

    if (level === 2) {
      return {
        level: 2,
        name: 'Amethyst Atrium',
        subtitle: 'Dual-Polarity Calibration',
        axisCount: 2,
        shardCount: 3,
        latchCount: 2,
        isTutorial: false,
        completionBonus: 1000,
      };
    }

    return {
      level,
      name: `Clockwork Sanctum ${level}`,
      subtitle: 'Full Kaleidoscopic Resonance',
      axisCount: Math.min(4, 1 + Math.floor(level / 2)),
      shardCount: Math.min(6, 2 + level),
      latchCount: Math.min(4, level),
      isTutorial: false,
      completionBonus: 1000 + (level - 2) * 350,
    };
  }

  startLevel(level) {
    this.currentLevel = level;
    this.completed = false;
    this.completionTimer = 0;
    return this.getLevelSpec(level);
  }

  /**
   * Evaluates whether all completion requirements for the active level are satisfied,
   * and generates live guided instruction steps for Tutorial Vault.
   * @param {number} dt
   * @param {{
   *   alignedCount: number,
   *   totalShards: number,
   *   latchedCount: number,
   *   totalLatches: number,
   *   isCrystalBalanced: boolean,
   *   isCrystalFractured: boolean,
   *   heatTierId: string
   * }} state
   * @returns {{
   *   spec: object,
   *   steps: Array<{ id: string, label: string, done: boolean, active: boolean }>,
   *   allConditionsMet: boolean,
   *   justCompleted: boolean,
   *   objectiveText: string
   * }}
   */
  evaluate(dt, state) {
    const spec = this.getLevelSpec(this.currentLevel);

    const shardsDone = state.totalShards > 0 && state.alignedCount >= state.totalShards;
    const latchesDone = state.totalLatches > 0 && state.latchedCount >= state.totalLatches;
    const crystalDone = Boolean(state.isCrystalBalanced) && !state.isCrystalFractured;

    const steps = spec.isTutorial
      ? [
          {
            id: 'shards',
            label: `Align Vault Prisms (${state.alignedCount}/${state.totalShards}) — Click or press Q/E nearby`,
            done: shardsDone,
            active: !shardsDone,
          },
          {
            id: 'latch',
            label: `Heat to HARMONIC (50–75%) with X to lock Primary Latch (${state.latchedCount}/${state.totalLatches})`,
            done: latchesDone,
            active: shardsDone && !latchesDone,
          },
          {
            id: 'balance',
            label: 'Keep Heart Crystal BALANCED on the tilting beam',
            done: crystalDone,
            active: shardsDone && latchesDone && !crystalDone,
          },
        ]
      : [];

    const allConditionsMet = shardsDone && latchesDone && crystalDone;
    let justCompleted = false;

    if (!this.completed) {
      if (allConditionsMet) {
        // Brief hold confirmation (0.45s) so transient touches don't prematurely clear
        this.completionTimer += dt;
        if (this.completionTimer >= 0.45) {
          this.completed = true;
          justCompleted = true;
        }
      } else {
        this.completionTimer = Math.max(0, this.completionTimer - dt * 2);
      }
    }

    const objectiveText = spec.isTutorial
      ? `Tutorial Vault • Prisms ${state.alignedCount}/${state.totalShards} • Latch ${state.latchedCount}/${state.totalLatches}`
      : `Prisms ${state.alignedCount}/${state.totalShards} • Latches ${state.latchedCount}/${state.totalLatches}`;

    return {
      spec,
      steps,
      allConditionsMet,
      justCompleted,
      objectiveText,
    };
  }
}
