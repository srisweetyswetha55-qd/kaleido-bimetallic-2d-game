/**
 * Centralized JavaScript Asset Management System.
 * Handles efficient concurrent image loading, decode caching, sprite/sprite-sheet
 * rendering, loading state tracking, and graceful fallback generation for missing assets.
 */
export class AssetManager {
  /**
   * @param {Record<string, object>} [manifest]
   * @param {{ timeoutMs?: number }} [options]
   */
  constructor(manifest = {}, options = {}) {
    this.manifest = { ...manifest };
    this.timeoutMs = options.timeoutMs ?? 6000;

    /** @type {'idle'|'loading'|'ready'|'degraded'} */
    this.state = 'idle';

    /** @type {Map<string, { status: 'idle'|'loading'|'loaded'|'fallback', drawable: HTMLImageElement|HTMLCanvasElement|null, entry: object, error: string|null }>} */
    this.assets = new Map();

    /** @type {Map<string, Promise<object>>} */
    this.inFlight = new Map();

    /** @type {Map<string, HTMLCanvasElement>} */
    this.fallbackCache = new Map();

    this.listeners = new Set();

    for (const [key, entry] of Object.entries(this.manifest)) {
      this.assets.set(key, {
        status: 'idle',
        drawable: null,
        entry,
        error: null,
      });
    }
  }

  /**
   * Registers an additional asset dynamically at runtime.
   * @param {string} key
   * @param {object} entry
   */
  register(key, entry) {
    if (!key || !entry) return;
    this.manifest[key] = entry;
    if (!this.assets.has(key)) {
      this.assets.set(key, {
        status: 'idle',
        drawable: null,
        entry,
        error: null,
      });
    }
  }

  /**
   * Subscribes to loading progress and state changes.
   * @param {Function} listener
   * @returns {Function} Unsubscribe callback
   */
  onProgress(listener) {
    this.listeners.add(listener);
    listener(this.getReport());
    return () => this.listeners.delete(listener);
  }

  /**
   * Preloads all assets in the manifest concurrently without rejecting on individual failures.
   * @returns {Promise<object>} Final loading report
   */
  async preloadAll() {
    const keys = Object.keys(this.manifest);
    if (keys.length === 0) {
      this.state = 'ready';
      this._emit();
      return this.getReport();
    }

    this.state = 'loading';
    this._emit();

    await Promise.allSettled(keys.map((key) => this.load(key)));

    const report = this.getReport();
    this.state = report.fallback > 0 ? 'degraded' : 'ready';
    this._emit();
    return report;
  }

  /**
   * Loads a single asset by manifest key, deduplicating concurrent requests
   * and guaranteeing a safe fallback drawable if loading fails.
   * @param {string} key
   * @returns {Promise<object>}
   */
  load(key) {
    const existing = this.assets.get(key);
    if (existing && (existing.status === 'loaded' || existing.status === 'fallback')) {
      return Promise.resolve(existing);
    }

    if (this.inFlight.has(key)) {
      return this.inFlight.get(key);
    }

    const entry = this.manifest[key];
    if (!entry || typeof entry.src !== 'string' || entry.src.trim() === '') {
      const record = this._activateFallback(key, entry || {}, 'Missing or invalid asset path');
      return Promise.resolve(record);
    }

    const record = existing || { status: 'loading', drawable: null, entry, error: null };
    record.status = 'loading';
    this.assets.set(key, record);
    this._emit();

    const promise = new Promise((resolve) => {
      const img = new Image();
      let settled = false;

      const finishLoaded = async () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timerId);

        if (typeof img.decode === 'function') {
          try {
            await img.decode();
          } catch {
            // Ignore decode rejection for SVG/partial browser implementations if image loaded cleanly
          }
        }

        record.status = 'loaded';
        record.drawable = img;
        record.error = null;
        this.inFlight.delete(key);
        this._emit();
        resolve(record);
      };

      const finishFailed = (reason) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timerId);
        this.inFlight.delete(key);

