/**
 * Central configuration for Kaleido Bimetallic.
 * All rendering and simulation coordinates target the logical 16:9 canvas space.
 */
const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const SAFE_MARGIN = 32;

export const GAME_CONFIG = Object.freeze({
  title: 'Kaleido Bimetallic',
  version: '0.2.0',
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
    center: Object.freeze({
      x: LOGICAL_WIDTH / 2,
      y: LOGICAL_HEIGHT / 2,
    }),
  }),
  palette: Object.freeze({
    background: '#080912',
    skyTop: '#06070e',
    skyMid: '#111526',
    skyHorizon: '#181426',
    citadelFar: '#0b0e19',
    citadelNear: '#0f1321',
    groundTop: '#0c0f1a',
    groundBottom: '#05060b',
    grid: 'rgba(147, 161, 184, 0.07)',
    copper: '#d97745',
    copperDim: 'rgba(217, 119, 69, 0.22)',
    copperGlow: 'rgba(217, 119, 69, 0.34)',
    steel: '#6ec4e8',
    steelDim: 'rgba(110, 196, 232, 0.2)',
    steelGlow: 'rgba(110, 196, 232, 0.32)',
    arcaneMist: 'rgba(114, 88, 178, 0.16)',
    textPrimary: '#e8edf5',
    textMuted: '#93a1b8',
  }),
});
