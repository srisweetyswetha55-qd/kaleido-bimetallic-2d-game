/**
 * Organized manifest of all image and sprite assets for Kaleido Bimetallic.
 * Each entry defines its logical key, path, dimensions, and fallback hint.
 */
export const ASSET_MANIFEST = Object.freeze({
  'sprite.player.amber': {
    src: './assets/images/sprites/player-shard.svg',
    width: 96,
    height: 96,
    fallbackShape: 'diamond',
    fallbackTone: 'amber',
  },
  'sprite.player.amethyst': {
    src: './assets/images/sprites/player-shard-amethyst.svg',
    width: 96,
    height: 96,
    fallbackShape: 'diamond',
    fallbackTone: 'amethyst',
  },
  'sprite.shard.diamond': {
    src: './assets/images/sprites/shard-diamond.svg',
    width: 96,
    height: 96,
    fallbackShape: 'diamond',
    fallbackTone: 'amber',
  },
  'sprite.shard.hexPrism': {
    src: './assets/images/sprites/shard-hex-prism.svg',
    width: 96,
    height: 96,
    fallbackShape: 'hexPrism',
    fallbackTone: 'amethyst',
  },
  'sprite.shard.triBlade': {
    src: './assets/images/sprites/shard-tri-blade.svg',
    width: 96,
    height: 96,
    fallbackShape: 'triBlade',
    fallbackTone: 'amber',
  },
  'sprite.shard.octaStar': {
    src: './assets/images/sprites/shard-octa-star.svg',
    width: 96,
    height: 96,
    fallbackShape: 'octaStar',
    fallbackTone: 'amethyst',
  },
  'sprite.sanctuary.core': {
    src: './assets/images/sprites/sanctuary-core.svg',
    width: 96,
    height: 96,
    fallbackShape: 'core',
    fallbackTone: 'roseGold',
  },
});