        const fallbackRecord = this._activateFallback(key, entry, reason);
        resolve(fallbackRecord);
      };

      const timerId = window.setTimeout(() => {
        finishFailed(`Asset load timeout (${this.timeoutMs}ms): ${entry.src}`);
      }, this.timeoutMs);

      img.onload = finishLoaded;
      img.onerror = () => finishFailed(`Failed to load image: ${entry.src}`);
      img.onabort = () => finishFailed(`Aborted loading image: ${entry.src}`);
      img.src = entry.src;
    });

    this.inFlight.set(key, promise);
    return promise;
  }

  /**
   * Returns whether an asset has finished loading (either primary image or fallback).
   * @param {string} key
   * @returns {boolean}
   */
  isReady(key) {
    const record = this.assets.get(key);
    return Boolean(record && record.drawable && (record.status === 'loaded' || record.status === 'fallback'));
  }

  /**
   * Returns a drawable (loaded Image or cached fallback Canvas) for any key,
   * never returning null or throwing even for unregistered keys.
   * @param {string} key
   * @returns {HTMLImageElement|HTMLCanvasElement|null}
   */
  getDrawable(key) {
    const record = this.assets.get(key);
    if (record && record.drawable) {
      if (
        typeof HTMLImageElement !== 'undefined' &&
        record.drawable instanceof HTMLImageElement &&
        (!record.drawable.complete || record.drawable.naturalWidth === 0)
      ) {
        return this._getOrCreateFallback(key, record.entry);
      }
      return record.drawable;
    }
    return this._getOrCreateFallback(key, record ? record.entry : {});
  }

  /**
   * Draws a centered, optionally rotated sprite image (or cached fallback).
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} key
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   * @param {number} [rotation=0]
   * @param {number} [alpha=1]
   * @returns {boolean} True if drawn cleanly
   */
  drawSprite(ctx, key, x, y, width, height, rotation = 0, alpha = 1) {
    const drawable = this.getDrawable(key);
    if (!drawable) return false;

    ctx.save();
    ctx.translate(x, y);
    if (rotation !== 0) {
      ctx.rotate(rotation);
    }
    if (alpha !== 1) {
      ctx.globalAlpha *= alpha;
    }
    ctx.drawImage(drawable, -width / 2, -height / 2, width, height);
    ctx.restore();
    return true;
  }

  /**
   * Draws a single frame from a sprite-sheet image using manifest grid metadata.
   * Falls back to full-sprite drawing if the fallback canvas or non-sheet asset is active.
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} key
   * @param {number} frameIndex
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   * @param {number} [rotation=0]
   * @returns {boolean}
   */
  drawSpriteFrame(ctx, key, frameIndex, x, y, width, height, rotation = 0) {
    const record = this.assets.get(key);
    const drawable = this.getDrawable(key);
    if (!drawable) return false;

    const entry = record ? record.entry : this.manifest[key];
    if (
      !entry ||
      !entry.frameWidth ||
      !entry.frameHeight ||
      record?.status === 'fallback'
    ) {
      return this.drawSprite(ctx, key, x, y, width, height, rotation);
    }

    const cols = Math.max(1, entry.columns || Math.floor(drawable.width / entry.frameWidth) || 1);
    const safeFrame = Math.max(0, Math.floor(frameIndex));
    const sx = (safeFrame % cols) * entry.frameWidth;
    const sy = Math.floor(safeFrame / cols) * entry.frameHeight;

    ctx.save();
    ctx.translate(x, y);
    if (rotation !== 0) {
      ctx.rotate(rotation);
    }
    ctx.drawImage(
      drawable,
      sx,
      sy,
      entry.frameWidth,
      entry.frameHeight,
      -width / 2,
      -height / 2,
      width,
      height
    );
    ctx.restore();
    return true;
  }

  /**
   * Returns structured asset loading progress and diagnostics.
   */
  getReport() {
    const total = this.assets.size;
    let loaded = 0;
    let fallback = 0;
    let loading = 0;

    for (const record of this.assets.values()) {
      if (record.status === 'loaded') loaded += 1;
      else if (record.status === 'fallback') fallback += 1;
      else if (record.status === 'loading') loading += 1;
    }

    const completed = loaded + fallback;
    const progress = total === 0 ? 1 : completed / total;

    return {
      state: this.state,
      total,
      loaded,
      fallback,
      loading,
      completed,
      progress,
    };
  }

  _activateFallback(key, entry, reason) {
    console.warn(`[AssetManager] Using fallback for "${key}": ${reason}`);
    const fallbackDrawable = this._getOrCreateFallback(key, entry);
    const record = this.assets.get(key) || { status: 'fallback', drawable: null, entry, error: null };
    record.status = 'fallback';
    record.drawable = fallbackDrawable;
    record.error = reason;
    this.assets.set(key, record);
    this._emit();
    return record;
  }

  _getOrCreateFallback(key, entry = {}) {
    if (this.fallbackCache.has(key)) {
      return this.fallbackCache.get(key);
    }

    const size = Math.max(48, entry.width || 96);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.36;
      const isAmber = entry.fallbackTone === 'amber';

      ctx.translate(cx, cy);
      ctx.fillStyle = isAmber ? '#d97706' : '#7e3db3';
      ctx.strokeStyle = '#de9c9a';
      ctx.lineWidth = Math.max(2, size * 0.03);

      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(0, -r * 0.72);
      ctx.lineTo(-r, 0);
      ctx.lineTo(0, r * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(3, size * 0.06), 0, Math.PI * 2);
      ctx.fill();
    }

    this.fallbackCache.set(key, canvas);
    return canvas;
  }

  _emit() {
    const report = this.getReport();
    for (const listener of this.listeners) {
      listener(report);
    }
  }
}
