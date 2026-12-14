/**
 * Defines level configurations (Level 1: Tutorial Vault, Level 2: Dual Target Vault, ...),
 * evaluates all level completion conditions, and drives guided tutorial/tactical hints.
 */
export class LevelManager {
  constructor() {
    this.currentLevel = 1;
    this.maxCampaignLevel = 3;
    this.completed = false;
    this.completionTimer = 0;
  }

  /**
   * Returns configuration for the requested level.
   * @param {number} level
   */
  getLevelSpec(level) {
    if (level === 1) {
      return {
        level: 1,
        name: 'Tutorial Vault',
        subtitle: 'Awaken the Bimetallic Sanctuary',
        completionMessage:
          'The Tutorial Vault resonates in harmony. Prepare for split-lane thermal mastery in the Dual Target Vault.',
        axisCount: 1,
        shardCount: 2,
        latchCount: 1,
        splitLanes: false,
        latchDuration: 0, // Persistent latch in Tutorial Vault
        contactWindow: 9,
        ambientDriftRate: 0.32,
        beamTorqueScale: 1,
        latchPresets: [{ temp: 62, tierId: 'harmonic' }],
        isTutorial: true,
        isFinalLevel: false,
        completionBonus: 750,
      };
    }

    if (level === 2) {
      return {
        level: 2,
        name: 'Dual Target Vault',
        subtitle: 'Split-Lane Thermal Calibration',
        completionMessage:
          'Both opposing thermal lanes stabilized! Enter the Grand Kaleido Sanctum to restore the Sanctuary.',
        axisCount: 2,
        shardCount: 4,
        latchCount: 2,
        splitLanes: true,
        latchDuration: 16, // Timed latch window requiring brisk split-lane calibration
        contactWindow: 6, // Tighter heat threshold window
        ambientDriftRate: 0.52,
        beamTorqueScale: 1.25,
        latchPresets: [
          { temp: 14, tierId: 'cryo' },
          { temp: 82, tierId: 'surge' },
        ],
        isTutorial: false,
        isFinalLevel: false,
        completionBonus: 1200,
      };
    }

    return {
      level,
      name: level === 3 ? 'Grand Kaleido Sanctum' : `Clockwork Sanctum ${level}`,
      subtitle: 'Full Kaleidoscopic Resonance',
      completionMessage:
        'All kaleidoscopic chambers harmonized! You mastered bimetallic bending, thermal thresholds, and crystal balance.',
      axisCount: Math.min(4, 2 + Math.floor((level - 2) / 2)),
      shardCount: Math.min(6, 2 + level),
      latchCount: Math.min(4, level),
      splitLanes: true,
      latchDuration: Math.max(12, 18 - level),
      contactWindow: 5.5,
      ambientDriftRate: 0.58,
      beamTorqueScale: 1.35,
      latchPresets: [
        { temp: 14, tierId: 'cryo' },
        { temp: 82, tierId: 'surge' },
        { temp: 62, tierId: 'harmonic' },
        { temp: 14, tierId: 'cryo' },
      ],
      isTutorial: false,
      isFinalLevel: level >= this.maxCampaignLevel,
      completionBonus: 1200 + (level - 2) * 400,
    };
  }

  startLevel(level) {
    this.currentLevel = level;
    this.completed = false;
    this.completionTimer = 0;
    return this.getLevelSpec(level);
  }

  /**
   * Evaluates whether all completion requirements for the active level are satisfied.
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
   */
  evaluate(dt, state) {
    const spec = this.getLevelSpec(this.currentLevel);

    const shardsDone = state.totalShards > 0 && state.alignedCount >= state.totalShards;
    const latchesDone = state.totalLatches > 0 && state.latchedCount >= state.totalLatches;
    const crystalDone = Boolean(state.isCrystalBalanced) && !state.isCrystalFractured;

    let steps = [];
    if (spec.isTutorial) {
      steps = [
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
      ];
    } else if (spec.level === 2) {
      steps = [
        {
          id: 'shards',
          label: `Split-Lane Prisms (${state.alignedCount}/${state.totalShards}) — Cross central fulcrum gate`,
          done: shardsDone,
          active: !shardsDone,
        },
        {
          id: 'latch',
          label: `Dual Timed Latches (${state.latchedCount}/${state.totalLatches}) — Left: CRYO (<20°) | Right: SURGE (75–90°)`,
          done: latchesDone,
          active: shardsDone && !latchesDone,
        },
        {
          id: 'balance',
          label: 'Maintain Heart Crystal Balance against dual-lane torque',
          done: crystalDone,
          active: shardsDone && latchesDone && !crystalDone,
        },
      ];
    }

    const allConditionsMet = shardsDone && latchesDone && crystalDone;
    let justCompleted = false;

    if (!this.completed) {
      if (allConditionsMet) {
        this.completionTimer += dt;
        if (this.completionTimer >= 0.45) {
          this.completed = true;
          justCompleted = true;
        }
      } else {
        this.completionTimer = Math.max(0, this.completionTimer - dt * 2);
      }
    }

    const objectiveText = `${spec.name} • Prisms ${state.alignedCount}/${state.totalShards} • Latches ${state.latchedCount}/${state.totalLatches}`;

    return {
      spec,
      steps,
      allConditionsMet,
      justCompleted,
      objectiveText,
    };
  }
}
