import { GAME_CONFIG } from './src/config.js';
import { Engine } from './src/core/Engine.js';
import { Input } from './src/core/Input.js';
import { SceneManager } from './src/core/SceneManager.js';
import { BootScene } from './src/scenes/BootScene.js';

/**
 * Entry point for Kaleido Bimetallic.
 * Initializes core 2D engine systems and boots the starter scene.
 */
function bootstrap() {
  const canvas = document.getElementById('game-canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Could not find #game-canvas element.');
  }

  const input = new Input(canvas, GAME_CONFIG);
  const scenes = new SceneManager({ config: GAME_CONFIG, input });
  const engine = new Engine({ canvas, config: GAME_CONFIG, input, scenes });

  scenes.register('boot', () => new BootScene());
  scenes.switchTo('boot');

  engine.start();
}

bootstrap();
