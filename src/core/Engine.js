/**
 * Core 2D game loop and HiDPI canvas manager.
 */
export class Engine {
  /**
   * @param {{ canvas: HTMLCanvasElement, config: object, input: object, scenes: object }} options
   */
  constructor({ canvas, config, input, scenes }) {
    this.canvas = canvas;
    this.config = config;
    this.input = input;
    this.scenes = scenes;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to acquire 2D rendering context.');
    }
    this.ctx = ctx;

    this.dpr = 1;
    this.running = false;
    this.paused = false;
    this._rafId = null;
    this._lastTime = 0;

    this.stats = {
      fps: 0,
      elapsed: 0,
    };
    this._fpsFrames = 0;
    this._fpsTimer = 0;

    this._onFrame = this._tick.bind(this);
    this._onResize = this.resize.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._resizeObserver = null;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.paused = false;
    this.resize();

    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', this._onResize);
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this._resizeObserver = new ResizeObserver(this._onResize);
      this._resizeObserver.observe(this.canvas.parentElement);
    }

    this._lastTime = performance.now();
    this._rafId = requestAnimationFrame(this._onFrame);
  }

  stop() {
    if (!this.running) return;
    this.running = false;

    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }

    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('orientationchange', this._onResize);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
  }

  pause() {
    this.paused = true;
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    this._lastTime = performance.now();
  }

  /** Synchronizes the canvas backing store with devicePixelRatio for crisp 2D rendering. */
  resize() {
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(this.config.width * nextDpr);
    const nextH = Math.round(this.config.height * nextDpr);

    if (this.dpr === nextDpr && this.canvas.width === nextW && this.canvas.height === nextH) {
      return;
    }

    this.dpr = nextDpr;
    this.canvas.width = nextW;
    this.canvas.height = nextH;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  _handleVisibilityChange() {
    if (document.hidden) {
      this.pause();
    } else {
      this.resume();
    }
  }

  _tick(now) {
    if (!this.running) return;

    const rawDt = (now - this._lastTime) / 1000;
    this._lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0), this.config.maxDeltaTime);

    if (!this.paused) {
      this.stats.elapsed += dt;
      this._updateFps(rawDt);

      this.scenes.update(dt, this.stats);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.scenes.render(this.ctx);
    }

    this.input.endFrame();
    this._rafId = requestAnimationFrame(this._onFrame);
  }

  _updateFps(rawDt) {
    this._fpsFrames += 1;
    this._fpsTimer += rawDt;
    if (this._fpsTimer >= 0.5) {
      this.stats.fps = Math.round(this._fpsFrames / this._fpsTimer);
      this._fpsFrames = 0;
      this._fpsTimer = 0;
    }
  }
}
