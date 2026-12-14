const PREVENTED_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Space',
]);

/**
 * Tracks keyboard and pointer input mapped to logical game coordinates.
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

    this.pointer = {
      x: config.width / 2,
      y: config.height / 2,
      isDown: false,
      justPressed: false,
      inside: false,
    };

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onBlur = this._handleBlur.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    this._onPointerLeave = this._handlePointerLeave.bind(this);

    this.attach();
  }

  attach() {
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);

    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('pointerleave', this._onPointerLeave);
  }

  detach() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);

    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('pointerleave', this._onPointerLeave);
  }

  isKeyDown(code) {
    return this.keysDown.has(code);
  }

  wasKeyPressed(code) {
    return this.keysPressed.has(code);
  }

  /** Clears single-frame edge triggers after each game tick. */
  endFrame() {
    this.keysPressed.clear();
    this.pointer.justPressed = false;
  }

  _handleKeyDown(event) {
    const tag = event.target && event.target.tagName;
    const isInteractive = tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
    if (!isInteractive && PREVENTED_KEYS.has(event.code)) {
      event.preventDefault();
    }
    if (!this.keysDown.has(event.code)) {
      this.keysPressed.add(event.code);
    }
    this.keysDown.add(event.code);
  }

  _handleKeyUp(event) {
    this.keysDown.delete(event.code);
  }

  _handleBlur() {
    this.keysDown.clear();
    this.keysPressed.clear();
    this.pointer.isDown = false;
    this.pointer.justPressed = false;
  }

  _updatePointerCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const scaleX = this.config.width / rect.width;
    const scaleY = this.config.height / rect.height;

    this.pointer.x = (event.clientX - rect.left) * scaleX;
    this.pointer.y = (event.clientY - rect.top) * scaleY;
  }

  _handlePointerMove(event) {
    this.pointer.inside = true;
    this._updatePointerCoords(event);
  }

  _handlePointerDown(event) {
    this.pointer.inside = true;
    this._updatePointerCoords(event);
    if (!this.pointer.isDown) {
      this.pointer.justPressed = true;
    }
    this.pointer.isDown = true;
  }

  _handlePointerUp() {
    this.pointer.isDown = false;
  }

  _handlePointerLeave() {
    this.pointer.inside = false;
  }
}
