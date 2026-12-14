const PREVENTED_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Space',
]);

/**
 * Tracks keyboard, mouse button, pointer, and scroll-wheel inputs
 * mapped to logical 2D coordinates with invalid-input safeguards.
 */
export class Input {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ width: number, height: number }} config
   */
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;

    this.keysDown = new Set();
    this.keysPressed = new Set();
    this.wheelAccumulator = 0;

    this.pointer = {
      x: config.width / 2,
      y: config.height / 2,
      isDown: false,
      justPressed: false,
      rightJustPressed: false,
      inside: false,
    };

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onBlur = this.reset.bind(this);
    this._onVisibility = this._handleVisibilityChange.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    this._onPointerLeave = this._handlePointerLeave.bind(this);
    this._onWheel = this._handleWheel.bind(this);
    this._onContextMenu = this._handleContextMenu.bind(this);

    this.attach();
  }

  attach() {
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('visibilitychange', this._onVisibility);

    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('pointerleave', this._onPointerLeave);
    this.canvas.addEventListener('wheel', this._onWheel, { passive: false });
    this.canvas.addEventListener('contextmenu', this._onContextMenu);
  }

  detach() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    document.removeEventListener('visibilitychange', this._onVisibility);

    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('pointerleave', this._onPointerLeave);
    this.canvas.removeEventListener('wheel', this._onWheel);
    this.canvas.removeEventListener('contextmenu', this._onContextMenu);
  }

  isKeyDown(code) {
    return this.keysDown.has(code);
  }

  wasKeyPressed(code) {
    return this.keysPressed.has(code);
  }

  /**
   * Returns a normalized 2D movement vector from WASD and Arrow keys.
   * Opposing keys cancel cleanly and diagonals are normalized to unit length.
   * @returns {{ x: number, y: number }}
   */
  getMovementAxis() {
    const left = this.isKeyDown('KeyA') || this.isKeyDown('ArrowLeft');
    const right = this.isKeyDown('KeyD') || this.isKeyDown('ArrowRight');
    const up = this.isKeyDown('KeyW') || this.isKeyDown('ArrowUp');
    const down = this.isKeyDown('KeyS') || this.isKeyDown('ArrowDown');

    let x = (right ? 1 : 0) - (left ? 1 : 0);
    let y = (down ? 1 : 0) - (up ? 1 : 0);

    if (x !== 0 && y !== 0) {
      const invLen = 1 / Math.hypot(x, y);
      x *= invLen;
      y *= invLen;
    }

    return { x, y };
  }

  /**
   * Returns clamped scroll-wheel direction steps (-2..2) accumulated this frame.
   * @returns {number}
   */
  consumeWheelSteps() {
    const steps = this.wheelAccumulator;
    this.wheelAccumulator = 0;
    return steps;
  }

  /** Clears held and edge-triggered state (used on blur or scene transitions). */
  reset() {
    this.keysDown.clear();
    this.keysPressed.clear();
    this.wheelAccumulator = 0;
    this.pointer.isDown = false;
    this.pointer.justPressed = false;
    this.pointer.rightJustPressed = false;
  }

  /** Clears single-frame edge triggers after each game tick. */
  endFrame() {
    this.keysPressed.clear();
    this.wheelAccumulator = 0;
    this.pointer.justPressed = false;
    this.pointer.rightJustPressed = false;
  }

  _handleVisibilityChange() {
    if (document.hidden) {
      this.reset();
    }
  }

  _handleKeyDown(event) {
    // Ignore browser/system chord shortcuts (Ctrl, Alt, Meta)
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const tag = event.target && event.target.tagName;
    const isInteractive = tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
    if (!isInteractive && PREVENTED_KEYS.has(event.code)) {
      event.preventDefault();
    }

    // Ignore OS key-repeat for single-press triggers to prevent accidental input spam
    if (!event.repeat && !this.keysDown.has(event.code)) {
      this.keysPressed.add(event.code);
    }
    this.keysDown.add(event.code);
  }

  _handleKeyUp(event) {
    this.keysDown.delete(event.code);
  }

  _updatePointerCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return false;

    const scaleX = this.config.width / rect.width;
    const scaleY = this.config.height / rect.height;

    const rawX = (event.clientX - rect.left) * scaleX;
    const rawY = (event.clientY - rect.top) * scaleY;

    this.pointer.x = Math.min(this.config.width, Math.max(0, rawX));
    this.pointer.y = Math.min(this.config.height, Math.max(0, rawY));
    return true;
  }

  _handlePointerMove(event) {
    if (!this._updatePointerCoords(event)) return;
    this.pointer.inside = true;
  }

  _handlePointerDown(event) {
    if (!this._updatePointerCoords(event)) return;
    this.pointer.inside = true;

    if (event.button === 0) {
      if (!this.pointer.isDown) {
        this.pointer.justPressed = true;
      }
      this.pointer.isDown = true;
    } else if (event.button === 2) {
      this.pointer.rightJustPressed = true;
    }
  }

  _handlePointerUp(event) {
    if (event.button === 0) {
      this.pointer.isDown = false;
    }
  }

  _handlePointerLeave() {
    this.pointer.inside = false;
    this.pointer.isDown = false;
  }

  _handleWheel(event) {
    event.preventDefault();
    if (!Number.isFinite(event.deltaY) || event.deltaY === 0) return;

    const dir = Math.sign(event.deltaY);
    this.wheelAccumulator = Math.max(-2, Math.min(2, this.wheelAccumulator + dir));
  }

  _handleContextMenu(event) {
    event.preventDefault();
  }
}
