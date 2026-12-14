import { ASSET_MANIFEST } from './src/assets/AssetManifest.js';
import { AssetManager } from './src/assets/AssetManager.js';
import { AudioManager } from './src/audio/AudioManager.js';
import { GAME_CONFIG } from './src/config.js';
import { Engine } from './src/core/Engine.js';
import { Input } from './src/core/Input.js';
import { SceneManager } from './src/core/SceneManager.js';
import { SettingsStore } from './src/core/SettingsStore.js';
import { EffectsSystem } from './src/effects/EffectsSystem.js';
import { VisualEnvironment } from './src/environment/VisualEnvironment.js';
import { MenuScene } from './src/scenes/MenuScene.js';
import { PlayScene } from './src/scenes/PlayScene.js';
import { HudController } from './src/ui/HudController.js';
import { MainMenuController } from './src/ui/MainMenuController.js';

/**
 * Entry point for Kaleido Bimetallic.
 * Initializes core 2D systems, assets, audio, VFX, visual environment, Main Menu, and HUD.
 */
function bootstrap() {
  const canvas = document.getElementById('game-canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Could not find #game-canvas element.');
  }

  const input = new Input(canvas, GAME_CONFIG);
  const settings = new SettingsStore();
  const assets = new AssetManager(ASSET_MANIFEST);
  const audio = new AudioManager(settings);
  const effects = new EffectsSystem(GAME_CONFIG);
  const environment = new VisualEnvironment(GAME_CONFIG);
  const hud = new HudController();
  const context = {
    config: GAME_CONFIG,
    input,
    settings,
    assets,
    audio,
    effects,
    environment,
    hud,
  };

  const scenes = new SceneManager(context);
  const engine = new Engine({ canvas, config: GAME_CONFIG, input, scenes });

  const menuScene = new MenuScene();
  const playScene = new PlayScene();

  scenes.register('menu', menuScene);
  scenes.register('play', playScene);

  const menuUI = new MainMenuController({
    settings,
    audio,
    onPlay: () => {
      effects.triggerTransition(0.5);
      audio.setMusicMode('play');
      menuUI.hideMenu();
      scenes.switchTo('play');
    },
    onReturnMenu: () => {
      effects.triggerTransition(0.45);
      audio.setMusicMode('menu');
      scenes.switchTo('menu');
      menuUI.showMenu();
    },
    onPulse: (kind) => {
      if (scenes.currentName === 'menu') {
        menuScene.triggerPulse(kind);
      }
    },
  });

  assets.onProgress((report) => {
    menuUI.updateAssetStatus(report);
  });
  assets.preloadAll();

  scenes.switchTo('menu');
  menuUI.showMenu();
  engine.start();
}

bootstrap();
