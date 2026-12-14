import { ASSET_MANIFEST } from './src/assets/AssetManifest.js';
import { AssetManager } from './src/assets/AssetManager.js';
import { AudioManager } from './src/audio/AudioManager.js';
import { GAME_CONFIG } from './src/config.js';
import { Engine } from './src/core/Engine.js';
import { GameStateManager } from './src/core/GameStateManager.js';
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
 * Initializes core 2D systems, game state machine, assets, audio, VFX, Main Menu, and HUD.
 */
function bootstrap() {
  const canvas = document.getElementById('game-canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Could not find #game-canvas element.');
  }

  const input = new Input(canvas, GAME_CONFIG);
  const settings = new SettingsStore();
  const gameState = new GameStateManager('menu');
  const assets = new AssetManager(ASSET_MANIFEST);
  const audio = new AudioManager(settings);
  const effects = new EffectsSystem(GAME_CONFIG);
  const environment = new VisualEnvironment(GAME_CONFIG);
  const hud = new HudController();

  const returnToMenu = () => {
    effects.triggerTransition(0.45);
    audio.setMusicMode('menu');
    hud.hideAllStateModals();
    gameState.transitionTo('menu');
    scenes.switchTo('menu');
    menuUI.showMenu();
  };

  const context = {
    config: GAME_CONFIG,
    input,
    settings,
    gameState,
    assets,
    audio,
    effects,
    environment,
    hud,
    returnToMenu,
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
      gameState.transitionTo('playing');
      scenes.switchTo('play');
    },
    onReturnMenu: returnToMenu,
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
