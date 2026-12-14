/**
 * Manages named 2D game scenes and their enter/update/render/exit lifecycle.
 */
export class SceneManager {
  /**
   * @param {{ config: object, input: object }} context
   */
  constructor(context) {
    this.context = context;
    this.registry = new Map();
    this.currentScene = null;
    this.currentName = null;
  }

  /**
   * Registers a scene factory or scene instance by name.
   * @param {string} name
   * @param {Function|object} factoryOrScene
   */
  register(name, factoryOrScene) {
    this.registry.set(name, factoryOrScene);
  }

  /**
   * Transitions from the active scene to the named scene.
   * @param {string} name
   * @param {unknown} [payload]
   */
  switchTo(name, payload = null) {
    const entry = this.registry.get(name);
    if (!entry) {
      throw new Error(`Scene "${name}" is not registered.`);
    }

    if (this.currentScene && typeof this.currentScene.exit === 'function') {
      this.currentScene.exit(this.context);
    }

    const nextScene = typeof entry === 'function' ? entry() : entry;
    this.currentScene = nextScene;
    this.currentName = name;

    if (typeof this.currentScene.enter === 'function') {
      this.currentScene.enter(this.context, payload);
    }
  }

  update(dt, stats) {
    if (this.currentScene && typeof this.currentScene.update === 'function') {
      this.currentScene.update(dt, this.context, stats);
    }
  }

  render(ctx) {
    if (this.currentScene && typeof this.currentScene.render === 'function') {
      this.currentScene.render(ctx, this.context);
    }
  }
}
