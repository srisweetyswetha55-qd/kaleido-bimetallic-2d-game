/**
 * Central configuration for Kaleido Bimetallic.
 * Palette strictly uses Dark Plum, Royal Amethyst, Amber, and Rose Gold.
 */
const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const SAFE_MARGIN = 32;

export const GAME_CONFIG = Object.freeze({
  title: 'Kaleido Bimetallic',
  version: '0.12.0',
  width: LOGICAL_WIDTH,
  height: LOGICAL_HEIGHT,
  aspectRatio: LOGICAL_WIDTH / LOGICAL_HEIGHT,
  maxDeltaTime: 0.05,
  layout: Object.freeze({
    margin: SAFE_MARGIN,
    safeArea: Object.freeze({
      x: SAFE_MARGIN,
      y: SAFE_MARGIN,
      width: LOGICAL_WIDTH - SAFE_MARGIN * 2,
      height: LOGICAL_HEIGHT - SAFE_MARGIN * 2,
    }),
    // Playable sanctuary bounds clearing top and bottom HUD panels
    arena: Object.freeze({
      left: 72,
      right: LOGICAL_WIDTH - 72,
      top: 96,
      bottom: LOGICAL_HEIGHT - 106,
    }),
    center: Object.freeze({
      x: LOGICAL_WIDTH / 2,
      y: LOGICAL_HEIGHT / 2,
    }),
  }),
  player: Object.freeze({
    radius: 28,
    maxSpeed: 390,
    acceleration: 2400,
    damping: 10,
    rotateHoldSpeed: 3.1,
    rotateStepRad: Math.PI / 6,
    snapStepRad: Math.PI / 4,
    angleLerpSpeed: 16,
    pulseCooldown: 0.22,
    polarityCooldown: 0.2,
  }),
  bimetallic: Object.freeze({
    referenceTemp: 32,
    alphaAmber: 0.023,
    alphaRose: 0.009,
    bendGain: 1.85,
    maxBendRad: 1.05,
    naturalFreq: 9.5,
    dampingRatio: 0.48,
    contactWindow: 9,
    manualHeatRate: 36,
  }),
  crystalPayload: Object.freeze({
    gravity: 520,
    maxTravel: 74,
    balanceZone: 16,
    balanceMaxSpeed: 24,
    cradleCurve: 0.0026,
    damping: 2.2,
    restitution: 0.35,
    stabilizeRadius: 118,
    stabilizeForce: 340,
  }),
  heatThresholds: Object.freeze({
    hysteresis: 3,
    dwellSeconds: 0.18,
    cooldownSeconds: 1.2,
    tiers: Object.freeze([
      Object.freeze({ id: 'cryo', label: 'CRYO', min: 0, max: 20 }),
      Object.freeze({ id: 'temperate', label: 'TEMPERATE', min: 20, max: 50 }),
      Object.freeze({ id: 'harmonic', label: 'HARMONIC', min: 50, max: 75 }),
      Object.freeze({ id: 'surge', label: 'SURGE', min: 75, max: 90 }),
      Object.freeze({ id: 'overheat', label: 'OVERHEAT', min: 90, max: 100 }),
    ]),
  }),
  palette: Object.freeze({
    background: '#0b0510',
    plumVoid: '#08030c',
    plumDeep: '#12071a',
    plumMid: '#1d0c28',
    plumRich: '#2b123b',
    plumStone: '#381a4b',
    amethystDark: '#4d226e',
    amethyst: '#7e3db3',
    amethystBright: '#a562db',
    amethystMist: 'rgba(126, 61, 179, 0.22)',
    amberDark: '#92400e',
    amber: '#f59e0b',
    amberBright: '#fbbf24',
    amberGlow: 'rgba(245, 158, 11, 0.28)',
    roseGoldDark: '#854b54',
    roseGold: '#de9c9a',
    roseGoldLight: '#f3d0ca',
    roseGoldGlow: 'rgba(222, 156, 154, 0.28)',
    textPrimary: '#f5ebe6',
    textMuted: '#c4aab8',
  }),
});
