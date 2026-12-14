/**
 * Central configuration for Kaleido Bimetallic.
 * All rendering and simulation coordinates target the logical 16:9 canvas space.
 */
export const GAME_CONFIG = Object.freeze({
  title: 'Kaleido Bimetallic',
  version: '0.1.0',
  width: 1280,
  height: 720,
  maxDeltaTime: 0.05,
  palette: Object.freeze({
    background: '#0d111a',
    grid: 'rgba(147, 161, 184, 0.08)',
    copper: '#d97745',
    copperGlow: 'rgba(217, 119, 69, 0.28)',
    steel: '#6ec4e8',
    steelGlow: 'rgba(110, 196, 232, 0.28)',
    textPrimary: '#e8edf5',
    textMuted: '#93a1b8',
  }),
});
