// Auto-generated standalone bundle for file:// direct launch (synchronized with game.js and src modules)
(function () {
  'use strict';
  const __M = {};
  __M['src/config.js'] = (function () {
    /**
     * Central configuration for Kaleido Bimetallic.
     * Palette strictly uses Dark Plum, Royal Amethyst, Amber, and Rose Gold.
     */
    const LOGICAL_WIDTH = 1280;
    const LOGICAL_HEIGHT = 720;
    const SAFE_MARGIN = 32;

    const GAME_CONFIG = Object.freeze({
      title: 'Kaleido Bimetallic',
      version: '1.3.0',
      width: LOGICAL_WIDTH,
      height: LOGICAL_HEIGHT,
      aspectRatio: LOGICAL_WIDTH / LOGICAL_HEIGHT,
      maxDeltaTime: 0.05,
      layout: Object.freeze({
        margin: SAFE_MARGIN,
        safeArea: Object.freeze({
          x: SAFE_MARGIN,
          y: SAFE_MARGIN,
          width: LOGICAL_WIDTH - SAFE_MARGIN * 2,
          height: LOGICAL_HEIGHT - SAFE_MARGIN * 2,
        }),
        // Playable sanctuary bounds clearing top and bottom HUD panels
        arena: Object.freeze({
          left: 72,
          right: LOGICAL_WIDTH - 72,
          top: 96,
          bottom: LOGICAL_HEIGHT - 106,
        }),
        center: Object.freeze({
          x: LOGICAL_WIDTH / 2,
          y: LOGICAL_HEIGHT / 2,
        }),
      }),
      player: Object.freeze({
        radius: 28,
        maxSpeed: 390,
        acceleration: 2400,
        damping: 10,
        rotateHoldSpeed: 3.1,
        rotateStepRad: Math.PI / 6,
        snapStepRad: Math.PI / 4,
        angleLerpSpeed: 16,
        pulseCooldown: 0.22,
        polarityCooldown: 0.2,
      }),
      bimetallic: Object.freeze({
        referenceTemp: 32,
        alphaAmber: 0.023,
        alphaRose: 0.009,
        bendGain: 1.85,
        maxBendRad: 1.05,
        naturalFreq: 9.5,
        dampingRatio: 0.48,
        contactWindow: 9,
        manualHeatRate: 36,
      }),
      crystalPayload: Object.freeze({
        gravity: 520,
        maxTravel: 78,
        balanceZone: 16,
        balanceMaxSpeed: 24,
        cradleCurve: 0.0022,
        damping: 2.2,
        restitution: 0.35,
        stabilizeRadius: 118,
        stabilizeForce: 340,
        mass: 1.8,
      }),
      tiltingBeam: Object.freeze({
        halfLength: 92,
        momentOfInertia: 240,
        angularDamping: 520,
        restoringSpring: 680,
        maxAngle: 0.34,
        unstableAngle: 0.13,
        criticalAngle: 0.24,
        bimetallicTorqueGain: 165,
        playerTorqueGain: 2.6,
      }),
      heatThresholds: Object.freeze({
        hysteresis: 3,
        dwellSeconds: 0.18,
        cooldownSeconds: 1.2,
        tiers: Object.freeze([
          Object.freeze({ id: 'cryo', label: 'CRYO', min: 0, max: 20 }),
          Object.freeze({ id: 'temperate', label: 'TEMPERATE', min: 20, max: 50 }),
          Object.freeze({ id: 'harmonic', label: 'HARMONIC', min: 50, max: 75 }),
          Object.freeze({ id: 'surge', label: 'SURGE', min: 75, max: 90 }),
          Object.freeze({ id: 'overheat', label: 'OVERHEAT', min: 90, max: 100 }),
        ]),
      }),
      palette: Object.freeze({
        background: '#0b0510',
        plumVoid: '#08030c',
        plumDeep: '#12071a',
        plumMid: '#1d0c28',
        plumRich: '#2b123b',
        plumStone: '#381a4b',
        amethystDark: '#4d226e',
        amethyst: '#7e3db3',
        amethystBright: '#a562db',
        amethystMist: 'rgba(126, 61, 179, 0.22)',
        amberDark: '#92400e',
        amber: '#f59e0b',
        amberBright: '#fbbf24',
        amberGlow: 'rgba(245, 158, 11, 0.28)',
        roseGoldDark: '#854b54',
        roseGold: '#de9c9a',
        roseGoldLight: '#f3d0ca',
        roseGoldGlow: 'rgba(222, 156, 154, 0.28)',
        textPrimary: '#f5ebe6',
        textMuted: '#c4aab8',
      }),
    });

    return { GAME_CONFIG: GAME_CONFIG };
  })();
  __M['src/assets/AssetManifest.js'] = (function () {
    /**
     * Organized manifest of all image and sprite assets for Kaleido Bimetallic.
     * Each entry defines its logical key, path, dimensions, and fallback hint.
     */
    const ASSET_MANIFEST = Object.freeze({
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

    return { ASSET_MANIFEST: ASSET_MANIFEST };
  })();
  __M['src/assets/AssetManager.js'] = (function () {
    /**
     * Centralized JavaScript Asset Management System.
     * Handles efficient concurrent image loading, decode caching, sprite/sprite-sheet
     * rendering, loading state tracking, and graceful fallback generation for missing assets.
     */
    class AssetManager {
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

    return { AssetManager: AssetManager };
  })();
  __M['src/audio/AudioManager.js'] = (function () {
    /**
     * Web Audio API Manager for Kaleido Bimetallic.
     * Synthesizes atmospheric dark-fantasy background music and crisp interaction/gameplay SFX
     * with zero external audio dependencies and safe browser autoplay unlocking.
     */
    class AudioManager {
      /**
       * @param {import('../core/SettingsStore.js').SettingsStore} [settings]
       */
      constructor(settings = null) {
        this.settings = settings;
        this.ctx = null;
        this.masterGain = null;
        this.musicGain = null;
        this.sfxGain = null;

        this.unlocked = false;
        this.musicRunning = false;
        /** @type {'menu'|'play'} */
        this.musicMode = 'menu';

        this._padNodes = [];
        this._arpeggioTimer = null;
        this._noteIndex = 0;
        this._lastHoverAt = 0;

        this._bindUnlock();
        if (this.settings) {
          this.settings.onChange(() => this._syncVolumes());
        }
      }

      /** @returns {boolean} */
      isMusicEnabled() {
        return this.settings ? Boolean(this.settings.get('musicEnabled')) : true;
      }

      /** @returns {boolean} */
      isSfxEnabled() {
        return this.settings ? Boolean(this.settings.get('sfxEnabled')) : true;
      }

      /** Unlocks AudioContext on first user gesture and starts ambient music if enabled. */
      unlock() {
        if (!this._ensureContext()) return;
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => { });
        }
        this.unlocked = true;
        this._syncVolumes();

        if (this.isMusicEnabled() && !this.musicRunning) {
          this.startMusic();
        }
      }

      setMusicMode(mode) {
        this.musicMode = mode === 'play' ? 'play' : 'menu';
        if (this.musicRunning && this.musicGain && this.ctx) {
          const target = this.isMusicEnabled() ? (this.musicMode === 'play' ? 0.16 : 0.2) : 0;
          this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.45);
        }
      }

      startMusic() {
        if (!this._ensureContext() || this.musicRunning) return;
        this.musicRunning = true;

        const now = this.ctx.currentTime;
        // Deep D Dorian cathedral drone (D2, A2, F3)
        const freqs = [73.42, 110.0, 174.61];
        for (let i = 0; i < freqs.length; i += 1) {
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freqs[i], now);
          osc.detune.setValueAtTime((i - 1) * 4, now);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(340, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(i === 0 ? 0.24 : 0.14, now + 1.4);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.musicGain);
          osc.start(now);

          this._padNodes.push({ osc, gain });
        }

        // Gentle crystalline sanctuary chime arpeggiator
        const menuNotes = [293.66, 349.23, 440.0, 523.25, 440.0, 329.63];
        const playNotes = [293.66, 440.0, 523.25, 587.33, 440.0, 349.23];

        this._arpeggioTimer = window.setInterval(() => {
          if (!this.ctx || !this.musicRunning || !this.isMusicEnabled()) return;
          if (this.ctx.state !== 'running') return;

          const scale = this.musicMode === 'play' ? playNotes : menuNotes;
          const freq = scale[this._noteIndex % scale.length];
          this._noteIndex += 1;

          this._playTone({
            freq,
            endFreq: freq,
            type: 'sine',
            duration: 1.35,
            volume: 0.08,
            targetBus: this.musicGain,
            attack: 0.04,
          });
        }, 1150);
      }

      stopMusic() {
        this.musicRunning = false;
        if (this._arpeggioTimer !== null) {
          window.clearInterval(this._arpeggioTimer);
          this._arpeggioTimer = null;
        }
        if (this.ctx) {
          const now = this.ctx.currentTime;
          for (const node of this._padNodes) {
            try {
              node.gain.gain.setTargetAtTime(0.0001, now, 0.2);
              node.osc.stop(now + 0.6);
            } catch {
              // Ignore already-stopped oscillators
            }
          }
        }
        this._padNodes = [];
      }

      playUiHover() {
        if (!this._canPlaySfx()) return;
        const nowMs = performance.now();
        if (nowMs - this._lastHoverAt < 55) return;
        this._lastHoverAt = nowMs;

        this._playTone({ freq: 740, endFreq: 860, type: 'sine', duration: 0.06, volume: 0.07 });
      }

      playUiClick() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 520, endFreq: 780, type: 'triangle', duration: 0.11, volume: 0.14 });
      }

      playShardRotate() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 340, endFreq: 480, type: 'triangle', duration: 0.1, volume: 0.15 });
        this._playTone({ freq: 680, endFreq: 920, type: 'sine', duration: 0.09, volume: 0.08, delay: 0.025 });
      }

      playShardAligned() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 440, endFreq: 440, type: 'sine', duration: 0.36, volume: 0.16 });
        this._playTone({ freq: 659.25, endFreq: 659.25, type: 'sine', duration: 0.42, volume: 0.14, delay: 0.06 });
        this._playTone({ freq: 880, endFreq: 880, type: 'triangle', duration: 0.48, volume: 0.11, delay: 0.12 });
      }

      playPulse(polarity = 'amber') {
        if (!this._canPlaySfx()) return;
        if (polarity === 'amber') {
          this._playTone({ freq: 240, endFreq: 420, type: 'triangle', duration: 0.22, volume: 0.15 });
        } else {
          this._playTone({ freq: 520, endFreq: 310, type: 'sine', duration: 0.24, volume: 0.15 });
        }
      }

      playCircuitLatch() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 587.33, endFreq: 587.33, type: 'triangle', duration: 0.22, volume: 0.16 });
        this._playTone({ freq: 739.99, endFreq: 739.99, type: 'sine', duration: 0.32, volume: 0.14, delay: 0.06 });
        this._playTone({ freq: 880.0, endFreq: 1174.66, type: 'sine', duration: 0.38, volume: 0.13, delay: 0.11 });
      }

      playCircuitFault() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 185, endFreq: 98, type: 'sawtooth', duration: 0.28, volume: 0.16 });
        this._playTone({ freq: 142, endFreq: 82, type: 'square', duration: 0.24, volume: 0.09, delay: 0.05 });
      }

      playCrystalImpact() {
        if (!this._canPlaySfx()) return;
        this._playTone({ freq: 980, endFreq: 620, type: 'triangle', duration: 0.16, volume: 0.12 });
      }

      playLevelComplete() {
        if (!this._canPlaySfx()) return;
        const notes = [440, 554.37, 659.25, 880, 1108.73];
        notes.forEach((f, idx) => {
          this._playTone({
            freq: f,
            endFreq: f,
            type: 'sine',
            duration: 0.45,
            volume: 0.14,
            delay: idx * 0.075,
          });
        });
      }

      playGameOver() {
        if (!this._canPlaySfx()) return;
        const notes = [293.66, 261.63, 220.0, 174.61];
        notes.forEach((f, idx) => {
          this._playTone({
            freq: f,
            endFreq: f * 0.96,
            type: 'triangle',
            duration: 0.38,
            volume: 0.14,
            delay: idx * 0.11,
          });
        });
      }

      _bindUnlock() {
        const onGesture = () => {
          this.unlock();
          if (this.unlocked) {
            window.removeEventListener('pointerdown', onGesture);
            window.removeEventListener('keydown', onGesture);
          }
        };
        window.addEventListener('pointerdown', onGesture);
        window.addEventListener('keydown', onGesture);
      }

      _ensureContext() {
        if (this.ctx) return true;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;

        try {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.musicGain = this.ctx.createGain();
          this.sfxGain = this.ctx.createGain();

          this.masterGain.gain.value = 0.85;
          this.musicGain.gain.value = this.isMusicEnabled() ? 0.18 : 0;
          this.sfxGain.gain.value = this.isSfxEnabled() ? 0.75 : 0;

          this.musicGain.connect(this.masterGain);
          this.sfxGain.connect(this.masterGain);
          this.masterGain.connect(this.ctx.destination);
          return true;
        } catch {
          return false;
        }
      }

      _canPlaySfx() {
        if (!this.isSfxEnabled()) return false;
        if (!this._ensureContext()) return false;
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => { });
        }
        return this.ctx.state === 'running';
      }

      _syncVolumes() {
        if (!this.ctx || !this.musicGain || !this.sfxGain) return;
        const now = this.ctx.currentTime;
        const musicTarget = this.isMusicEnabled() ? (this.musicMode === 'play' ? 0.16 : 0.2) : 0;
        const sfxTarget = this.isSfxEnabled() ? 0.75 : 0;

        this.musicGain.gain.setTargetAtTime(musicTarget, now, 0.18);
        this.sfxGain.gain.setTargetAtTime(sfxTarget, now, 0.08);

        if (this.isMusicEnabled() && this.unlocked && !this.musicRunning) {
          this.startMusic();
        }
      }

      _playTone({
        freq,
        endFreq = freq,
        type = 'sine',
        duration = 0.15,
        volume = 0.15,
        delay = 0,
        attack = 0.01,
        targetBus = null,
      }) {
        if (!this.ctx) return;
        const bus = targetBus || this.sfxGain;
        if (!bus) return;

        const t0 = this.ctx.currentTime + delay;
        const tEnd = t0 + duration;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        if (endFreq !== freq) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), tEnd);
        }

        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(volume, t0 + attack);
        gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

        osc.connect(gain);
        gain.connect(bus);
        osc.start(t0);
        osc.stop(tEnd + 0.02);
      }
    }

    return { AudioManager: AudioManager };
  })();
  __M['src/core/SettingsStore.js'] = (function () {
    const STORAGE_KEY = 'kaleido_bimetallic_settings_v1';

    const DEFAULT_SETTINGS = Object.freeze({
      ambientFx: true,
      clockworkMotion: true,
      clickRipples: true,
      musicEnabled: true,
      sfxEnabled: true,
    });

    /**
     * Persists user preferences for visual environment and UI effects.
     */
    class SettingsStore {
      constructor() {
        this.values = { ...DEFAULT_SETTINGS, ...this._load() };
        this.listeners = new Set();
      }

      get(key) {
        return this.values[key];
      }

      set(key, value) {
        if (!(key in DEFAULT_SETTINGS)) return;
        this.values[key] = Boolean(value);
        this._save();
        this._emit();
      }

      reset() {
        this.values = { ...DEFAULT_SETTINGS };
        this._save();
        this._emit();
      }

      onChange(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
      }

      _emit() {
        for (const listener of this.listeners) {
          listener({ ...this.values });
        }
      }

      _load() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (!raw) return {};
          const parsed = JSON.parse(raw);
          return parsed && typeof parsed === 'object' ? parsed : {};
        } catch {
          return {};
        }
      }

      _save() {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.values));
        } catch {
          // Ignore storage failures in private or restricted browser modes.
        }
      }
    }

    return { SettingsStore: SettingsStore };
  })();
  __M['src/core/Input.js'] = (function () {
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
    class Input {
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

    return { Input: Input };
  })();
  __M['src/core/GameStateManager.js'] = (function () {
    const VALID_TRANSITIONS = Object.freeze({
      menu: new Set(['playing']),
      playing: new Set(['paused', 'levelComplete', 'victory', 'gameOver', 'menu']),
      paused: new Set(['playing', 'menu']),
      levelComplete: new Set(['playing', 'menu']),
      victory: new Set(['playing', 'menu']),
      gameOver: new Set(['playing', 'menu']),
    });

    /**
     * Modular finite state machine governing all Kaleido Bimetallic game states:
     * 'menu' | 'playing' | 'paused' | 'levelComplete' | 'victory' | 'gameOver'.
     */
    class GameStateManager {
      constructor(initialState = 'menu') {
        this.state = initialState;
        this.previousState = null;
        this.payload = null;
        this.listeners = new Set();
      }

      is(state) {
        return this.state === state;
      }

      canTransition(nextState) {
        const allowed = VALID_TRANSITIONS[this.state];
        return Boolean(allowed && allowed.has(nextState));
      }

      /**
       * Transitions to nextState if valid and notifies subscribers.
       * @param {string} nextState
       * @param {unknown} [payload=null]
       * @returns {boolean} True if transition occurred
       */
      transitionTo(nextState, payload = null) {
        if (this.state === nextState) return false;
        if (!this.canTransition(nextState)) {
          return false;
        }

        this.previousState = this.state;
        this.state = nextState;
        this.payload = payload;

        for (const listener of this.listeners) {
          listener(this.state, this.previousState, this.payload);
        }
        return true;
      }

      onChange(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
      }
    }

    return { GameStateManager: GameStateManager };
  })();
  __M['src/core/SceneManager.js'] = (function () {
    /**
     * Manages named 2D game scenes and their enter/update/render/exit lifecycle.
     */
    class SceneManager {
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

    return { SceneManager: SceneManager };
  })();
  __M['src/core/Engine.js'] = (function () {
    /**
     * Core 2D game loop and HiDPI canvas manager.
     */
    class Engine {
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

    return { Engine: Engine };
  })();
  __M['src/effects/EffectsSystem.js'] = (function () {
    /**
     * Unified Visual Effects & Transition System.
     * Renders shard rotation arcs, circuit activation/fault FX, crystal particles,
     * camera micro-shake, success/failure screen flashes, and smooth scene fades
     * using Dark Plum, Royal Amethyst, Amber, and Rose Gold.
     */
    class EffectsSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.particles = [];
        this.arcs = [];
        this.arcsElectric = [];
        this.rings = [];
        this.callouts = [];

        this.shakeTime = 0;
        this.shakeDuration = 0;
        this.shakeAmp = 0;

        this.successFlash = 0;
        this.failFlash = 0;

        this.transitionAlpha = 0;
        this.transitionTimer = 0;
        this.transitionDuration = 0.55;
      }

      /** Clears transient particles, arcs, flashes, and camera shake between runs. */
      reset() {
        this.particles = [];
        this.arcs = [];
        this.arcsElectric = [];
        this.rings = [];
        this.callouts = [];
        this.shakeTime = 0;
        this.shakeDuration = 0;
        this.shakeAmp = 0;
        this.successFlash = 0;
        this.failFlash = 0;
      }

      /** Triggers a smooth Dark Plum / Rose Gold fade-in transition on scene or level entry. */
      triggerTransition(duration = 0.55) {
        this.transitionDuration = Math.max(0.15, duration);
        this.transitionTimer = this.transitionDuration;
        this.transitionAlpha = 1;
      }

      /** Spawns a crisp orbital arc & crystal glints when a shard rotates. */
      spawnShardRotateFx(x, y, angle = 0) {
        this.arcs.push({
          x,
          y,
          angle,
          radius: 38,
          life: 0.28,
          maxLife: 0.28,
        });

        for (let i = 0; i < 4; i += 1) {
          const a = angle + (i - 1.5) * 0.45;
          const spd = 34 + Math.random() * 38;
          this.particles.push({
            x: x + Math.cos(a) * 24,
            y: y + Math.sin(a) * 24,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            size: 2.6,
            life: 0.28,
            maxLife: 0.28,
            tone: 'roseGold',
            diamond: true,
          });
        }
      }

      /** Spawns celebratory Amber/Rose Gold particles & ring on shard alignment or level clear. */
      spawnSuccessBurst(x, y, label = '') {
        this.rings.push({
          x,
          y,
          startR: 16,
          endR: 92,
          life: 0.48,
          maxLife: 0.48,
          tone: 'amber',
          diamond: false,
        });
        this.spawnCrystalParticles(x, y, 'amber', 10);
        if (label) {
          this._spawnCallout(x, y - 34, label, 'amber');
        }
        this.successFlash = Math.max(this.successFlash, 0.22);
      }

      /** Spawns circuit latch activation shockwaves and golden sparks. */
      spawnCircuitSuccessFx(x, y) {
        this.rings.push({
          x,
          y,
          startR: 10,
          endR: 72,
          life: 0.45,
          maxLife: 0.45,
          tone: 'amber',
          diamond: true,
        });
        this.spawnCrystalParticles(x, y, 'roseGold', 12);
        this._spawnCallout(x, y - 28, 'CIRCUIT LATCHED', 'amber');
        this.successFlash = Math.max(this.successFlash, 0.18);
      }

      /** Spawns jagged electrical fault arcs, screen shake, and warning flash on failure. */
      spawnCircuitFaultFx(x, y, reason = 'FAULT') {
        this.triggerShake(5.5, 0.28);
        this.failFlash = Math.max(this.failFlash, 0.42);

        for (let i = 0; i < 3; i += 1) {
          const angle = (i * Math.PI * 2) / 3 + Math.random() * 0.6;
          this.arcsElectric.push({
            x,
            y,
            angle,
            length: 34 + Math.random() * 20,
            life: 0.34,
            maxLife: 0.34,
          });
        }

        this.spawnCrystalParticles(x, y, 'fault', 10);
        this._spawnCallout(x, y - 28, reason, 'fault');
      }

      /** Spawns faceted crystal shard particles at (x, y), capped for steady frame times. */
      spawnCrystalParticles(x, y, tone = 'amethyst', count = 8) {
        const maxParticles = 120;
        for (let i = 0; i < count; i += 1) {
          if (this.particles.length >= maxParticles) {
            this.particles.shift();
          }
          const a = Math.random() * Math.PI * 2;
          const spd = 38 + Math.random() * 88;
          this.particles.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 14,
            size: 2.2 + Math.random() * 2.2,
            life: 0.36 + Math.random() * 0.28,
            maxLife: 0.64,
            tone,
            diamond: true,
          });
        }
      }

      triggerShake(amplitude = 4, duration = 0.22) {
        this.shakeAmp = Math.max(this.shakeAmp, amplitude);
        this.shakeDuration = Math.max(this.shakeDuration, duration);
        this.shakeTime = this.shakeDuration;
      }

      triggerSuccessScreenFlash(strength = 0.32) {
        this.successFlash = Math.max(this.successFlash, strength);
      }

      update(dt) {
        if (this.transitionTimer > 0) {
          this.transitionTimer = Math.max(0, this.transitionTimer - dt);
          this.transitionAlpha = this.transitionTimer / this.transitionDuration;
        } else {
          this.transitionAlpha = 0;
        }

        if (this.shakeTime > 0) {
          this.shakeTime = Math.max(0, this.shakeTime - dt);
          if (this.shakeTime === 0) this.shakeAmp = 0;
        }

        this.successFlash = Math.max(0, this.successFlash - dt * 1.4);
        this.failFlash = Math.max(0, this.failFlash - dt * 1.8);

        for (let i = this.particles.length - 1; i >= 0; i -= 1) {
          const p = this.particles[i];
          p.vx *= Math.exp(-3.2 * dt);
          p.vy *= Math.exp(-3.2 * dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          if (p.life <= 0) this.particles.splice(i, 1);
        }

        for (let i = this.arcs.length - 1; i >= 0; i -= 1) {
          this.arcs[i].life -= dt;
          if (this.arcs[i].life <= 0) this.arcs.splice(i, 1);
        }

        for (let i = this.arcsElectric.length - 1; i >= 0; i -= 1) {
          this.arcsElectric[i].life -= dt;
          if (this.arcsElectric[i].life <= 0) this.arcsElectric.splice(i, 1);
        }

        for (let i = this.rings.length - 1; i >= 0; i -= 1) {
          this.rings[i].life -= dt;
          if (this.rings[i].life <= 0) this.rings.splice(i, 1);
        }

        for (let i = this.callouts.length - 1; i >= 0; i -= 1) {
          const c = this.callouts[i];
          c.y -= 26 * dt;
          c.life -= dt;
          if (c.life <= 0) this.callouts.splice(i, 1);
        }
      }

      /** Returns current micro-shake translation offset for the scene. */
      getShakeOffset() {
        if (this.shakeTime <= 0 || this.shakeDuration <= 0) {
          return { x: 0, y: 0 };
        }
        const falloff = this.shakeTime / this.shakeDuration;
        const amp = this.shakeAmp * falloff;
        return {
          x: (Math.random() - 0.5) * 2 * amp,
          y: (Math.random() - 0.5) * 2 * amp,
        };
      }

      /** @param {CanvasRenderingContext2D} ctx */
      renderWorld(ctx) {
        const { palette } = this.config;

        // 1. Shard rotation orbital arcs
        for (const a of this.arcs) {
          const t = a.life / a.maxLife;
          ctx.save();
          ctx.translate(a.x, a.y);
          ctx.rotate(a.angle);
          ctx.globalAlpha = t * 0.85;
          ctx.strokeStyle = palette.roseGoldLight;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, a.radius + (1 - t) * 8, -0.75, 0.75);
          ctx.stroke();
          ctx.restore();
        }

        // 2. Expanding circuit/alignment shockwaves
        for (const ring of this.rings) {
          const progress = 1 - ring.life / ring.maxLife;
          const r = ring.startR + (ring.endR - ring.startR) * progress;
          const alpha = (1 - progress) * 0.82;

          ctx.save();
          ctx.translate(ring.x, ring.y);
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = ring.tone === 'amber' ? palette.amberBright : palette.roseGoldLight;
          ctx.lineWidth = 2.5 * (1 - progress * 0.5);
          if (ring.diamond) {
            ctx.rotate(Math.PI / 4 + progress * 0.35);
            ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 3. Jagged circuit fault sparks
        for (const e of this.arcsElectric) {
          const alpha = Math.max(0, e.life / e.maxLife);
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.rotate(e.angle);
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = palette.amberBright;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(e.length * 0.35, -6);
          ctx.lineTo(e.length * 0.68, 7);
          ctx.lineTo(e.length, -2);
          ctx.stroke();
          ctx.restore();
        }

        // 4. Faceted crystal particles
        for (const p of this.particles) {
          const alpha = Math.max(0, p.life / p.maxLife);
          const s = p.size * (0.5 + 0.5 * alpha);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = p.tone === 'amber'
            ? palette.amberBright
            : p.tone === 'roseGold'
              ? palette.roseGoldLight
              : p.tone === 'fault'
                ? palette.amber
                : palette.amethystBright;

          if (p.diamond) {
            ctx.beginPath();
            ctx.moveTo(0, -s * 1.4);
            ctx.lineTo(s, 0);
            ctx.lineTo(0, s * 1.4);
            ctx.lineTo(-s, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // 5. Action callout text
        for (const c of this.callouts) {
          const alpha = Math.min(1, c.life / (c.maxLife * 0.4));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 11px system-ui, -apple-system, sans-serif';
          ctx.shadowColor = 'rgba(8, 3, 12, 0.95)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = c.tone === 'fault' ? palette.amber : palette.amberBright;
          ctx.fillText(c.text, c.x, c.y);
          ctx.restore();
        }
      }

      /** Renders screen-space success/failure edge flashes and smooth scene fade transitions. */
      renderOverlay(ctx) {
        const { width, height } = this.config;

        if (this.successFlash > 0.01) {
          this._paintEdgeFlash(ctx, width, height, `rgba(251, 191, 36, ${this.successFlash * 0.45})`);
        }

        if (this.failFlash > 0.01) {
          this._paintEdgeFlash(ctx, width, height, `rgba(180, 83, 9, ${this.failFlash * 0.55})`);
        }

        if (this.transitionAlpha > 0.01) {
          const eased = this.transitionAlpha ** 1.45;
          ctx.save();
          ctx.fillStyle = `rgba(11, 5, 16, ${eased * 0.94})`;
          ctx.fillRect(0, 0, width, height);
          ctx.restore();
        }
      }

      _spawnCallout(x, y, text, tone) {
        this.callouts.push({
          x,
          y,
          text,
          tone,
          life: 0.9,
          maxLife: 0.9,
        });
      }

      _paintEdgeFlash(ctx, width, height, edgeColor) {
        ctx.save();
        const grad = ctx.createRadialGradient(
          width / 2,
          height / 2,
          height * 0.36,
          width / 2,
          height / 2,
          width * 0.68
        );
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, edgeColor);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }
    }

    return { EffectsSystem: EffectsSystem };
  })();
  __M['src/environment/ClockworkRenderer.js'] = (function () {
    /**
     * Renders mechanical bimetallic background elements: interlocking Amber and Rose Gold
     * clockwork gears, spoked astrolabe wheels, and swaying counterweight pendulums.
     */
    class ClockworkRenderer {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;

        const { width } = config;
        // Left and right meshed gear assemblies + central upper escapement wheel
        this.gears = [
          // Central grand clockwork wheel behind rose window
          { x: width / 2, y: 268, radius: 268, teeth: 36, speed: 0.045, spokes: 8, tone: 'roseGold', alpha: 0.34 },

          // Left gear cluster (meshed ratios)
          { x: 112, y: 175, radius: 96, teeth: 20, speed: 0.14, spokes: 6, tone: 'amber', alpha: 0.45 },
          { x: 245, y: 132, radius: 58, teeth: 12, speed: -0.14 * (20 / 12), spokes: 5, tone: 'roseGold', alpha: 0.48 },
          { x: 86, y: 342, radius: 72, teeth: 16, speed: -0.14 * (20 / 16), spokes: 6, tone: 'roseGold', alpha: 0.36 },

          // Right gear cluster (meshed ratios)
          { x: width - 112, y: 175, radius: 96, teeth: 20, speed: -0.14, spokes: 6, tone: 'amber', alpha: 0.45 },
          { x: width - 245, y: 132, radius: 58, teeth: 12, speed: 0.14 * (20 / 12), spokes: 5, tone: 'roseGold', alpha: 0.48 },
          { x: width - 86, y: 342, radius: 72, teeth: 16, speed: 0.14 * (20 / 16), spokes: 6, tone: 'roseGold', alpha: 0.36 },
        ];
      }

      /** @param {number} dt */
      update(dt) {
        this.time += dt;
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        this._drawPendulumChain(ctx, 278, 34, 240, 0.025, 0);
        this._drawPendulumChain(ctx, this.config.width - 278, 34, 240, 0.025, Math.PI * 0.7);

        for (const gear of this.gears) {
          this._drawGear(ctx, gear);
        }
      }

      _drawPendulumChain(ctx, anchorX, anchorY, length, maxSwing, phase) {
        const angle = Math.sin(this.time * 1.15 + phase) * maxSwing;

        ctx.save();
        ctx.translate(anchorX, anchorY);
        ctx.rotate(angle);

        // Chain links
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.24)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, length);
        ctx.stroke();
        ctx.setLineDash([]);

        // Amber-bronze counterweight bob
        ctx.fillStyle = 'rgba(146, 64, 14, 0.55)';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, length);
        ctx.lineTo(10, length + 16);
        ctx.lineTo(0, length + 32);
        ctx.lineTo(-10, length + 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }

      _drawGear(ctx, gear) {
        const angle = this.time * gear.speed;
        const isAmber = gear.tone === 'amber';
        const fillPrimary = isAmber ? '#5c2a0b' : '#4f2833';
        const strokeEdge = isAmber ? '#f59e0b' : '#de9c9a';

        ctx.save();
        ctx.globalAlpha = gear.alpha;
        ctx.translate(gear.x, gear.y);
        ctx.rotate(angle);

        const outerR = gear.radius;
        const rootR = outerR - Math.max(7, outerR * 0.09);
        const rimInnerR = rootR * 0.76;
        const hubR = rootR * 0.24;

        // Gear outer silhouette with trapezoidal teeth
        ctx.beginPath();
        const step = (Math.PI * 2) / gear.teeth;
        for (let i = 0; i < gear.teeth; i += 1) {
          const a0 = i * step;
          const a1 = a0 + step * 0.2;
          const a2 = a0 + step * 0.32;
          const a3 = a0 + step * 0.62;
          const a4 = a0 + step * 0.74;

          if (i === 0) {
            ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
          } else {
            ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
          }
          ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
          ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
          ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
          ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
        }
        ctx.closePath();

        // Carve out inner wheel ring using evenodd fill
        ctx.moveTo(rimInnerR, 0);
        ctx.arc(0, 0, rimInnerR, 0, Math.PI * 2, true);

        ctx.fillStyle = fillPrimary;
        ctx.fill('evenodd');

        ctx.strokeStyle = strokeEdge;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Radial spokes
        ctx.fillStyle = fillPrimary;
        ctx.strokeStyle = strokeEdge;
        ctx.lineWidth = 1.2;
        const spokeWidth = Math.max(6, outerR * 0.08);
        for (let s = 0; s < gear.spokes; s += 1) {
          ctx.save();
          ctx.rotate((s / gear.spokes) * Math.PI * 2);
          ctx.fillRect(hubR - 2, -spokeWidth / 2, rimInnerR - hubR + 4, spokeWidth);
          ctx.strokeRect(hubR - 2, -spokeWidth / 2, rimInnerR - hubR + 4, spokeWidth);
          ctx.restore();
        }

        // Central riveted hub
        ctx.beginPath();
        ctx.arc(0, 0, hubR, 0, Math.PI * 2);
        ctx.fillStyle = '#240f2c';
        ctx.fill();
        ctx.strokeStyle = strokeEdge;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, hubR * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = strokeEdge;
        ctx.fill();

        ctx.restore();
      }
    }

    return { ClockworkRenderer: ClockworkRenderer };
  })();
  __M['src/environment/GothicDetailsRenderer.js'] = (function () {
    /**
     * Renders layered gothic architecture, decorative geometric patterns,
     * and perspective inlaid floor details in Dark Plum, Royal Amethyst, Amber, and Rose Gold.
     */
    class GothicDetailsRenderer {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
      }

      /**
       * Far-depth gothic vaulting and recessed colonnade behind mechanical gears and windows.
       * @param {CanvasRenderingContext2D} ctx
       */
      renderBackdropArchitecture(ctx) {
        const { width, height, palette } = this.config;
        const horizonY = Math.round(height * 0.68);

        // Deep Dark Plum cathedral vault gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, palette.plumVoid);
        skyGrad.addColorStop(0.55, palette.plumDeep);
        skyGrad.addColorStop(1, palette.plumMid);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, horizonY);

        // Subtle Royal Amethyst & Amber cathedral ceiling wash
        this._paintGlow(ctx, width * 0.5, height * 0.34, 520, 'rgba(126, 61, 179, 0.18)');
        this._paintGlow(ctx, width * 0.16, horizonY, 300, 'rgba(245, 158, 11, 0.08)');
        this._paintGlow(ctx, width * 0.84, horizonY, 300, 'rgba(222, 156, 154, 0.08)');

        // Distant gothic ribbed vault ribs converging toward top center
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 26, 75, 0.55)';
        ctx.lineWidth = 3;
        const ribTargets = [0, 0.18, 0.36, 0.64, 0.82, 1.0];
        for (const nx of ribTargets) {
          ctx.beginPath();
          ctx.moveTo(width * nx, 0);
          ctx.quadraticCurveTo(width * 0.5, height * 0.16, width * nx, horizonY);
          ctx.stroke();
        }
        ctx.restore();

        // Recessed far colonnade arches
        this._drawFarArches(ctx, width, horizonY);
      }

      /**
       * Foreground gothic columns, geometric frieze patterns, and inlaid obsidian floor.
       * @param {CanvasRenderingContext2D} ctx
       */
      renderForegroundArchitecture(ctx) {
        const { width, height } = this.config;
        const horizonY = Math.round(height * 0.68);

        // Inlaid dark-plum floor with sacred geometric medallion
        this._drawInlaidFloor(ctx, width, height, horizonY);

        // Midground flanking gothic pillars framing the central rose window
        this._drawGothicPillar(ctx, 336, horizonY + 12, 38, 'mid');
        this._drawGothicPillar(ctx, width - 336, horizonY + 12, 38, 'mid');

        // Outer foreground cathedral columns
        this._drawGothicPillar(ctx, 44, height, 62, 'fore');
        this._drawGothicPillar(ctx, width - 44, height, 62, 'fore');

        // Upper gothic architrave & decorative geometric lattice frieze
        this._drawUpperGeometricFrieze(ctx, width);
      }

      _drawFarArches(ctx, width, horizonY) {
        const archWidth = 160;
        const count = Math.ceil(width / archWidth) + 1;

        ctx.save();
        ctx.fillStyle = 'rgba(13, 5, 20, 0.72)';
        ctx.strokeStyle = 'rgba(77, 34, 110, 0.35)';
        ctx.lineWidth = 1.5;

        for (let i = 0; i < count; i += 1) {
          const x = i * archWidth;
          const topY = 125;
          ctx.beginPath();
          ctx.moveTo(x, horizonY);
          ctx.lineTo(x, topY + 70);
          ctx.quadraticCurveTo(x + archWidth * 0.25, topY, x + archWidth * 0.5, topY - 18);
          ctx.quadraticCurveTo(x + archWidth * 0.75, topY, x + archWidth, topY + 70);
          ctx.lineTo(x + archWidth, horizonY);
          ctx.stroke();
        }
        ctx.restore();
      }

      _drawGothicPillar(ctx, cx, baseY, pillarWidth, depth) {
        const hw = pillarWidth / 2;
        const topY = depth === 'fore' ? 0 : 34;
        const isLeft = cx < this.config.width / 2;

        ctx.save();

        // Cast shadow onto floor
        const shadowGrad = ctx.createLinearGradient(cx, baseY - 12, cx, baseY + 34);
        shadowGrad.addColorStop(0, 'rgba(6, 2, 10, 0.78)');
        shadowGrad.addColorStop(1, 'rgba(6, 2, 10, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(cx, baseY + 4, hw * 1.9, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        // Column body shading (darker plum away from center, Rose Gold / Amber rim toward center)
        const bodyGrad = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
        if (isLeft) {
          bodyGrad.addColorStop(0, '#0a0310');
          bodyGrad.addColorStop(0.55, '#1d0b29');
          bodyGrad.addColorStop(0.88, '#3a1a4a');
          bodyGrad.addColorStop(1, '#7c4352');
        } else {
          bodyGrad.addColorStop(0, '#7c4352');
          bodyGrad.addColorStop(0.12, '#3a1a4a');
          bodyGrad.addColorStop(0.45, '#1d0b29');
          bodyGrad.addColorStop(1, '#0a0310');
        }

        ctx.fillStyle = bodyGrad;
        ctx.fillRect(cx - hw, topY, pillarWidth, baseY - topY);

        // Fluted vertical grooves
        ctx.strokeStyle = 'rgba(8, 3, 13, 0.65)';
        ctx.lineWidth = 2;
        for (const offset of [-0.45, 0, 0.45]) {
          ctx.beginPath();
          ctx.moveTo(cx + hw * offset, topY + 42);
          ctx.lineTo(cx + hw * offset, baseY - 24);
          ctx.stroke();
        }

        // Geometric diamond inlay band at mid-height
        const bandY = depth === 'fore' ? 280 : 240;
        this._drawPillarInlayBand(ctx, cx, bandY, pillarWidth);

        // Carved capital & stepped plinth
        ctx.fillStyle = '#250e33';
        ctx.fillRect(cx - hw - 6, topY + 26, pillarWidth + 12, 16);
        ctx.fillRect(cx - hw - 8, baseY - 22, pillarWidth + 16, 22);

        ctx.strokeStyle = depth === 'fore'
          ? 'rgba(222, 156, 154, 0.36)'
          : 'rgba(245, 158, 11, 0.25)';
        ctx.lineWidth = 1.25;
        ctx.strokeRect(cx - hw - 6, topY + 26, pillarWidth + 12, 16);
        ctx.strokeRect(cx - hw - 8, baseY - 22, pillarWidth + 16, 22);

        ctx.restore();
      }

      _drawPillarInlayBand(ctx, cx, y, pillarWidth) {
        const hw = pillarWidth / 2;
        ctx.save();
        ctx.fillStyle = '#12061b';
        ctx.fillRect(cx - hw - 2, y - 14, pillarWidth + 4, 28);

        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx - hw, y);
        ctx.lineTo(cx, y - 10);
        ctx.lineTo(cx + hw, y);
        ctx.lineTo(cx, y + 10);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(165, 98, 219, 0.55)';
        ctx.beginPath();
        ctx.arc(cx, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      _drawUpperGeometricFrieze(ctx, width) {
        ctx.save();

        // Top plum cornice bar
        const barGrad = ctx.createLinearGradient(0, 0, 0, 38);
        barGrad.addColorStop(0, '#07020b');
        barGrad.addColorStop(1, '#1a0a25');
        ctx.fillStyle = barGrad;
        ctx.fillRect(0, 0, width, 34);

        // Repeating geometric chevron & diamond pattern
        const cell = 32;
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < width; x += cell) {
          ctx.moveTo(x, 17);
          ctx.lineTo(x + cell / 2, 7);
          ctx.lineTo(x + cell, 17);
          ctx.lineTo(x + cell / 2, 27);
          ctx.closePath();
        }
        ctx.stroke();

        // Amber dot accents inside each diamond
        ctx.fillStyle = 'rgba(245, 158, 11, 0.34)';
        for (let x = cell / 2; x < width; x += cell) {
          ctx.beginPath();
          ctx.arc(x, 17, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bottom Rose Gold trim rule
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.32)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 34);
        ctx.lineTo(width, 34);
        ctx.stroke();

        ctx.restore();
      }

      _drawInlaidFloor(ctx, width, height, horizonY) {
        const cx = width / 2;
        const floorH = height - horizonY;

        const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
        floorGrad.addColorStop(0, '#160920');
        floorGrad.addColorStop(0.4, '#100618');
        floorGrad.addColorStop(1, '#07030b');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, horizonY, width, floorH);

        // Perspective flagstone grid
        ctx.save();
        ctx.strokeStyle = 'rgba(165, 98, 219, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();

        const rays = 14;
        for (let i = -rays; i <= rays; i += 1) {
          ctx.moveTo(cx + i * 54, horizonY);
          ctx.lineTo(cx + i * 175, height);
        }

        const rows = 5;
        for (let r = 1; r <= rows; r += 1) {
          const t = (r / rows) ** 1.65;
          const y = horizonY + floorH * t;
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();

        // Perspective geometric octagram / mandala inlaid into the obsidian floor
        const floorCenterY = horizonY + floorH * 0.56;
        ctx.translate(cx, floorCenterY);
        ctx.scale(1, 0.3);

        for (const [r, color, lw] of [
          [270, 'rgba(222, 156, 154, 0.24)', 2.2],
          [246, 'rgba(245, 158, 11, 0.2)', 1.5],
          [172, 'rgba(165, 98, 219, 0.28)', 2],
        ]) {
          ctx.strokeStyle = color;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Interlocking geometric squares (octagram star)
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.2)';
        ctx.lineWidth = 1.8;
        for (const rot of [0, Math.PI / 4]) {
          ctx.save();
          ctx.rotate(rot);
          ctx.strokeRect(-168, -168, 336, 336);
          ctx.restore();
        }

        ctx.restore();

        // Horizon molding line
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        ctx.lineTo(width, horizonY);
        ctx.stroke();
      }

      _paintGlow(ctx, cx, cy, radius, color) {
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }
    }

    return { GothicDetailsRenderer: GothicDetailsRenderer };
  })();
  __M['src/environment/LightingRenderer.js'] = (function () {
    /**
     * Renders atmospheric lighting, stained-glass light shafts, pillar braziers,
     * drifting warm motes, and depth shadows using Dark Plum, Royal Amethyst, Amber, and Rose Gold.
     */
    class LightingRenderer {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;
        this.motes = this._createMotes(44);
      }

      /** @param {number} dt */
      update(dt) {
        this.time += dt;
        const { width, height } = this.config;

        for (const mote of this.motes) {
          mote.y -= mote.speedY * dt;
          mote.x += Math.sin(this.time * mote.swayFreq + mote.phase) * mote.swayAmp * dt;

          if (mote.y < -12) {
            mote.y = height + 12;
            mote.x = ((mote.x % width) + width) % width;
          }
        }
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        this._drawStainedGlassBeams(ctx);
        this._drawPillarSconces(ctx);
        this._drawDustMotes(ctx);
        this._drawDepthVignette(ctx);
      }

      _drawStainedGlassBeams(ctx) {
        const { width, height } = this.config;
        const cx = width / 2;
        const shimmer = 0.88 + 0.12 * Math.sin(this.time * 1.1);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        // Central Amber & Royal Amethyst volumetric shafts from the rose window
        this._drawLightBeam(
          ctx,
          cx - 80,
          250,
          cx - 260,
          height,
          140,
          360,
          `rgba(165, 98, 219, ${0.075 * shimmer})`
        );
        this._drawLightBeam(
          ctx,
          cx,
          255,
          cx,
          height,
          160,
          340,
          `rgba(245, 158, 11, ${0.075 * shimmer})`
        );
        this._drawLightBeam(
          ctx,
          cx + 80,
          250,
          cx + 260,
          height,
          140,
          360,
          `rgba(222, 156, 154, ${0.065 * shimmer})`
        );

        // Side lancet beams
        this._drawLightBeam(
          ctx,
          185,
          320,
          290,
          height,
          68,
          210,
          `rgba(165, 98, 219, ${0.055 * shimmer})`
        );
        this._drawLightBeam(
          ctx,
          width - 185,
          320,
          width - 290,
          height,
          68,
          210,
          `rgba(245, 158, 11, ${0.05 * shimmer})`
        );

        // Warm stained-glass reflection pool on the inlaid arena floor
        const floorGlow = ctx.createRadialGradient(cx, height * 0.82, 20, cx, height * 0.82, 340);
        floorGlow.addColorStop(0, `rgba(245, 158, 11, ${0.09 * shimmer})`);
        floorGlow.addColorStop(0.5, `rgba(126, 61, 179, ${0.08 * shimmer})`);
        floorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = floorGlow;
        ctx.beginPath();
        ctx.ellipse(cx, height * 0.82, 340, 96, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      _drawLightBeam(ctx, xTop, yTop, xBot, yBot, topHalfW, botHalfW, color) {
        const grad = ctx.createLinearGradient(xTop, yTop, xBot, yBot);
        grad.addColorStop(0, color);
        grad.addColorStop(0.65, color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(xTop - topHalfW * 0.5, yTop);
        ctx.lineTo(xTop + topHalfW * 0.5, yTop);
        ctx.lineTo(xBot + botHalfW * 0.5, yBot);
        ctx.lineTo(xBot - botHalfW * 0.5, yBot);
        ctx.closePath();
        ctx.fill();
      }

      _drawPillarSconces(ctx) {
        const { width } = this.config;
        const sconces = [
          { x: 336, y: 378, phase: 0 },
          { x: width - 336, y: 378, phase: 2.1 },
        ];

        for (const s of sconces) {
          const flicker = 0.86 + 0.14 * Math.sin(this.time * 6.5 + s.phase)
            + 0.06 * Math.cos(this.time * 11 + s.phase);

          // Amber sconce bracket
          ctx.save();
          ctx.fillStyle = '#2d132f';
          ctx.strokeStyle = 'rgba(222, 156, 154, 0.5)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(s.x - 10, s.y);
          ctx.lineTo(s.x + 10, s.y);
          ctx.lineTo(s.x + 6, s.y + 14);
          ctx.lineTo(s.x - 6, s.y + 14);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Warm Amber flame & ambient radial glow
          ctx.globalCompositeOperation = 'screen';
          const glow = ctx.createRadialGradient(s.x, s.y - 6, 2, s.x, s.y - 6, 78 * flicker);
          glow.addColorStop(0, 'rgba(251, 191, 36, 0.65)');
          glow.addColorStop(0.28, 'rgba(245, 158, 11, 0.28)');
          glow.addColorStop(0.65, 'rgba(222, 156, 154, 0.08)');
          glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(s.x, s.y - 6, 78 * flicker, 0, Math.PI * 2);
          ctx.fill();

          // Flame core teardrop
          ctx.fillStyle = 'rgba(253, 230, 138, 0.92)';
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - 16 * flicker);
          ctx.quadraticCurveTo(s.x + 6, s.y - 4, s.x, s.y);
          ctx.quadraticCurveTo(s.x - 6, s.y - 4, s.x, s.y - 16 * flicker);
          ctx.fill();
          ctx.restore();
        }
      }

      _createMotes(count) {
        const { width, height } = this.config;
        const motes = [];
        for (let i = 0; i < count; i += 1) {
          const palettePick = i % 3;
          motes.push({
            x: ((i * 103) % width) + (i % 7) * 4,
            y: (i * 49) % height,
            radius: 1.1 + (i % 3) * 0.6,
            speedY: 9 + (i % 5) * 4,
            swayAmp: 7 + (i % 4) * 3,
            swayFreq: 0.65 + (i % 5) * 0.18,
            phase: i * 0.9,
            alpha: 0.2 + (i % 4) * 0.1,
            tone: palettePick === 0 ? 'amber' : palettePick === 1 ? 'roseGold' : 'amethyst',
          });
        }
        return motes;
      }

      _drawDustMotes(ctx) {
        for (const mote of this.motes) {
          const flicker = 0.72 + 0.28 * Math.sin(this.time * 2.2 + mote.phase);
          const alpha = mote.alpha * flicker;

          if (mote.tone === 'amber') {
            ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
          } else if (mote.tone === 'roseGold') {
            ctx.fillStyle = `rgba(222, 156, 154, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(165, 98, 219, ${alpha})`;
          }

          ctx.beginPath();
          ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      _drawDepthVignette(ctx) {
        const { width, height } = this.config;
        const vignette = ctx.createRadialGradient(
          width / 2,
          height / 2,
          height * 0.3,
          width / 2,
          height / 2,
          width * 0.72
        );
        vignette.addColorStop(0, 'rgba(8, 3, 12, 0)');
        vignette.addColorStop(0.75, 'rgba(8, 3, 12, 0.35)');
        vignette.addColorStop(1, 'rgba(5, 2, 8, 0.76)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
      }
    }

    return { LightingRenderer: LightingRenderer };
  })();
  __M['src/environment/StainedGlassRenderer.js'] = (function () {
    /**
     * Renders cathedral stained-glass rose window structures and flanking lancet windows
     * using Royal Amethyst, Dark Plum, Amber, and Rose Gold hues.
     */
    class StainedGlassRenderer {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this._dualWashCache = null;
        this._dualRingCache = null;
        this._fractureVeinsCache = null;
        this._fractureRingCache = null;
        this._labyrinthCache = null;
        this._masterBackdropCache = null;
        this._masterMandalaCache = null;
      }

      /**
       * Draws all static stained-glass structures onto the baked environment layer.
       * @param {CanvasRenderingContext2D} ctx
       */
      renderStatic(ctx) {
        const { width } = this.config;

        // Flanking gothic lancet windows with upper mini rose medallions
        this._drawLancetWindow(ctx, 185, 295, 92, 275);
        this._drawLancetWindow(ctx, width - 185, 295, 92, 275);

        // Monumental central rose window
        this._drawRoseWindow(ctx, width / 2, 268, 212);
      }

      /**
       * Subtle animated jewel-light pulse over the rose windows.
       * @param {CanvasRenderingContext2D} ctx
       * @param {number} time
       */
      renderLuminance(ctx, time) {
        const { width } = this.config;
        const pulse = 0.85 + 0.15 * Math.sin(time * 0.9);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        this._paintSoftBloom(
          ctx,
          width / 2,
          268,
          250,
          `rgba(245, 158, 11, ${0.09 * pulse})`,
          `rgba(126, 61, 179, ${0.11 * pulse})`
        );
        this._paintSoftBloom(
          ctx,
          185,
          250,
          120,
          `rgba(165, 98, 219, ${0.08 * pulse})`,
          `rgba(245, 158, 11, ${0.05 * pulse})`
        );
        this._paintSoftBloom(
          ctx,
          width - 185,
          250,
          120,
          `rgba(165, 98, 219, ${0.08 * pulse})`,
          `rgba(245, 158, 11, ${0.05 * pulse})`
        );

        ctx.restore();
      }

      /**
       * Additional layered stained-glass tracery and split-lane jewel tones
       * for Level 2+ (Dual Target Vault and advanced chambers), cached to offscreen canvases.
       * @param {CanvasRenderingContext2D} ctx
       * @param {number} time
       */
      renderDualVaultOverlay(ctx, time) {
        if (!this._dualWashCache || !this._dualRingCache) {
          this._buildDualVaultCaches();
        }

        const { width } = this.config;
        const cx = width / 2;
        const cy = 268;

        ctx.drawImage(this._dualWashCache, 0, 0);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.045);
        const half = this._dualRingCache.width / 2;
        ctx.drawImage(this._dualRingCache, -half, -half);
        ctx.restore();
      }

      /**
       * Unique Fractured Symmetry stained-glass overlay for Level 3+:
       * renders gilded kintsugi fracture veins, tri-zone glass shards, and a
       * counter-rotating fractured hex-cusp mandala (offscreen-cached).
       * @param {CanvasRenderingContext2D} ctx
       * @param {number} time
       */
      renderFracturedVaultOverlay(ctx, time) {
        if (!this._fractureVeinsCache || !this._fractureRingCache) {
          this._buildFracturedVaultCaches();
        }

        const { width } = this.config;
        const cx = width / 2;
        const cy = 268;

        ctx.drawImage(this._fractureVeinsCache, 0, 0);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-time * 0.06);
        const half = this._fractureRingCache.width / 2;
        ctx.drawImage(this._fractureRingCache, -half, -half);
        ctx.restore();
      }

      /**
       * Mechanical Labyrinth floor tracery & gear-track blueprint overlay for Level 4+ (offscreen-cached).
       * @param {CanvasRenderingContext2D} ctx
       */
      renderLabyrinthOverlay(ctx) {
        if (!this._labyrinthCache) {
          this._buildLabyrinthCache();
        }
        ctx.drawImage(this._labyrinthCache, 0, 0);
      }

      /**
       * Kaleido Master Vault overlay for Level 5+:
       * offscreen-cached 8-ray cathedral light architecture, corner heraldic medallions,
       * and a rotating 16-petal Rose Gold & Royal Amethyst master kaleidoscopic crown.
       * @param {CanvasRenderingContext2D} ctx
       * @param {number} time
       */
      renderMasterVaultOverlay(ctx, time) {
        if (!this._masterBackdropCache || !this._masterMandalaCache) {
          this._buildMasterVaultCaches();
        }

        const { width } = this.config;
        const cx = width / 2;
        const cy = 268;

        ctx.drawImage(this._masterBackdropCache, 0, 0);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.038);
        const half = this._masterMandalaCache.width / 2;
        ctx.drawImage(this._masterMandalaCache, -half, -half);
        ctx.restore();
      }

      _buildMasterVaultCaches() {
        const { width, height, layout, palette } = this.config;
        const { arena, center } = layout;

        // 1. Static Master Vault 8-ray leaded backdrop & corner heraldic medallions
        const back = document.createElement('canvas');
        back.width = width;
        back.height = height;
        const bCtx = back.getContext('2d');
        if (bCtx) {
          bCtx.save();

          // Regal Rose Gold & Royal Amethyst central vault aura
          const aura = bCtx.createRadialGradient(center.x, 268, 28, center.x, 268, 430);
          aura.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
          aura.addColorStop(0.42, 'rgba(222, 156, 154, 0.11)');
          aura.addColorStop(0.75, 'rgba(126, 61, 179, 0.09)');
          aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          bCtx.fillStyle = aura;
          bCtx.fillRect(arena.left, arena.top, arena.right - arena.left, arena.bottom - arena.top);

          // 8-ray kaleidoscopic stained-glass beams radiating from sanctuary heart
          const rayAngles = [0.76, 0.24, -0.76, -0.24, 0.92, 0.08, -0.92, -0.08];
          for (let i = 0; i < rayAngles.length; i += 1) {
            const theta = rayAngles[i] * Math.PI;
            const spread = 0.045;
            const innerR = 96;
            const outerR = 460;
            bCtx.beginPath();
            bCtx.moveTo(center.x + Math.cos(theta - spread) * innerR, center.y - 4 + Math.sin(theta - spread) * innerR * 0.62);
            bCtx.lineTo(center.x + Math.cos(theta - spread * 0.55) * outerR, center.y - 4 + Math.sin(theta - spread * 0.55) * outerR * 0.62);
            bCtx.lineTo(center.x + Math.cos(theta + spread * 0.55) * outerR, center.y - 4 + Math.sin(theta + spread * 0.55) * outerR * 0.62);
            bCtx.lineTo(center.x + Math.cos(theta + spread) * innerR, center.y - 4 + Math.sin(theta + spread) * innerR * 0.62);
            bCtx.closePath();
            bCtx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.075)' : 'rgba(165, 98, 219, 0.085)';
            bCtx.fill();
            bCtx.strokeStyle = i % 2 === 0 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(222, 156, 154, 0.2)';
            bCtx.lineWidth = 1.1;
            bCtx.stroke();
          }

          // Corner 8-fold stained-glass seals anchoring the Master Vault
          const corners = [
            [arena.left + 58, arena.top + 48],
            [arena.right - 58, arena.top + 48],
            [arena.left + 58, arena.bottom - 48],
            [arena.right - 58, arena.bottom - 48],
          ];
          for (const [mx, my] of corners) {
            bCtx.save();
            bCtx.translate(mx, my);
            bCtx.strokeStyle = 'rgba(222, 156, 154, 0.34)';
            bCtx.lineWidth = 1.5;
            bCtx.beginPath();
            bCtx.arc(0, 0, 26, 0, Math.PI * 2);
            bCtx.stroke();

            for (let k = 0; k < 8; k += 1) {
              const a = (k / 8) * Math.PI * 2;
              bCtx.fillStyle = k % 2 === 0 ? 'rgba(245, 158, 11, 0.22)' : 'rgba(126, 61, 179, 0.28)';
              bCtx.beginPath();
              bCtx.moveTo(0, 0);
              bCtx.lineTo(Math.cos(a - 0.16) * 24, Math.sin(a - 0.16) * 24);
              bCtx.lineTo(Math.cos(a + 0.16) * 24, Math.sin(a + 0.16) * 24);
              bCtx.closePath();
              bCtx.fill();
            }
            bCtx.fillStyle = palette.amberGlow;
            bCtx.beginPath();
            bCtx.arc(0, 0, 5, 0, Math.PI * 2);
            bCtx.fill();
            bCtx.restore();
          }

          bCtx.restore();
        }
        this._masterBackdropCache = back;

        // 2. Rotating 16-petal Rose Gold & Amethyst kaleidoscopic crown
        const mandalaSize = 420;
        const mandala = document.createElement('canvas');
        mandala.width = mandalaSize;
        mandala.height = mandalaSize;
        const mCtx = mandala.getContext('2d');
        if (mCtx) {
          const mHalf = mandalaSize / 2;
          mCtx.save();
          mCtx.translate(mHalf, mHalf);

          mCtx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
          mCtx.lineWidth = 1.6;
          mCtx.beginPath();
          mCtx.arc(0, 0, 184, 0, Math.PI * 2);
          mCtx.stroke();

          mCtx.strokeStyle = 'rgba(222, 156, 154, 0.24)';
          mCtx.lineWidth = 1.2;
          mCtx.beginPath();
          mCtx.arc(0, 0, 142, 0, Math.PI * 2);
          mCtx.stroke();

          for (let i = 0; i < 16; i += 1) {
            const a = (i / 16) * Math.PI * 2;
            mCtx.save();
            mCtx.rotate(a);
            mCtx.beginPath();
            mCtx.moveTo(0, -142);
            mCtx.lineTo(14, -165);
            mCtx.lineTo(0, -190);
            mCtx.lineTo(-14, -165);
            mCtx.closePath();
            mCtx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.16)' : 'rgba(165, 98, 219, 0.18)';
            mCtx.fill();
            mCtx.strokeStyle = i % 2 === 0 ? 'rgba(253, 230, 138, 0.36)' : 'rgba(222, 156, 154, 0.34)';
            mCtx.lineWidth = 1.1;
            mCtx.stroke();
            mCtx.restore();
          }

          mCtx.restore();
        }
        this._masterMandalaCache = mandala;
      }

      _buildLabyrinthCache() {
        const { width, height, layout, palette } = this.config;
        const { arena, center } = layout;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const lCtx = canvas.getContext('2d');
        if (lCtx) {
          lCtx.save();
          // Concentric mechanical gear-track rings across the labyrinth floor
          lCtx.strokeStyle = 'rgba(222, 156, 154, 0.14)';
          lCtx.lineWidth = 1.25;
          lCtx.setLineDash([10, 8]);
          for (const [rx, ry] of [[180, 110], [320, 190], [450, 238]]) {
            lCtx.beginPath();
            lCtx.ellipse(center.x, center.y - 4, rx, ry, 0, 0, Math.PI * 2);
            lCtx.stroke();
          }
          lCtx.setLineDash([]);

          // Etched Dark Plum & Amber mechanical circuit conduit grid inside corridors
          lCtx.strokeStyle = 'rgba(245, 158, 11, 0.12)';
          lCtx.lineWidth = 2;
          const corridorY = [arena.top + 88, arena.bottom - 88];
          for (const cy of corridorY) {
            lCtx.beginPath();
            lCtx.moveTo(arena.left + 120, cy);
            lCtx.lineTo(arena.right - 120, cy);
            lCtx.stroke();
          }

          // Corner brass rivet plates
          lCtx.fillStyle = palette.roseGoldGlow;
          for (const cx of [arena.left + 120, arena.right - 120]) {
            for (const cy of corridorY) {
              lCtx.beginPath();
              lCtx.arc(cx, cy, 4, 0, Math.PI * 2);
              lCtx.fill();
            }
          }
          lCtx.restore();
        }
        this._labyrinthCache = canvas;
      }

      _buildFracturedVaultCaches() {
        const { width, height, layout, palette } = this.config;
        const { arena } = layout;

        // 1. Kintsugi stained-glass fracture veins across the upper & side vault
        const veinsCanvas = document.createElement('canvas');
        veinsCanvas.width = width;
        veinsCanvas.height = height;
        const vCtx = veinsCanvas.getContext('2d');
        if (vCtx) {
          const cx = width / 2;
          const cy = 268;

          // Subtle harmonic crown glow at top-center
          const crownGrad = vCtx.createRadialGradient(cx, arena.top + 30, 12, cx, arena.top + 30, 260);
          crownGrad.addColorStop(0, 'rgba(222, 156, 154, 0.14)');
          crownGrad.addColorStop(0.55, 'rgba(126, 61, 179, 0.08)');
          crownGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          vCtx.fillStyle = crownGrad;
          vCtx.fillRect(cx - 260, arena.top - 40, 520, 320);

          const cracks = [
            [[cx - 210, cy - 60], [cx - 290, cy - 115], [cx - 380, cy - 95], [cx - 460, cy - 150]],
            [[cx + 210, cy - 60], [cx + 295, cy - 110], [cx + 375, cy - 88], [cx + 465, cy - 145]],
            [[cx - 170, cy + 125], [cx - 260, cy + 178], [cx - 350, cy + 162], [cx - 445, cy + 225]],
            [[cx + 170, cy + 125], [cx + 265, cy + 175], [cx + 355, cy + 160], [cx + 450, cy + 220]],
            [[cx - 95, cy - 195], [cx - 135, cy - 238], [cx - 210, cy - 245]],
            [[cx + 95, cy - 195], [cx + 138, cy - 238], [cx + 215, cy - 245]],
          ];

          vCtx.lineCap = 'round';
          vCtx.lineJoin = 'round';

          // Dark Plum lead fracture shadow
          vCtx.strokeStyle = 'rgba(9, 3, 14, 0.85)';
          vCtx.lineWidth = 4.5;
          for (const path of cracks) {
            vCtx.beginPath();
            vCtx.moveTo(path[0][0], path[0][1]);
            for (let i = 1; i < path.length; i += 1) {
              vCtx.lineTo(path[i][0], path[i][1]);
            }
            vCtx.stroke();
          }

          // Gilded Rose Gold & Amber inner kintsugi seam
          vCtx.lineWidth = 1.6;
          for (let c = 0; c < cracks.length; c += 1) {
            const path = cracks[c];
            vCtx.strokeStyle = c % 2 === 0 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(243, 208, 202, 0.52)';
            vCtx.beginPath();
            vCtx.moveTo(path[0][0], path[0][1]);
            for (let i = 1; i < path.length; i += 1) {
              vCtx.lineTo(path[i][0], path[i][1]);
            }
            vCtx.stroke();
          }
        }
        this._fractureVeinsCache = veinsCanvas;

        // 2. Counter-rotating fractured hexagram cusp mandala
        const ringSize = 620;
        const ringCanvas = document.createElement('canvas');
        ringCanvas.width = ringSize;
        ringCanvas.height = ringSize;
        const rCtx = ringCanvas.getContext('2d');
        if (rCtx) {
          rCtx.translate(ringSize / 2, ringSize / 2);

          // Twin fractured triangles forming a 6-fold shattered hexagram
          for (let t = 0; t < 2; t += 1) {
            rCtx.save();
            rCtx.rotate(t * (Math.PI / 3));
            rCtx.strokeStyle = t === 0 ? 'rgba(245, 158, 11, 0.28)' : 'rgba(165, 98, 219, 0.32)';
            rCtx.lineWidth = 2;
            rCtx.setLineDash([28, 14]);
            rCtx.beginPath();
            for (let v = 0; v < 3; v += 1) {
              const a = (v / 3) * Math.PI * 2 - Math.PI / 2;
              const x = Math.cos(a) * 292;
              const y = Math.sin(a) * 292;
              if (v === 0) rCtx.moveTo(x, y);
              else rCtx.lineTo(x, y);
            }
            rCtx.closePath();
            rCtx.stroke();
            rCtx.restore();
          }
          rCtx.setLineDash([]);

          // 12 outer fractured stained-glass shard cusps
          const cusps = 12;
          for (let i = 0; i < cusps; i += 1) {
            const a = (i / cusps) * Math.PI * 2;
            rCtx.save();
            rCtx.rotate(a);
            rCtx.fillStyle = i % 2 === 0
              ? 'rgba(165, 98, 219, 0.14)'
              : 'rgba(245, 158, 11, 0.14)';
            rCtx.strokeStyle = palette.roseGoldGlow;
            rCtx.lineWidth = 1.25;
            rCtx.beginPath();
            rCtx.moveTo(272, 0);
            rCtx.lineTo(298, -10);
            rCtx.lineTo(286, 12);
            rCtx.closePath();
            rCtx.fill();
            rCtx.stroke();
            rCtx.restore();
          }
        }
        this._fractureRingCache = ringCanvas;
      }

      _buildDualVaultCaches() {
        const { width, height, layout, palette } = this.config;
        const { arena } = layout;
        const midX = (arena.left + arena.right) / 2;

        // 1. Static split-lane stained-glass floor wash
        const washCanvas = document.createElement('canvas');
        washCanvas.width = width;
        washCanvas.height = height;
        const wCtx = washCanvas.getContext('2d');
        if (wCtx) {
          const leftGrad = wCtx.createLinearGradient(arena.left, arena.top, midX, arena.bottom);
          leftGrad.addColorStop(0, 'rgba(126, 61, 179, 0.08)');
          leftGrad.addColorStop(1, 'rgba(77, 34, 110, 0.03)');
          wCtx.fillStyle = leftGrad;
          wCtx.fillRect(arena.left, arena.top, midX - arena.left, arena.bottom - arena.top);

          const rightGrad = wCtx.createLinearGradient(midX, arena.top, arena.right, arena.bottom);
          rightGrad.addColorStop(0, 'rgba(245, 158, 11, 0.03)');
          rightGrad.addColorStop(1, 'rgba(245, 158, 11, 0.08)');
          wCtx.fillStyle = rightGrad;
          wCtx.fillRect(midX, arena.top, arena.right - midX, arena.bottom - arena.top);
        }
        this._dualWashCache = washCanvas;

        // 2. Static 16-facet kaleidoscopic ring sprite
        const ringSize = 560;
        const ringCanvas = document.createElement('canvas');
        ringCanvas.width = ringSize;
        ringCanvas.height = ringSize;
        const rCtx = ringCanvas.getContext('2d');
        if (rCtx) {
          rCtx.translate(ringSize / 2, ringSize / 2);
          const facets = 16;
          const rInner = 226;
          const rOuter = 264;
          for (let i = 0; i < facets; i += 1) {
            const a = (i / facets) * Math.PI * 2;
            const aNext = ((i + 0.5) / facets) * Math.PI * 2;

            rCtx.fillStyle = i % 2 === 0
              ? 'rgba(165, 98, 219, 0.16)'
              : 'rgba(245, 158, 11, 0.14)';
            rCtx.strokeStyle = 'rgba(222, 156, 154, 0.28)';
            rCtx.lineWidth = 1.25;

            rCtx.beginPath();
            rCtx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
            rCtx.lineTo(Math.cos(aNext) * rOuter, Math.sin(aNext) * rOuter);
            rCtx.lineTo(Math.cos(a + (Math.PI * 2) / facets) * rInner, Math.sin(a + (Math.PI * 2) / facets) * rInner);
            rCtx.closePath();
            rCtx.fill();
            rCtx.stroke();
          }

          rCtx.strokeStyle = palette.roseGoldGlow;
          rCtx.lineWidth = 1.5;
          rCtx.beginPath();
          rCtx.arc(0, 0, rOuter + 6, 0, Math.PI * 2);
          rCtx.stroke();
        }
        this._dualRingCache = ringCanvas;
      }

      _paintSoftBloom(ctx, cx, cy, radius, innerColor, midColor) {
        const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
        grad.addColorStop(0, innerColor);
        grad.addColorStop(0.55, midColor);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      _drawRoseWindow(ctx, cx, cy, radius) {
        const { palette } = this.config;

        ctx.save();
        ctx.translate(cx, cy);

        // Outer recessed plum stone bezel shadow
        ctx.fillStyle = '#09030e';
        ctx.beginPath();
        ctx.arc(0, 0, radius + 18, 0, Math.PI * 2);
        ctx.fill();

        // Carved Dark Plum stone frame with Rose Gold trim
        const frameGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
        frameGrad.addColorStop(0, '#361647');
        frameGrad.addColorStop(0.5, '#1d0b28');
        frameGrad.addColorStop(1, '#110617');
        ctx.fillStyle = frameGrad;
        ctx.beginPath();
        ctx.arc(0, 0, radius + 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(222, 156, 154, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, radius + 10, 0, Math.PI * 2);
        ctx.stroke();

        // Deep dark-plum glass backing
        ctx.fillStyle = '#12071b';
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        // Outer scalloped border (24 stained-glass lobes)
        const outerLobes = 24;
        for (let i = 0; i < outerLobes; i += 1) {
          const a0 = (i / outerLobes) * Math.PI * 2;
          const a1 = ((i + 1) / outerLobes) * Math.PI * 2;
          const mid = (a0 + a1) / 2;
          const rIn = radius * 0.82;
          const rOut = radius * 0.98;

          ctx.fillStyle = i % 2 === 0
            ? 'rgba(126, 61, 179, 0.52)'
            : 'rgba(217, 119, 6, 0.45)';
          ctx.beginPath();
          ctx.arc(0, 0, rOut, a0, a1);
          ctx.arc(0, 0, rIn, a1, a0, true);
          ctx.closePath();
          ctx.fill();

          // Jewel medallion dot inside each outer lobe
          ctx.fillStyle = i % 2 === 0
            ? 'rgba(245, 158, 11, 0.72)'
            : 'rgba(222, 156, 154, 0.65)';
          ctx.beginPath();
          ctx.arc(Math.cos(mid) * (radius * 0.9), Math.sin(mid) * (radius * 0.9), 4.2, 0, Math.PI * 2);
          ctx.fill();

          // Lead came spoke
          ctx.strokeStyle = '#0c0412';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
          ctx.lineTo(Math.cos(a0) * rOut, Math.sin(a0) * rOut);
          ctx.stroke();
        }

        // Main 12-petal stained-glass rosette
        const petals = 12;
        const petalColors = [
          ['rgba(165, 98, 219, 0.62)', 'rgba(77, 34, 110, 0.72)'], // Royal Amethyst
          ['rgba(245, 158, 11, 0.65)', 'rgba(146, 64, 14, 0.72)'], // Amber
          ['rgba(222, 156, 154, 0.56)', 'rgba(133, 75, 84, 0.72)'], // Rose Gold
        ];

        for (let i = 0; i < petals; i += 1) {
          const angle = (i / petals) * Math.PI * 2;
          const halfSpan = Math.PI / petals;
          const rBase = radius * 0.32;
          const rTip = radius * 0.8;

          const [cLight, cDark] = petalColors[i % petalColors.length];
          const grad = ctx.createRadialGradient(
            Math.cos(angle) * (rBase + 16),
            Math.sin(angle) * (rBase + 16),
            4,
            Math.cos(angle) * (rTip * 0.6),
            Math.sin(angle) * (rTip * 0.6),
            rTip - rBase
          );
          grad.addColorStop(0, cLight);
          grad.addColorStop(1, cDark);

          ctx.save();
          ctx.rotate(angle);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(rBase, 0);
          ctx.quadraticCurveTo(
            (rBase + rTip) * 0.54,
            -Math.sin(halfSpan) * rTip * 0.65,
            rTip,
            0
          );
          ctx.quadraticCurveTo(
            (rBase + rTip) * 0.54,
            Math.sin(halfSpan) * rTip * 0.65,
            rBase,
            0
          );
          ctx.closePath();
          ctx.fill();

          // Lead frame + subtle Rose Gold inner filigree
          ctx.strokeStyle = '#09030e';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(243, 208, 202, 0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Trefoil diamond between adjacent petals
          ctx.rotate(halfSpan);
          ctx.fillStyle = i % 2 === 0
            ? 'rgba(245, 158, 11, 0.45)'
            : 'rgba(126, 61, 179, 0.48)';
          ctx.beginPath();
          ctx.moveTo(radius * 0.56, 0);
          ctx.lineTo(radius * 0.7, -11);
          ctx.lineTo(radius * 0.8, 0);
          ctx.lineTo(radius * 0.7, 11);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#09030e';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        // Concentric Rose Gold & Plum lead rings
        for (const ringR of [radius * 0.82, radius * 0.54, radius * 0.32]) {
          ctx.strokeStyle = '#09030e';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(222, 156, 154, 0.36)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Inner 12-segment oculus mandala
        for (let i = 0; i < 12; i += 1) {
          const a0 = (i / 12) * Math.PI * 2;
          const a1 = ((i + 1) / 12) * Math.PI * 2;
          ctx.fillStyle = i % 2 === 0
            ? 'rgba(245, 158, 11, 0.55)'
            : 'rgba(165, 98, 219, 0.55)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, radius * 0.31, a0, a1);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#09030e';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Glowing Amber & Rose Gold core jewel
        const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 0.14);
        coreGrad.addColorStop(0, palette.amberBright);
        coreGrad.addColorStop(0.55, palette.roseGold);
        coreGrad.addColorStop(1, palette.amethystDark);
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      }

      _drawLancetWindow(ctx, cx, cy, width, height) {
        const halfW = width / 2;
        const topY = cy - height / 2;
        const bottomY = cy + height / 2;
        const archStartY = topY + halfW * 1.1;

        ctx.save();

        // Pointed gothic arch clipping path
        const traceGothicArch = (expand = 0) => {
          const hw = halfW + expand;
          const ty = topY - expand * 1.3;
          const by = bottomY + expand;
          ctx.beginPath();
          ctx.moveTo(cx - hw, by);
          ctx.lineTo(cx - hw, archStartY);
          ctx.quadraticCurveTo(cx - hw * 0.85, ty + hw * 0.45, cx, ty);
          ctx.quadraticCurveTo(cx + hw * 0.85, ty + hw * 0.45, cx + hw, archStartY);
          ctx.lineTo(cx + hw, by);
          ctx.closePath();
        };

        // Dark Plum stone casing
        traceGothicArch(9);
        ctx.fillStyle = '#0a0410';
        ctx.fill();

        traceGothicArch(5);
        ctx.fillStyle = '#2a1238';
        ctx.fill();
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Clipped stained-glass interior
        ctx.save();
        traceGothicArch(0);
        ctx.clip();

        const glassGrad = ctx.createLinearGradient(cx, topY, cx, bottomY);
        glassGrad.addColorStop(0, 'rgba(165, 98, 219, 0.46)');
        glassGrad.addColorStop(0.5, 'rgba(91, 44, 130, 0.42)');
        glassGrad.addColorStop(1, 'rgba(217, 119, 6, 0.36)');
        ctx.fillStyle = glassGrad;
        ctx.fillRect(cx - halfW, topY, width, height);

        // Diamond leaded glass lattice
        const step = 24;
        ctx.strokeStyle = 'rgba(11, 4, 16, 0.85)';
        ctx.lineWidth = 2;
        for (let y = archStartY - 20; y < bottomY + width; y += step) {
          ctx.beginPath();
          ctx.moveTo(cx - halfW, y);
          ctx.lineTo(cx + halfW, y - width);
          ctx.moveTo(cx - halfW, y - width);
          ctx.lineTo(cx + halfW, y);
          ctx.stroke();
        }

        // Center mullion & Amber border panes
        ctx.strokeStyle = '#12061c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, archStartY + 12);
        ctx.lineTo(cx, bottomY);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, archStartY + 12);
        ctx.lineTo(cx, bottomY);
        ctx.stroke();

        ctx.restore();

        // Mini rose oculus in the pointed arch head
        this._drawMiniOculus(ctx, cx, archStartY - 4, halfW * 0.56);

        ctx.restore();
      }

      _drawMiniOculus(ctx, cx, cy, r) {
        ctx.save();
        ctx.translate(cx, cy);

        ctx.fillStyle = '#14071d';
        ctx.beginPath();
        ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 8; i += 1) {
          const a0 = (i / 8) * Math.PI * 2;
          const a1 = ((i + 1) / 8) * Math.PI * 2;
          ctx.fillStyle = i % 2 === 0
            ? 'rgba(245, 158, 11, 0.62)'
            : 'rgba(165, 98, 219, 0.62)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, r, a0, a1);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#09030e';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(222, 156, 154, 0.48)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }
    }

    return { StainedGlassRenderer: StainedGlassRenderer };
  })();
  __M['src/environment/VisualEnvironment.js'] = (function () {
    const { ClockworkRenderer } = __M['src/environment/ClockworkRenderer.js'];
    const { GothicDetailsRenderer } = __M['src/environment/GothicDetailsRenderer.js'];
    const { LightingRenderer } = __M['src/environment/LightingRenderer.js'];
    const { StainedGlassRenderer } = __M['src/environment/StainedGlassRenderer.js'];

    /**
     * Orchestrates the complete layered visual environment for Kaleido Bimetallic:
     * 1. Deep Dark Plum gothic vault & colonnade (offscreen-baked)
     * 2. Live animated Amber & Rose Gold mechanical clockwork
     * 3. Stained-glass rose windows, geometric patterns & gothic pillars (offscreen-baked)
     * 4. Volumetric lighting, sconces, drifting motes & depth shadows
     */
    class VisualEnvironment {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;

        this.gothic = new GothicDetailsRenderer(config);
        this.stainedGlass = new StainedGlassRenderer(config);
        this.clockwork = new ClockworkRenderer(config);
        this.lighting = new LightingRenderer(config);

        this.backLayer = this._bakeLayer((ctx) => {
          this.gothic.renderBackdropArchitecture(ctx);
        });

        this.architectureLayer = this._bakeLayer((ctx) => {
          this.stainedGlass.renderStatic(ctx);
          this.gothic.renderForegroundArchitecture(ctx);
        });
      }

      /**
       * @param {number} dt
       * @param {{ clockworkMotion?: boolean, ambientFx?: boolean }} [options]
       */
      update(dt, options = {}) {
        const { clockworkMotion = true, ambientFx = true } = options;
        this.time += dt;

        if (clockworkMotion) {
          this.clockwork.update(dt);
        }
        if (ambientFx) {
          this.lighting.update(dt);
        }
      }

      /**
       * @param {CanvasRenderingContext2D} ctx
       * @param {{ ambientFx?: boolean, complexityLevel?: number }} [options]
       */
      render(ctx, options = {}) {
        const { width, height } = this.config;
        const { ambientFx = true, complexityLevel = 1 } = options;

        ctx.drawImage(this.backLayer, 0, 0, width, height);
        this.clockwork.render(ctx);
        ctx.drawImage(this.architectureLayer, 0, 0, width, height);

        if (complexityLevel >= 2) {
          this.stainedGlass.renderDualVaultOverlay(ctx, this.time);
        }
        if (complexityLevel >= 3) {
          this.stainedGlass.renderFracturedVaultOverlay(ctx, this.time);
        }
        if (complexityLevel >= 4) {
          this.stainedGlass.renderLabyrinthOverlay(ctx);
        }
        if (complexityLevel >= 5) {
          this.stainedGlass.renderMasterVaultOverlay(ctx, this.time);
        }

        if (ambientFx) {
          this.stainedGlass.renderLuminance(ctx, this.time);
          this.lighting.render(ctx);
        } else {
          this.lighting._drawDepthVignette(ctx);
        }

        this._drawSafeStageFrame(ctx);
      }

      _bakeLayer(drawFn) {
        const { width, height } = this.config;
        const offscreen = document.createElement('canvas');
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext('2d');
        if (ctx) {
          drawFn(ctx);
        }
        return offscreen;
      }

      _drawSafeStageFrame(ctx) {
        const { safeArea } = this.config.layout;
        const len = 18;

        const corners = [
          { x: safeArea.x, y: safeArea.y, dx: 1, dy: 1, color: 'rgba(222, 156, 154, 0.42)' },
          { x: safeArea.x + safeArea.width, y: safeArea.y, dx: -1, dy: 1, color: 'rgba(245, 158, 11, 0.42)' },
          { x: safeArea.x, y: safeArea.y + safeArea.height, dx: 1, dy: -1, color: 'rgba(245, 158, 11, 0.42)' },
          { x: safeArea.x + safeArea.width, y: safeArea.y + safeArea.height, dx: -1, dy: -1, color: 'rgba(222, 156, 154, 0.42)' },
        ];

        ctx.save();
        ctx.lineWidth = 1.5;
        for (const c of corners) {
          ctx.strokeStyle = c.color;
          ctx.beginPath();
          ctx.moveTo(c.x, c.y + c.dy * len);
          ctx.lineTo(c.x, c.y);
          ctx.lineTo(c.x + c.dx * len, c.y);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    return { VisualEnvironment: VisualEnvironment };
  })();
  __M['src/entities/GeometricShard.js'] = (function () {
    /**
     * Normalizes an angle into [-PI, PI].
     * @param {number} rad
     * @returns {number}
     */
    function normalizeAngle(rad) {
      let a = rad % (Math.PI * 2);
      if (a > Math.PI) a -= Math.PI * 2;
      if (a < -Math.PI) a += Math.PI * 2;
      return a;
    }

    /**
     * Interactive geometric crystal shard that players rotate into symmetry alignment.
     */
    class GeometricShard {
      /**
       * @param {{
       *   id: number,
       *   x: number,
       *   y: number,
       *   shape: 'diamond'|'hexPrism'|'triBlade'|'octaStar',
       *   polarity: 'amber'|'amethyst',
       *   targetAngle: number,
       *   initialOffsetSteps: number,
       *   symmetryStep?: number,
       *   radius?: number
       * }} options
       */
      constructor(options) {
        this.id = options.id;
        this.x = options.x;
        this.y = options.y;
        this.shape = options.shape;
        this.polarity = options.polarity;
        this.radius = options.radius ?? 30;

        this.stepAngle = options.stepAngle ?? Math.PI / 4; // 45° default, 30° for Fractured Symmetry
        this.targetAngle = options.targetAngle;
        this.symmetryPeriod = options.symmetryStep ?? Math.PI * 2;

        this.angle = this.targetAngle + options.initialOffsetSteps * this.stepAngle;
        this.desiredAngle = this.angle;

        this.aligned = false;
        this.wasAligned = false;
        this.scored = false;

        this.hovered = false;
        this.linked = false;
        this.hoverGlow = 0;
        this.alignGlow = 0;
        this.alignBurst = 0;
        this.rotateFlash = 0;
        this.time = 0;
      }

      /**
       * Rotates the shard by N discrete 45-degree steps.
       * @param {number} steps
       */
      rotateBySteps(steps) {
        if (steps === 0) return;
        this.desiredAngle += steps * this.stepAngle;
        this.rotateFlash = 1;
      }

      /**
       * Computes shortest angular error to any valid symmetric orientation.
       * @returns {number} Unsigned error in radians [0, PI]
       */
      getAlignmentError() {
        const period = this.symmetryPeriod;
        let diff = (this.angle - this.targetAngle) % period;
        if (diff < 0) diff += period;
        if (diff > period / 2) diff = period - diff;
        return Math.abs(diff);
      }

      /**
       * Computes shortest signed error from current angle to nearest target symmetry angle.
       * @returns {number}
       */
      getSignedAlignmentDelta() {
        const period = this.symmetryPeriod;
        let diff = (this.targetAngle - this.angle) % period;
        if (diff > period / 2) diff -= period;
        if (diff < -period / 2) diff += period;
        return diff;
      }

      /**
       * Updates smooth rotational spring, alignment state, and feedback timers.
       * @param {number} dt
       * @returns {{ justAligned: boolean, justBroken: boolean }}
       */
      update(dt) {
        this.time += dt;
        this.rotateFlash = Math.max(0, this.rotateFlash - dt * 2.5);
        this.alignBurst = Math.max(0, this.alignBurst - dt * 1.6);

        const targetHover = this.hovered || this.linked ? 1 : 0;
        this.hoverGlow += (targetHover - this.hoverGlow) * Math.min(1, dt * 12);

        // Smooth exponential interpolation toward desired rotation
        const lerp = 1 - Math.exp(-15 * dt);
        this.angle += (this.desiredAngle - this.angle) * lerp;

        // Check alignment against nearest valid symmetry orientation
        const error = this.getAlignmentError();
        const settling = Math.abs(this.desiredAngle - this.angle) < 0.08;
        const isAlignedNow = error <= 0.09 && settling;

        this.wasAligned = this.aligned;
        this.aligned = isAlignedNow;

        const targetAlignGlow = this.aligned ? 1 : 0;
        this.alignGlow += (targetAlignGlow - this.alignGlow) * Math.min(1, dt * 8);

        let justAligned = false;
        let justBroken = false;

        if (this.aligned && !this.wasAligned) {
          this.alignBurst = 1;
          justAligned = true;
        } else if (!this.aligned && this.wasAligned) {
          justBroken = true;
        }

        return { justAligned, justBroken };
      }

      /**
       * @param {CanvasRenderingContext2D} ctx
       * @param {object} palette
       * @param {import('../assets/AssetManager.js').AssetManager} [assets]
       */
      render(ctx, palette, assets = null) {
        this._drawTargetGhost(ctx, palette);
        this._drawAlignmentIndicator(ctx, palette);
        this._drawAlignBurst(ctx, palette);
        this._drawShardShape(ctx, palette, assets);
      }

      _drawTargetGhost(ctx, palette) {
        const r = this.radius + 11;
        const tx = this.x + Math.cos(this.targetAngle) * r;
        const ty = this.y + Math.sin(this.targetAngle) * r;

        ctx.save();
        // Subtle axial target guide ray from shard center
        ctx.strokeStyle = this.aligned
          ? 'rgba(251, 191, 36, 0.55)'
          : 'rgba(222, 156, 154, 0.25)';
        ctx.lineWidth = this.aligned ? 2 : 1.2;
        ctx.setLineDash(this.aligned ? [] : [4, 4]);
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.setLineDash([]);

        // Target notch diamond showing exact symmetry lock point
        ctx.translate(tx, ty);
        ctx.rotate(this.targetAngle);
        ctx.fillStyle = this.aligned ? palette.amberBright : 'rgba(222, 156, 154, 0.42)';
        ctx.strokeStyle = this.aligned ? palette.roseGoldLight : 'rgba(245, 158, 11, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(0, -4.5);
        ctx.lineTo(-4, 0);
        ctx.lineTo(0, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      _drawAlignmentIndicator(ctx, palette) {
        const ringR = this.radius + 11;
        const error = this.getAlignmentError();
        const closeness = Math.max(0, 1 - error / (Math.PI / 2));

        ctx.save();
        ctx.translate(this.x, this.y);

        // Base Dark Plum / Rose Gold ring
        ctx.strokeStyle = this.aligned
          ? 'rgba(251, 191, 36, 0.72)'
          : `rgba(222, 156, 154, ${0.18 + closeness * 0.28 + this.hoverGlow * 0.3})`;
        ctx.lineWidth = this.aligned ? 2.5 : 1.5 + this.hoverGlow * 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Angular delta arc guiding player rotation toward target notch
        if (!this.aligned) {
          const delta = this.getSignedAlignmentDelta();
          if (Math.abs(delta) > 0.04) {
            const startA = normalizeAngle(this.angle);
            const endA = normalizeAngle(this.angle + delta);
            ctx.strokeStyle = closeness > 0.65
              ? 'rgba(245, 158, 11, 0.65)'
              : 'rgba(165, 98, 219, 0.5)';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, ringR + 4, startA, endA, delta < 0);
            ctx.stroke();
          }
        }

        // Hover / Linked interactive corner brackets
        if (this.hoverGlow > 0.05) {
          const b = ringR + 8;
          const arm = 7;
          ctx.strokeStyle = palette.roseGoldLight;
          ctx.globalAlpha = this.hoverGlow * 0.85;
          ctx.lineWidth = 1.6;
          for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            ctx.beginPath();
            ctx.moveTo(sx * b, sy * (b - arm));
            ctx.lineTo(sx * b, sy * b);
            ctx.lineTo(sx * (b - arm), sy * b);
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      _drawAlignBurst(ctx, palette) {
        if (this.alignBurst <= 0) return;

        const progress = 1 - this.alignBurst;
        const r = this.radius + progress * 68;

        ctx.save();
        ctx.globalAlpha = this.alignBurst * 0.85;
        ctx.strokeStyle = palette.amberBright;
        ctx.lineWidth = 3 * this.alignBurst;
        ctx.beginPath();
        ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(this.x, this.y, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      _drawShardShape(ctx, palette, assets = null) {
        const r = this.radius;
        const isAmber = this.polarity === 'amber';
        const lightTone = this.aligned
          ? palette.amberBright
          : isAmber
            ? palette.amber
            : palette.amethystBright;
        const darkTone = isAmber ? palette.amberDark : palette.amethystDark;
        const spriteKey = `sprite.shard.${this.shape}`;

        ctx.save();
        ctx.translate(this.x, this.y);

        // Alignment or hover glow behind crystal
        const glowStrength = Math.max(this.alignGlow * 0.45, this.hoverGlow * 0.25, this.rotateFlash * 0.3);
        if (glowStrength > 0.02) {
          const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 1.95);
          glow.addColorStop(0, `rgba(251, 191, 36, ${glowStrength})`);
          glow.addColorStop(0.55, `rgba(126, 61, 179, ${glowStrength * 0.7})`);
          glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.95, 0, Math.PI * 2);
          ctx.fill();
        }

        if (assets && assets.isReady(spriteKey)) {
          const size = r * 2.4;
          assets.drawSprite(ctx, spriteKey, 0, 0, size, size, this.angle);
          ctx.restore();
          return;
        }

        ctx.rotate(this.angle);

        // Distinct geometric shard silhouettes
        this._traceShape(ctx, r);

        const grad = ctx.createLinearGradient(-r, -r, r, r);
        grad.addColorStop(0, lightTone);
        grad.addColorStop(0.55, darkTone);
        grad.addColorStop(1, '#1d0b28');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = this.aligned ? palette.amberBright : palette.roseGold;
        ctx.lineWidth = this.aligned ? 2.4 : 1.75;
        ctx.stroke();

        // Orientation crest needle pointing clearly along shard angle (0 rad)
        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r + 6, 0);
        ctx.stroke();

        ctx.fillStyle = this.aligned ? palette.amberBright : palette.roseGoldLight;
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      _traceShape(ctx, r) {
        ctx.beginPath();
        if (this.shape === 'triBlade') {
          ctx.moveTo(r * 1.1, 0);
          ctx.lineTo(-r * 0.72, -r * 0.78);
          ctx.lineTo(-r * 0.38, 0);
          ctx.lineTo(-r * 0.72, r * 0.78);
        } else if (this.shape === 'hexPrism') {
          ctx.moveTo(r * 1.08, 0);
          ctx.lineTo(r * 0.4, -r * 0.72);
          ctx.lineTo(-r * 0.65, -r * 0.52);
          ctx.lineTo(-r * 0.95, 0);
          ctx.lineTo(-r * 0.65, r * 0.52);
          ctx.lineTo(r * 0.4, r * 0.72);
        } else if (this.shape === 'octaStar') {
          ctx.moveTo(r * 1.12, 0);
          ctx.lineTo(r * 0.3, -r * 0.32);
          ctx.lineTo(0, -r * 0.88);
          ctx.lineTo(-r * 0.32, -r * 0.32);
          ctx.lineTo(-r * 0.92, 0);
          ctx.lineTo(-r * 0.32, r * 0.32);
          ctx.lineTo(0, r * 0.88);
          ctx.lineTo(r * 0.3, r * 0.32);
        } else {
          // 'diamond' default kite prism
          ctx.moveTo(r * 1.1, 0);
          ctx.lineTo(-r * 0.12, -r * 0.74);
          ctx.lineTo(-r * 0.9, 0);
          ctx.lineTo(-r * 0.12, r * 0.74);
        }
        ctx.closePath();
      }
    }

    return { GeometricShard: GeometricShard };
  })();
  __M['src/entities/PlayerShard.js'] = (function () {
    /**
     * Controllable Bimetallic Crystal Shard entity.
     * Supports smooth keyboard movement, mouse click-to-glide, multi-source shard rotation
     * (Q/E, Mouse Wheel, Right-Click), bimetallic pulsing, and visual action feedback.
     */
    class PlayerShard {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        const { center } = config.layout;

        this.x = center.x;
        this.y = center.y + 82;
        this.vx = 0;
        this.vy = 0;

        this.angle = -Math.PI / 2;
        this.targetAngle = this.angle;
        this.rotationFeedback = 0;
        this.rotationDir = 1;

        /** @type {'amber'|'amethyst'} */
        this.polarity = 'amber';
        this.pulseTimer = 0;
        this.polarityTimer = 0;
        this.time = 0;

        this.moveTarget = null;
        this.trail = [];
        this.trailSpawnTimer = 0;
        this.pulses = [];
        this.boundaryFlashes = { left: 0, right: 0, top: 0, bottom: 0 };
      }

      /**
       * Processes player input and updates smooth physics and feedback effects.
       * @param {number} dt
       * @param {import('../core/Input.js').Input} input
       * @param {{
       *   consumedLeftClick?: boolean,
       *   consumedRightClick?: boolean,
       *   consumedWheel?: boolean,
       *   consumedKeysQE?: boolean
       * }} [consumed]
       * @returns {{ pulsed: boolean, rotated: boolean, polaritySwitched: boolean }}
       */
      update(dt, input, consumed = {}) {
        this.time += dt;
        this.pulseTimer = Math.max(0, this.pulseTimer - dt);
        this.polarityTimer = Math.max(0, this.polarityTimer - dt);
        this.rotationFeedback = Math.max(0, this.rotationFeedback - dt * 2.4);

        const events = {
          pulsed: false,
          rotated: false,
          polaritySwitched: false,
        };

        const pCfg = this.config.player;
        const axis = input.getMovementAxis();
        const hasKeyboardMove = axis.x !== 0 || axis.y !== 0;

        // Keyboard movement immediately overrides any active mouse waypoint
        if (hasKeyboardMove) {
          this.moveTarget = null;
        }

        // Left-click: click on shard to pulse, or click arena to glide smoothly
        if (!consumed.consumedLeftClick && input.pointer.justPressed && input.pointer.inside) {
          const distToShard = Math.hypot(input.pointer.x - this.x, input.pointer.y - this.y);
          if (distToShard <= pCfg.radius * 1.45) {
            if (this._tryPulse()) {
              events.pulsed = true;
            }
          } else {
            this.moveTarget = this._clampToArena(input.pointer.x, input.pointer.y);
            this._spawnClickMarker(this.moveTarget.x, this.moveTarget.y);
          }
        }

        // Smooth movement acceleration (keyboard or click-to-glide)
        this._updateMovement(dt, axis, hasKeyboardMove, pCfg);

        // Shard rotation controls: Q / E hold, Mouse Wheel, Right-Click snap
        events.rotated = this._updateRotation(dt, input, pCfg, consumed);

        // Spacebar: emit bimetallic pulse & toggle polarity
        if (input.wasKeyPressed('Space')) {
          if (this._tryPulse()) {
            events.pulsed = true;
            events.polaritySwitched = this._tryTogglePolarity();
          }
        }

        // R key: quick polarity shift without pulse
        if (input.wasKeyPressed('KeyR')) {
          events.polaritySwitched = this._tryTogglePolarity();
        }

        this._updateEffects(dt);
        return events;
      }

      /**
       * @param {CanvasRenderingContext2D} ctx
       * @param {import('../assets/AssetManager.js').AssetManager} [assets]
       */
      render(ctx, assets = null) {
        const { palette, layout } = this.config;

        this._drawBoundaryFlashes(ctx, layout.arena, palette);
        this._drawMoveTarget(ctx, palette);
        this._drawTrail(ctx, palette);
        this._drawPulses(ctx, palette);
        this._drawRotationArc(ctx, palette);
        this._drawShardBody(ctx, palette, assets);
      }

      _updateMovement(dt, axis, hasKeyboardMove, pCfg) {
        let dirX = axis.x;
        let dirY = axis.y;

        if (!hasKeyboardMove && this.moveTarget) {
          const dx = this.moveTarget.x - this.x;
          const dy = this.moveTarget.y - this.y;
          const dist = Math.hypot(dx, dy);

          if (dist <= 6) {
            this.moveTarget = null;
          } else {
            const slowRadius = 56;
            const speedFactor = Math.min(1, dist / slowRadius);
            dirX = (dx / dist) * speedFactor;
            dirY = (dy / dist) * speedFactor;
          }
        }

        if (dirX !== 0 || dirY !== 0) {
          this.vx += dirX * pCfg.acceleration * dt;
          this.vy += dirY * pCfg.acceleration * dt;

          const speed = Math.hypot(this.vx, this.vy);
          if (speed > pCfg.maxSpeed) {
            const scale = pCfg.maxSpeed / speed;
            this.vx *= scale;
            this.vy *= scale;
          }
        } else {
          const decay = Math.exp(-pCfg.damping * dt);
          this.vx *= decay;
          this.vy *= decay;
          if (Math.hypot(this.vx, this.vy) < 2) {
            this.vx = 0;
            this.vy = 0;
          }
        }

        this.x += this.vx * dt;
        this.y += this.vy * dt;

        // Spawn smooth motion trail motes when gliding
        const speed = Math.hypot(this.vx, this.vy);
        if (speed > 35) {
          this.trailSpawnTimer += dt;
          if (this.trailSpawnTimer >= 0.028) {
            this.trailSpawnTimer = 0;
            this.trail.push({
              x: this.x,
              y: this.y,
              angle: this.angle,
              life: 0.28,
              maxLife: 0.28,
              polarity: this.polarity,
            });
          }
        }
      }

      _updateRotation(dt, input, pCfg, consumed = {}) {
        let rotated = false;

        if (!consumed.consumedKeysQE) {
          const ccw = input.isKeyDown('KeyQ');
          const cw = input.isKeyDown('KeyE');
          const holdDir = (cw ? 1 : 0) - (ccw ? 1 : 0);

          if (holdDir !== 0) {
            this.targetAngle += holdDir * pCfg.rotateHoldSpeed * dt;
            this.rotationDir = holdDir;
            this.rotationFeedback = 1;
            rotated = true;
          }
        }

        if (!consumed.consumedWheel) {
          const wheelSteps = input.consumeWheelSteps();
          if (wheelSteps !== 0) {
            this.targetAngle += wheelSteps * pCfg.rotateStepRad;
            this.rotationDir = Math.sign(wheelSteps);
            this.rotationFeedback = 1;
            rotated = true;
          }
        }

        if (!consumed.consumedRightClick && input.pointer.rightJustPressed && input.pointer.inside) {
          this.targetAngle += pCfg.snapStepRad;
          this.rotationDir = 1;
          this.rotationFeedback = 1;
          rotated = true;
        }

        const lerpFactor = 1 - Math.exp(-pCfg.angleLerpSpeed * dt);
        this.angle += (this.targetAngle - this.angle) * lerpFactor;

        return rotated;
      }

      _tryPulse() {
        if (this.pulseTimer > 0) return false;
        this.pulseTimer = this.config.player.pulseCooldown;
        this.pulses.push({
          x: this.x,
          y: this.y,
          angle: this.angle,
          radius: this.config.player.radius * 0.7,
          maxRadius: 155,
          life: 0.42,
          maxLife: 0.42,
          polarity: this.polarity,
          kind: 'burst',
        });
        return true;
      }

      _tryTogglePolarity() {
        if (this.polarityTimer > 0) return false;
        this.polarityTimer = this.config.player.polarityCooldown;
        this.polarity = this.polarity === 'amber' ? 'amethyst' : 'amber';
        return true;
      }

      _spawnClickMarker(x, y) {
        this.pulses.push({
          x,
          y,
          angle: 0,
          radius: 26,
          maxRadius: 4,
          life: 0.34,
          maxLife: 0.34,
          polarity: this.polarity,
          kind: 'waypoint',
        });
      }

      _clampToArena(x, y) {
        const { arena } = this.config.layout;
        const r = this.config.player.radius;
        return {
          x: Math.min(arena.right - r, Math.max(arena.left + r, x)),
          y: Math.min(arena.bottom - r, Math.max(arena.top + r, y)),
        };
      }

      _updateEffects(dt) {
        for (let i = this.trail.length - 1; i >= 0; i -= 1) {
          this.trail[i].life -= dt;
          if (this.trail[i].life <= 0) {
            this.trail.splice(i, 1);
          }
        }

        for (let i = this.pulses.length - 1; i >= 0; i -= 1) {
          const p = this.pulses[i];
          p.life -= dt;
          if (p.life <= 0) {
            this.pulses.splice(i, 1);
          }
        }

        for (const edge of ['left', 'right', 'top', 'bottom']) {
          this.boundaryFlashes[edge] = Math.max(0, this.boundaryFlashes[edge] - dt * 1.8);
        }
      }

      _drawBoundaryFlashes(ctx, arena, palette) {
        const flashes = [
          { key: 'left', x1: arena.left, y1: arena.top, x2: arena.left, y2: arena.bottom },
          { key: 'right', x1: arena.right, y1: arena.top, x2: arena.right, y2: arena.bottom },
          { key: 'top', x1: arena.left, y1: arena.top, x2: arena.right, y2: arena.top },
          { key: 'bottom', x1: arena.left, y1: arena.bottom, x2: arena.right, y2: arena.bottom },
        ];

        for (const f of flashes) {
          const alpha = this.boundaryFlashes[f.key];
          if (alpha <= 0) continue;

          ctx.save();
          ctx.strokeStyle = palette.roseGold;
          ctx.globalAlpha = Math.min(0.85, alpha * 2);
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(f.x1, f.y1);
          ctx.lineTo(f.x2, f.y2);
          ctx.stroke();
          ctx.restore();
        }
      }

      _drawMoveTarget(ctx, palette) {
        if (!this.moveTarget) return;
        const { x, y } = this.moveTarget;

        ctx.save();
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.translate(x, y);
        ctx.rotate(this.time * 1.4);
        ctx.strokeStyle = palette.roseGold;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-7, -7, 14, 14);
        ctx.restore();
      }

      _drawTrail(ctx, palette) {
        for (const node of this.trail) {
          const t = node.life / node.maxLife;
          ctx.save();
          ctx.translate(node.x, node.y);
          ctx.rotate(node.angle);
          ctx.globalAlpha = t * 0.34;
          ctx.fillStyle = node.polarity === 'amber' ? palette.amber : palette.amethystBright;
          ctx.beginPath();
          ctx.moveTo(14 * t, 0);
          ctx.lineTo(0, 7 * t);
          ctx.lineTo(-10 * t, 0);
          ctx.lineTo(0, -7 * t);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      _drawPulses(ctx, palette) {
        for (const p of this.pulses) {
          const progress = 1 - p.life / p.maxLife;
          const r = p.radius + (p.maxRadius - p.radius) * progress;
          const alpha = (1 - progress) * 0.78;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = p.polarity === 'amber' ? palette.amberBright : palette.amethystBright;
          ctx.lineWidth = p.kind === 'burst' ? 3 * (1 - progress * 0.5) : 1.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1, r), 0, Math.PI * 2);
          ctx.stroke();

          if (p.kind === 'burst') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.strokeStyle = palette.roseGoldLight;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(1, r * 0.72), -0.45, 0.45);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      _drawRotationArc(ctx, palette) {
        if (this.rotationFeedback <= 0.02) return;
        const r = this.config.player.radius + 13;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = Math.min(0.85, this.rotationFeedback);
        ctx.strokeStyle = palette.amberBright;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';

        const span = 1.15;
        ctx.beginPath();
        ctx.arc(0, 0, r, -span / 2, span / 2);
        ctx.stroke();

        // Directional arrowhead on rotation arc
        const tipAngle = (this.rotationDir >= 0 ? 1 : -1) * (span / 2);
        const tx = Math.cos(tipAngle) * r;
        const ty = Math.sin(tipAngle) * r;
        ctx.fillStyle = palette.amberBright;
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      _drawShardBody(ctx, palette, assets = null) {
        const r = this.config.player.radius;
        const isAmber = this.polarity === 'amber';
        const primary = isAmber ? palette.amber : palette.amethystBright;
        const secondary = isAmber ? palette.amberDark : palette.amethystDark;
        const spriteKey = isAmber ? 'sprite.player.amber' : 'sprite.player.amethyst';

        ctx.save();
        ctx.translate(this.x, this.y);

        // Ambient glow under shard
        const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 1.9);
        aura.addColorStop(0, isAmber ? 'rgba(245, 158, 11, 0.34)' : 'rgba(165, 98, 219, 0.36)');
        aura.addColorStop(0.6, 'rgba(222, 156, 154, 0.1)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Outer Rose Gold gimbal ring
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
        ctx.stroke();

        if (assets && assets.isReady(spriteKey)) {
          const size = r * 2.55;
          assets.drawSprite(ctx, spriteKey, 0, 0, size, size, this.angle);
          ctx.restore();
          return;
        }

        // Vector fallback when sprite asset is still loading
        ctx.rotate(this.angle);

        // Upper facet (active polarity) & lower facet (Dark Plum contrast)
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.moveTo(r + 4, 0);
        ctx.lineTo(-r * 0.25, -r * 0.68);
        ctx.lineTo(-r * 0.85, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.moveTo(r + 4, 0);
        ctx.lineTo(-r * 0.85, 0);
        ctx.lineTo(-r * 0.25, r * 0.68);
        ctx.closePath();
        ctx.fill();

        // Rose Gold metallic bevel outline & spine
        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r + 4, 0);
        ctx.lineTo(-r * 0.25, -r * 0.68);
        ctx.lineTo(-r * 0.85, 0);
        ctx.lineTo(-r * 0.25, r * 0.68);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = palette.roseGold;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(r + 4, 0);
        ctx.lineTo(-r * 0.85, 0);
        ctx.stroke();

        // Glowing bimetallic core jewel
        ctx.fillStyle = isAmber ? palette.amberBright : palette.roseGoldLight;
        ctx.beginPath();
        ctx.arc(-2, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    return { PlayerShard: PlayerShard };
  })();
  __M['src/entities/CrystalPayload.js'] = (function () {
    /**
     * Fragile Heart Crystal Payload suspended on a bimetallic balance cradle.
     * Simulates gravity-driven slope sliding, vertical drop/bounce physics,
     * movement detection, balance-state damage prevention, and instability visuals.
     */
    class CrystalPayload {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        const { center } = config.layout;

        this.baseX = center.x;
        this.baseY = center.y - 4;

        // 2D cradle kinematics
        this.offsetX = 0;
        this.vx = 0;
        this.heightOffset = 0;
        this.vyLift = 0;
        this.cradleTilt = 0;

        this.x = this.baseX;
        this.y = this.baseY;
        this.speed = 0;
        this.time = 0;

        // Stability & state flags
        this.stability = 100;
        this.isMoving = false;
        this.isBalanced = true;
        this.isFractured = false;
        this.damageBlocked = true;

        this.impactFlash = 0;
        this.damageCooldown = 0;
        this.justImpacted = false;
        this.justFractured = false;
        this.fractureParticles = [];
      }

      /** Resets stability and cradle physics (used on stage start or reforge). */
      reset() {
        this.offsetX = 0;
        this.vx = 0;
        this.heightOffset = 0;
        this.vyLift = 0;
        this.cradleTilt = 0;
        this.x = this.baseX;
        this.y = this.baseY;
        this.speed = 0;
        this.stability = 100;
        this.isMoving = false;
        this.isBalanced = true;
        this.isFractured = false;
        this.damageBlocked = true;
        this.impactFlash = 0;
        this.damageCooldown = 0;
        this.justImpacted = false;
        this.justFractured = false;
        this.fractureParticles = [];
      }

      /**
       * Runs gravity, beam coupling, movement detection, and stability updates.
       * @param {number} dt
       * @param {{
       *   beam?: import('../gameplay/TiltingBeamSystem.js').TiltingBeamSystem,
       *   actuators?: Array<object>,
       *   player?: import('./PlayerShard.js').PlayerShard,
       *   heatTierId?: string,
       *   externalStabilityDelta?: number,
       *   playerPulsed?: boolean
       * }} state
       * @returns {{
       *   stability: number,
       *   isBalanced: boolean,
       *   isMoving: boolean,
       *   isFractured: boolean,
       *   speed: number
       * }}
       */
      update(dt, state = {}) {
        this.time += dt;
        this.impactFlash = Math.max(0, this.impactFlash - dt * 2.2);
        this.damageCooldown = Math.max(0, this.damageCooldown - dt);
        this.justImpacted = false;
        this.justFractured = false;

        const cCfg = this.config.crystalPayload;
        const {
          beam = null,
          actuators = [],
          player = null,
          heatTierId = 'temperate',
          externalStabilityDelta = 0,
          playerPulsed = false,
        } = state;

        if (this.isFractured) {
          this._updateParticles(dt);
          return this._snapshot();
        }

        // 1. Read live beam tilt directly from TiltingBeamSystem (or fallback to actuator tilt)
        if (beam) {
          this.cradleTilt = beam.angle;
        } else {
          let asymmetricBend = 0;
          for (const act of actuators) {
            const side = Math.sign(act.anchorX - this.baseX);
            asymmetricBend += act.bendAngle * side;
          }
          const targetTilt = Math.max(-0.28, Math.min(0.28, asymmetricBend * 0.14));
          this.cradleTilt += (targetTilt - this.cradleTilt) * Math.min(1, dt * 5);
        }

        // 2. Gravity along tilted curved cradle: a = g * sin(tilt) - g * bowlSlope
        const gravitySlide = cCfg.gravity * Math.sin(this.cradleTilt);
        const bowlSlope = 2 * cCfg.cradleCurve * this.offsetX;
        const restoringForce = -cCfg.gravity * bowlSlope * 0.35;

        let accelX = gravitySlide + restoringForce;

        // 3. Player proximity stabilization & pulse recovery
        if (player) {
          const dist = Math.hypot(player.x - this.x, player.y - this.y);
          if (dist <= cCfg.stabilizeRadius) {
            const proximity = 1 - dist / cCfg.stabilizeRadius;
            accelX += -Math.sign(this.offsetX) * cCfg.stabilizeForce * proximity * (Math.abs(this.offsetX) > 2 ? 1 : 0);
            this.vx *= Math.exp(-3.5 * proximity * dt);

            if (playerPulsed) {
              this.vx *= 0.35;
              this.offsetX *= 0.5;
              this.vyLift = Math.max(this.vyLift, 55);
            }
          }
        }

        // Jolt vertically during critical thermal shocks
        if (externalStabilityDelta < -1.5 && this.heightOffset <= 1) {
          this.vyLift = Math.max(this.vyLift, 110);
        }

        // Integrate horizontal motion
        this.vx += accelX * dt;
        this.vx *= Math.exp(-cCfg.damping * dt);
        this.offsetX += this.vx * dt;

        // 4. Downward vertical gravity & cradle landing bounce
        if (this.heightOffset > 0 || this.vyLift > 0) {
          this.vyLift -= cCfg.gravity * dt;
          this.heightOffset += this.vyLift * dt;

          if (this.heightOffset <= 0) {
            const impactVy = Math.abs(this.vyLift);
            this.heightOffset = 0;

            if (impactVy > 48) {
              this.vyLift = impactVy * cCfg.restitution;
              if (!this._checkBalancedState(cCfg) && impactVy > 135) {
                this._applyStabilityDamage((impactVy - 135) * 0.045);
              }
            } else {
              this.vyLift = 0;
            }
          }
        }

        // 5. Cradle end-stop collision check
        if (Math.abs(this.offsetX) >= cCfg.maxTravel) {
          this.offsetX = Math.sign(this.offsetX) * cCfg.maxTravel;
          const wallImpact = Math.abs(this.vx);
          this.vx = -this.vx * cCfg.restitution;

          if (wallImpact > 28 && this.damageCooldown <= 0) {
            this.damageCooldown = 0.45;
            this._applyStabilityDamage(4.5);
          }
        }

        // Update final 2D world coordinates along the rotating balance beam
        if (beam) {
          const surfacePos = beam.getSurfacePoint(this.offsetX, this.heightOffset);
          this.x = surfacePos.x;
          this.y = surfacePos.y;
        } else {
          const curveDrop = cCfg.cradleCurve * this.offsetX * this.offsetX;
          this.x = this.baseX + this.offsetX * Math.cos(this.cradleTilt);
          this.y = this.baseY + curveDrop + this.offsetX * Math.sin(this.cradleTilt) - this.heightOffset;
        }

        this.speed = Math.hypot(this.vx, this.vyLift);
        this.isMoving = this.speed > 10 || Math.abs(this.offsetX) > 3;
        this.isBalanced = this._checkBalancedState(cCfg);

        // 6. Prevent crystal damage when balanced; track wear when unstable
        if (this.isBalanced) {
          this.damageBlocked = true;
          const safeExternal = heatTierId === 'overheat'
            ? externalStabilityDelta
            : Math.max(0, externalStabilityDelta);
          this.stability = Math.min(100, Math.max(0, this.stability + safeExternal + 1.4 * dt));
        } else {
          this.damageBlocked = false;
          const movementWear = this.speed > 45 ? (this.speed / 130) * 1.9 * dt : 0;
          this.stability = Math.min(
            100,
            Math.max(0, this.stability + externalStabilityDelta - movementWear)
          );
          if (movementWear > 0.01 && Math.random() < dt * 8) {
            this._spawnFractureSparks(1);
          }
        }

        if (this.stability <= 0) {
          this.stability = 0;
          this.isFractured = true;
          this.justFractured = true;
          this._spawnFractureSparks(18);
        }

        this._updateParticles(dt);
        return this._snapshot();
      }

      /**
       * @param {CanvasRenderingContext2D} ctx
       * @param {boolean} [drawOwnCradle=false]
       */
      render(ctx, drawOwnCradle = false) {
        const { palette } = this.config;

        if (drawOwnCradle) {
          this._drawCradleBeam(ctx, palette);
        }
        this._drawCrystalBody(ctx, palette);
        this._drawParticles(ctx, palette);
        this._drawStatusReadout(ctx, palette);
      }

      _checkBalancedState(cCfg) {
        return (
          Math.abs(this.offsetX) <= cCfg.balanceZone &&
          Math.hypot(this.vx, this.vyLift) <= cCfg.balanceMaxSpeed &&
          this.heightOffset <= 3 &&
          Math.abs(this.cradleTilt) <= 0.14
        );
      }

      _applyStabilityDamage(amount) {
        if (this.isBalanced || amount <= 0) return;
        this.stability = Math.max(0, this.stability - amount);
        this.impactFlash = 1;
        this.justImpacted = true;
        this._spawnFractureSparks(6);
      }

      _spawnFractureSparks(count) {
        for (let i = 0; i < count; i += 1) {
          const a = Math.random() * Math.PI * 2;
          const spd = 28 + Math.random() * 68;
          this.fractureParticles.push({
            x: this.x,
            y: this.y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 20,
            life: 0.38 + Math.random() * 0.28,
            maxLife: 0.66,
          });
        }
      }

      _updateParticles(dt) {
        const g = this.config.crystalPayload.gravity * 0.45;
        for (let i = this.fractureParticles.length - 1; i >= 0; i -= 1) {
          const p = this.fractureParticles[i];
          p.vy += g * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          if (p.life <= 0) {
            this.fractureParticles.splice(i, 1);
          }
        }
      }

      _snapshot() {
        return {
          stability: this.stability,
          isBalanced: this.isBalanced,
          isMoving: this.isMoving,
          isFractured: this.isFractured,
          justImpacted: this.justImpacted,
          justFractured: this.justFractured,
          speed: this.speed,
        };
      }

      _drawCradleBeam(ctx, palette) {
        const cCfg = this.config.crystalPayload;
        const span = cCfg.maxTravel + 8;

        ctx.save();
        ctx.translate(this.baseX, this.baseY + 18);
        ctx.rotate(this.cradleTilt);

        // Curved bimetallic balance rail
        ctx.strokeStyle = this.isBalanced
          ? 'rgba(222, 156, 154, 0.55)'
          : 'rgba(251, 191, 36, 0.72)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let ox = -span; ox <= span; ox += 8) {
          const cy = cCfg.cradleCurve * ox * ox;
          if (ox === -span) ctx.moveTo(ox, cy);
          else ctx.lineTo(ox, cy);
        }
        ctx.stroke();

        // Safe balance zone bracket markers
        const bz = cCfg.balanceZone;
        ctx.strokeStyle = this.isBalanced ? palette.amethystBright : 'rgba(222, 156, 154, 0.35)';
        ctx.lineWidth = 1.6;
        for (const sx of [-bz, bz]) {
          ctx.beginPath();
          ctx.moveTo(sx, -5);
          ctx.lineTo(sx, 6);
          ctx.stroke();
        }

        // End-stop bumpers
        ctx.fillStyle = palette.roseGold;
        for (const ex of [-span, span]) {
          const ey = cCfg.cradleCurve * ex * ex;
          ctx.beginPath();
          ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      _drawCrystalBody(ctx, palette) {
        const instability = 1 - this.stability / 100;
        const jitterAmp = this.isFractured
          ? 0
          : (!this.isBalanced ? 1.5 : 0) + instability * 2.8;
        const jx = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;
        const jy = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;

        const r = 17;

        ctx.save();
        ctx.translate(this.x + jx, this.y + jy);

        if (this.isFractured) {
          // Shattered plinth silhouette
          ctx.strokeStyle = palette.amber;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
          return;
        }

        // Instability or balanced protective aura
        const auraR = r * 2.1;
        const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, auraR);
        if (this.impactFlash > 0.1 || !this.isBalanced) {
          aura.addColorStop(0, `rgba(251, 191, 36, ${0.35 + this.impactFlash * 0.35})`);
          aura.addColorStop(0.6, 'rgba(133, 75, 84, 0.24)');
        } else {
          aura.addColorStop(0, 'rgba(165, 98, 219, 0.38)');
          aura.addColorStop(0.6, 'rgba(222, 156, 154, 0.16)');
        }
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Tilt crystal with velocity and cradle slope
        ctx.rotate(this.cradleTilt + this.vx * 0.0012);

        // Faceted Royal Amethyst & Rose Gold payload crystal
        const grad = ctx.createLinearGradient(-r, -r, r, r);
        grad.addColorStop(0, this.impactFlash > 0.2 ? palette.amberBright : palette.amethystBright);
        grad.addColorStop(0.55, palette.amethystDark);
        grad.addColorStop(1, '#12071a');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.25);
        ctx.lineTo(r * 0.82, -r * 0.15);
        ctx.lineTo(r * 0.54, r * 0.95);
        ctx.lineTo(-r * 0.54, r * 0.95);
        ctx.lineTo(-r * 0.82, -r * 0.15);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = !this.isBalanced || this.impactFlash > 0.1
          ? palette.amberBright
          : palette.roseGoldLight;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Progressive fracture lines as stability drops
        if (this.stability < 75) {
          ctx.strokeStyle = palette.amberBright;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(-4, -8);
          ctx.lineTo(2, 0);
          ctx.lineTo(-3, 7);
          if (this.stability < 45) {
            ctx.moveTo(2, 0);
            ctx.lineTo(8, -4);
            ctx.moveTo(0, 4);
            ctx.lineTo(6, 10);
          }
          ctx.stroke();
        }

        ctx.restore();
      }

      _drawParticles(ctx, palette) {
        for (const p of this.fractureParticles) {
          const alpha = Math.max(0, p.life / p.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = palette.amberBright;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2 * alpha + 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      _drawStatusReadout(ctx, palette) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';

        if (this.isFractured) {
          ctx.fillStyle = palette.amberBright;
          ctx.fillText('CRYSTAL FRACTURED — PRESS SPACE / R TO REFORGE', this.baseX, this.baseY + 56);
        } else if (!this.isBalanced) {
          ctx.fillStyle = palette.amberBright;
          ctx.fillText('UNSTABLE — BALANCE BEAM NEAR CORE', this.baseX, this.baseY + 56);
        } else {
          ctx.fillStyle = palette.roseGoldLight;
          ctx.globalAlpha = 0.72;
          ctx.fillText('PAYLOAD BALANCED', this.baseX, this.baseY + 56);
        }

        ctx.restore();
      }
    }

    return { CrystalPayload: CrystalPayload };
  })();
  __M['src/physics/CollisionSystem.js'] = (function () {
    /**
     * Centralized 2D Collision Detection & Response System.
     * Uses AABB broad-phase pre-checks and squared-distance narrow-phase math
     * to avoid unnecessary sqrt/allocations while preventing solid-body overlap.
     */
    class CollisionSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.contactEffects = [];
        this.lastSparkTime = 0;
        this.time = 0;
      }

      /**
       * Fast AABB broad-phase + squared-distance circle overlap test (zero sqrt).
       * @param {number} x1
       * @param {number} y1
       * @param {number} r1
       * @param {number} x2
       * @param {number} y2
       * @param {number} r2
       * @returns {boolean}
       */
      static testCircleCircleSq(x1, y1, r1, x2, y2, r2) {
        const rSum = r1 + r2;
        const dx = x1 - x2;
        if (dx > rSum || dx < -rSum) return false;
        const dy = y1 - y2;
        if (dy > rSum || dy < -rSum) return false;
        return dx * dx + dy * dy <= rSum * rSum;
      }

      /**
       * Computes closest point on line segment AB to point P.
       * @returns {{ x: number, y: number, t: number }}
       */
      static closestPointOnSegment(px, py, ax, ay, bx, by) {
        const abx = bx - ax;
        const aby = by - ay;
        const abLenSq = abx * abx + aby * aby;
        if (abLenSq <= 1e-6) {
          return { x: ax, y: ay, t: 0 };
        }
        const rawT = ((px - ax) * abx + (py - ay) * aby) / abLenSq;
        const t = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
        return {
          x: ax + abx * t,
          y: ay + aby * t,
          t,
        };
      }

      /**
       * Resolves all solid-structure collisions, boundary checks, shard interactions,
       * and crystal-beam interactions for the current frame.
       * @param {number} dt
       * @param {{
       *   player: import('../entities/PlayerShard.js').PlayerShard,
       *   shards: Array<import('../entities/GeometricShard.js').GeometricShard>,
       *   actuators: Array<object>,
       *   beam: import('../gameplay/TiltingBeamSystem.js').TiltingBeamSystem|null,
       *   payload: import('../entities/CrystalPayload.js').CrystalPayload|null
       * }} entities
       * @returns {{
       *   boundaryHits: number,
       *   solidHits: number,
       *   crystalBeamTouching: boolean,
       *   interactingShard: object|null
       * }}
       */
      update(dt, entities) {
        this.time += dt;

        const {
          player,
          shards = [],
          actuators = [],
          barriers = [],
          obstacles = [],
          beam = null,
          payload = null,
        } = entities;
        const summary = {
          boundaryHits: 0,
          solidHits: 0,
          obstacleHits: 0,
          crystalBeamTouching: false,
          interactingShard: null,
        };

        if (player) {
          const playerR = this.config.player.radius;

          // 1. Solid Geometric Shard core collision + proximity interaction detection
          let bestInteractDistSq = 114 * 114;
          for (let i = 0; i < shards.length; i += 1) {
            const shard = shards[i];
            const dx = player.x - shard.x;
            const dy = player.y - shard.y;
            const distSq = dx * dx + dy * dy;

            if (distSq <= bestInteractDistSq) {
              bestInteractDistSq = distSq;
              summary.interactingShard = shard;
            }

            const solidR = shard.radius * 0.72;
            const hit = this._resolveCircleStatic(player, playerR, shard.x, shard.y, solidR, 0.2);
            if (hit) {
              summary.solidHits += 1;
              // Cancel click-to-glide target if pointing directly inside the solid shard
              if (player.moveTarget) {
                const mdx = player.moveTarget.x - shard.x;
                const mdy = player.moveTarget.y - shard.y;
                if (mdx * mdx + mdy * mdy < (playerR + solidR) * (playerR + solidR)) {
                  player.moveTarget = null;
                }
              }
              this._spawnContactEffect(hit.cx, hit.cy, 'roseGold');
            }
          }

          // 2. Solid Bimetallic Anchor Mount collisions
          for (let i = 0; i < actuators.length; i += 1) {
            const act = actuators[i];
            const hit = this._resolveCircleStatic(player, playerR, act.anchorX, act.anchorY, 14, 0.15);
            if (hit) {
              summary.solidHits += 1;
              this._clearBlockedTarget(player, act.anchorX, act.anchorY, playerR + 14);
              this._spawnContactEffect(hit.cx, hit.cy, 'amber');
            }
          }

          // 3. Solid Tilting Balance Beam capsule & Fulcrum collision
          if (beam) {
            const cos = Math.cos(beam.angle);
            const sin = Math.sin(beam.angle);
            const ax = beam.pivotX - beam.halfLength * cos;
            const ay = beam.pivotY - beam.halfLength * sin;
            const bx = beam.pivotX + beam.halfLength * cos;
            const by = beam.pivotY + beam.halfLength * sin;

            const closest = CollisionSystem.closestPointOnSegment(player.x, player.y, ax, ay, bx, by);
            const beamHalfThick = 6;
            const hit = this._resolveCircleStatic(player, playerR, closest.x, closest.y, beamHalfThick, 0.18);
            if (hit) {
              summary.solidHits += 1;
              // Transfer subtle rotational bump impulse to the tilting beam
              const lever = closest.x - beam.pivotX;
              beam.angularVelocity += (lever * hit.ny * 0.0012);
              this._spawnContactEffect(hit.cx, hit.cy, 'roseGold');
            }

            // Solid fulcrum base pedestal
            const fulcrumHit = this._resolveCircleStatic(player, playerR, beam.pivotX, beam.pivotY + 12, 13, 0.15);
            if (fulcrumHit) {
              summary.solidHits += 1;
            }
          }

          // 3b. Solid Split-Lane Divider Barriers
          for (let i = 0; i < barriers.length; i += 1) {
            const b = barriers[i];
            const closest = CollisionSystem.closestPointOnSegment(player.x, player.y, b.x1, b.y1, b.x2, b.y2);
            const hit = this._resolveCircleStatic(player, playerR, closest.x, closest.y, b.halfWidth, 0.2);
            if (hit) {
              summary.solidHits += 1;
              if (player.moveTarget) {
                const targetClosest = CollisionSystem.closestPointOnSegment(
                  player.moveTarget.x,
                  player.moveTarget.y,
                  b.x1,
                  b.y1,
                  b.x2,
                  b.y2
                );
                this._clearBlockedTarget(player, targetClosest.x, targetClosest.y, playerR + b.halfWidth);
              }
              this._spawnContactEffect(hit.cx, hit.cy, 'amethyst');
            }
          }

          // 3c. Moving Mechanical Labyrinth Obstacles (elastic knockback)
          for (let i = 0; i < obstacles.length; i += 1) {
            const obs = obstacles[i];
            const hit = this._resolveCircleStatic(player, playerR, obs.x, obs.y, obs.radius + 2, 0.65);
            if (hit) {
              summary.solidHits += 1;
              summary.obstacleHits += 1;
              player.vx += hit.nx * 145 + obs.vx * 0.35;
              player.vy += hit.ny * 145 + obs.vy * 0.35;
              player.moveTarget = null;
              this._spawnContactEffect(hit.cx, hit.cy, 'amber');
            }
          }

          // 4. Solid PlayerShard vs. CrystalPayload (gentle cushion nudge)
          if (payload && !payload.isFractured) {
            const crystalR = 15;
            const hit = this._resolveCircleStatic(player, playerR, payload.x, payload.y, crystalR, 0.25);
            if (hit) {
              summary.solidHits += 1;
              payload.vx += hit.nx * -48;
              this._spawnContactEffect(hit.cx, hit.cy, 'amethyst');
            }
          }

          // 5. Arena Boundary collision enforcement (always last so player never leaves bounds)
          summary.boundaryHits += this._resolveArenaBoundaries(player, playerR);
        }

        // 6. Crystal Payload & Tilting Beam contact verification
        if (payload && beam && !payload.isFractured) {
          const surface = beam.getSurfacePoint(payload.offsetX, 0);
          const dy = surface.y - payload.y;
          summary.crystalBeamTouching = payload.heightOffset <= 1.5 && Math.abs(dy) <= 4;

          if (payload.y > surface.y && payload.heightOffset <= 0) {
            payload.y = surface.y;
          }
        }

        // Update contact feedback animations
        for (let i = this.contactEffects.length - 1; i >= 0; i -= 1) {
          this.contactEffects[i].life -= dt;
          if (this.contactEffects[i].life <= 0) {
            this.contactEffects.splice(i, 1);
          }
        }

        return summary;
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        const { palette } = this.config;
        for (const fx of this.contactEffects) {
          const progress = 1 - fx.life / fx.maxLife;
          const r = 4 + progress * 16;
          const alpha = (1 - progress) * 0.72;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = fx.tone === 'amber'
            ? palette.amberBright
            : fx.tone === 'amethyst'
              ? palette.amethystBright
              : palette.roseGoldLight;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      _resolveCircleStatic(body, bodyR, obsX, obsY, obsR, restitution = 0.2) {
        const rSum = bodyR + obsR;
        const dx = body.x - obsX;
        if (dx > rSum || dx < -rSum) return null;
        const dy = body.y - obsY;
        if (dy > rSum || dy < -rSum) return null;

        const distSq = dx * dx + dy * dy;
        if (distSq >= rSum * rSum) return null;

        let nx;
        let ny;
        let dist;
        if (distSq <= 1e-6) {
          nx = 0;
          ny = 1;
          dist = 0;
        } else {
          dist = Math.sqrt(distSq);
          nx = dx / dist;
          ny = dy / dist;
        }

        const penetration = rSum - dist;
        body.x += nx * penetration;
        body.y += ny * penetration;

        const vn = body.vx * nx + body.vy * ny;
        if (vn < 0) {
          body.vx -= (1 + restitution) * vn * nx;
          body.vy -= (1 + restitution) * vn * ny;
        }

        return {
          nx,
          ny,
          cx: obsX + nx * obsR,
          cy: obsY + ny * obsR,
        };
      }

      _resolveArenaBoundaries(player, radius) {
        const { arena } = this.config.layout;
        const minX = arena.left + radius;
        const maxX = arena.right - radius;
        const minY = arena.top + radius;
        const maxY = arena.bottom - radius;
        let hits = 0;

        if (player.x < minX) {
          player.x = minX;
          if (player.vx < 0) player.vx = -player.vx * 0.15;
          player.boundaryFlashes.left = 0.4;
          hits += 1;
        } else if (player.x > maxX) {
          player.x = maxX;
          if (player.vx > 0) player.vx = -player.vx * 0.15;
          player.boundaryFlashes.right = 0.4;
          hits += 1;
        }

        if (player.y < minY) {
          player.y = minY;
          if (player.vy < 0) player.vy = -player.vy * 0.15;
          player.boundaryFlashes.top = 0.4;
          hits += 1;
        } else if (player.y > maxY) {
          player.y = maxY;
          if (player.vy > 0) player.vy = -player.vy * 0.15;
          player.boundaryFlashes.bottom = 0.4;
          hits += 1;
        }

        return hits;
      }

      _clearBlockedTarget(player, obsX, obsY, minClearR) {
        if (!player.moveTarget) return;
        const dx = player.moveTarget.x - obsX;
        const dy = player.moveTarget.y - obsY;
        if (dx * dx + dy * dy <= minClearR * minClearR) {
          player.moveTarget = null;
        }
      }

      _spawnContactEffect(x, y, tone) {
        if (this.time - this.lastSparkTime < 0.08) return;
        this.lastSparkTime = this.time;
        this.contactEffects.push({
          x,
          y,
          tone,
          life: 0.26,
          maxLife: 0.26,
        });
      }
    }

    return { CollisionSystem: CollisionSystem };
  })();
  __M['src/gameplay/BimetallicSystem.js'] = (function () {
    /**
     * Computes a 2D circular-arc centerline and dual-layer strip geometry
     * for a bimetallic strip of length L bending by total angle theta.
     */
    function sampleBimetallicArc(
      anchorX,
      anchorY,
      baseAngle,
      length,
      bendAngle,
      segments = 16,
      outPoints = null
    ) {
      const points = Array.isArray(outPoints) && outPoints.length === segments + 1
        ? outPoints
        : Array.from({ length: segments + 1 }, () => ({ x: 0, y: 0, angle: 0 }));

      const nearZero = Math.abs(bendAngle) < 0.0005;

      if (nearZero) {
        const cos = Math.cos(baseAngle);
        const sin = Math.sin(baseAngle);
        for (let i = 0; i <= segments; i += 1) {
          const dist = length * (i / segments);
          const pt = points[i];
          pt.x = anchorX + cos * dist;
          pt.y = anchorY + sin * dist;
          pt.angle = baseAngle;
        }
        return points;
      }

      // Exact circular arc kinematics: R = L / theta, tangent rotates from baseAngle to baseAngle + theta
      const radius = length / bendAngle;
      const normalAngle = baseAngle + Math.PI / 2;
      const centerX = anchorX + Math.cos(normalAngle) * radius;
      const centerY = anchorY + Math.sin(normalAngle) * radius;
      const startAngleFromCenter = baseAngle - Math.PI / 2;

      for (let i = 0; i <= segments; i += 1) {
        const s = i / segments;
        const tangentAngle = baseAngle + bendAngle * s;
        const radialAngle = startAngleFromCenter + bendAngle * s;
        const pt = points[i];
        pt.x = centerX + Math.cos(radialAngle) * radius;
        pt.y = centerY + Math.sin(radialAngle) * radius;
        pt.angle = tangentAngle;
      }

      return points;
    }

    /**
     * Single bend-driven bimetallic mechanical actuator linked to a Symmetry Shard.
     * Simulates differential thermal expansion and second-order spring-damper bending.
     */
    class BimetallicActuator {
      /**
       * @param {{
       *   id: number,
       *   anchorX: number,
       *   anchorY: number,
       *   baseAngle: number,
       *   length: number,
       *   targetTemp: number,
       *   shard: import('../entities/GeometricShard.js').GeometricShard,
       *   physics: object
       * }} options
       */
      constructor(options) {
        this.id = options.id;
        this.anchorX = options.anchorX;
        this.anchorY = options.anchorY;
        this.baseAngle = options.baseAngle;
        this.length = options.length;
        this.targetTemp = options.targetTemp;
        this.targetTierId = options.targetTierId || 'harmonic';
        this.shard = options.shard;
        this.physics = options.physics;

        // Temperature & second-order mechanical bend state
        this.temperature = this.physics.referenceTemp;
        this.localThermalBias = 0;
        this.bendAngle = 0;
        this.bendVelocity = 0;

        // Driven gear & tip kinematics state
        this.gearAngle = 0;
        this.tipX = this.anchorX + Math.cos(this.baseAngle) * this.length;
        this.tipY = this.anchorY + Math.sin(this.baseAngle) * this.length;
        this.tipAngle = this.baseAngle;

        this.contactEngaged = false;
        this.conduitPulsePos = 0;
        this.arcPoints = sampleBimetallicArc(this.anchorX, this.anchorY, this.baseAngle, this.length, 0);
      }

      /**
       * Runs JavaScript thermal expansion & damped harmonic spring physics.
       * @param {number} dt
       * @param {number} globalTemp
       * @param {import('../entities/PlayerShard.js').PlayerShard|null} player
       * @returns {{ tempChangedRate: number, engagedNow: boolean }}
       */
      update(dt, globalTemp, player) {
        const p = this.physics;
        const prevTemp = this.temperature;

        // Local thermal influence when PlayerShard is near this actuator
        if (player) {
          const dist = Math.hypot(player.x - this.tipX, player.y - this.tipY);
          if (dist < 135) {
            const proximity = 1 - dist / 135;
            const polaritySign = player.polarity === 'amber' ? 1 : -1;
            this.localThermalBias += polaritySign * proximity * 26 * dt;
          }
        }

        // Decay local bias gently back toward global sanctuary temperature
        this.localThermalBias *= Math.exp(-0.9 * dt);
        this.localThermalBias = Math.max(-35, Math.min(35, this.localThermalBias));

        const desiredTemp = Math.max(0, Math.min(100, globalTemp + this.localThermalBias));
        this.temperature += (desiredTemp - this.temperature) * Math.min(1, dt * 4.5);

        // Differential thermal expansion curvature: kappa = k * (alphaAmber - alphaRose) * (T - Tref)
        const deltaT = this.temperature - p.referenceTemp;
        const expansionDiff = p.alphaAmber - p.alphaRose;
        const targetBendAngle = Math.max(
          -p.maxBendRad,
          Math.min(p.maxBendRad, p.bendGain * expansionDiff * deltaT)
        );

        // Second-order damped spring dynamics: theta'' = wn^2 * (target - theta) - 2 * zeta * wn * theta'
        const wn = p.naturalFreq;
        const zeta = p.dampingRatio;
        const accel = wn * wn * (targetBendAngle - this.bendAngle) - 2 * zeta * wn * this.bendVelocity;

        this.bendVelocity += accel * dt;
        this.bendAngle += this.bendVelocity * dt;

        // Reuse preallocated arcPoints buffer to avoid per-frame allocations
        this.arcPoints = sampleBimetallicArc(
          this.anchorX,
          this.anchorY,
          this.baseAngle,
          this.length,
          this.bendAngle,
          16,
          this.arcPoints
        );
        const tip = this.arcPoints[this.arcPoints.length - 1];
        this.tipX = tip.x;
        this.tipY = tip.y;
        this.tipAngle = tip.angle;

        // Mechanical gear rotation driven proportionally by bimetallic bend
        this.gearAngle = this.bendAngle * 3.4;

        // Check whether bimetallic tip engages the optimal thermal resonance contact
        const prevEngaged = this.contactEngaged;
        this.contactEngaged = Math.abs(this.temperature - this.targetTemp) <= p.contactWindow;

        if (this.contactEngaged || (this.shard && this.shard.aligned)) {
          this.conduitPulsePos = (this.conduitPulsePos + dt * 1.15) % 1;
        }

        return {
          tempChangedRate: Math.abs(this.temperature - prevTemp) / Math.max(dt, 0.001),
          engagedNow: this.contactEngaged && !prevEngaged,
        };
      }
    }

    /**
     * Coordinates all bend-driven bimetallic mechanisms, mechanical linkages,
     * thermal particles, and real-time connections with Symmetry Shards.
     */
    class BimetallicSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;
        this.globalTemp = config.bimetallic.referenceTemp;
        this.actuators = [];
        this.sparks = [];
        this.lastShardSignature = '';
      }

      /** Clears actuator links and cached shard signature (used on level retry/setup). */
      reset() {
        this.time = 0;
        this.globalTemp = this.config.bimetallic.referenceTemp;
        this.actuators = [];
        this.sparks = [];
        this.lastShardSignature = '';
      }

      /**
       * Rebuilds bimetallic actuators whenever the symmetry shard layout, presets, or latch count changes.
       * @param {Array<import('../entities/GeometricShard.js').GeometricShard>} shards
       * @param {number} [maxActuators=4]
       * @param {Array<{ temp: number, tierId: string }>|null} [customPresets=null]
       * @param {number|null} [contactWindowOverride=null]
       */
      syncWithShards(
        shards,
        maxActuators = 4,
        customPresets = null,
        contactWindowOverride = null,
        advancedBending = false
      ) {
        const activeCount = Math.min(shards.length, Math.max(1, maxActuators));
        const presets = customPresets || [
          { temp: 62, tierId: 'harmonic' },
          { temp: 14, tierId: 'cryo' },
          { temp: 82, tierId: 'surge' },
        ];
        const presetSig = presets.map((p) => `${p.temp}:${p.tierId}`).join(',');
        const win = contactWindowOverride ?? this.config.bimetallic.contactWindow;
        const advFlag = advancedBending ? 1 : 0;

        const signature = `${activeCount}:${win}:${advFlag}:${presetSig}:${shards.length}:${shards
          .map((s) => `${Math.round(s.x)},${Math.round(s.y)}`)
          .join('|')}`;
        if (signature === this.lastShardSignature) return;
        this.lastShardSignature = signature;

        const { arena, center } = this.config.layout;
        const physics = {
          ...this.config.bimetallic,
          contactWindow: win,
          maxBendRad: advancedBending ? 1.22 : this.config.bimetallic.maxBendRad,
        };
        const stripLen = advancedBending ? 84 : 78;
        this.actuators = [];

        for (let i = 0; i < activeCount; i += 1) {
          const shard = shards[i];
          const dx = shard.x - center.x;
          const dy = shard.y - center.y;

          let anchorX;
          let anchorY;
          if (Math.abs(dx) >= Math.abs(dy)) {
            anchorX = dx < 0 ? arena.left + 32 : arena.right - 32;
            anchorY = Math.max(arena.top + 48, Math.min(arena.bottom - 48, shard.y));
          } else {
            anchorX = Math.max(arena.left + 80, Math.min(arena.right - 80, shard.x));
            anchorY = dy < 0 ? arena.top + 28 : arena.bottom - 28;
          }

          const baseAngle = Math.atan2(shard.y - anchorY, shard.x - anchorX);
          const preset = presets[i % presets.length];

          this.actuators.push(
            new BimetallicActuator({
              id: i + 1,
              anchorX,
              anchorY,
              baseAngle,
              length: stripLen,
              targetTemp: preset.temp,
              targetTierId: preset.tierId,
              shard,
              physics,
            })
          );
        }
      }

      /**
       * Updates temperature, mechanical bending physics, linkage animations, and shard couplings.
       */
      update(dt, input, player, shards, externalHeat, options = {}) {
        const {
          maxActuators = 4,
          presets = null,
          contactWindow = null,
          splitLanes = false,
          advancedBending = false,
        } = typeof options === 'number' ? { maxActuators: options } : options;

        this.time += dt;
        this.syncWithShards(shards, maxActuators, presets, contactWindow, advancedBending);

        const p = this.config.bimetallic;
        const centerX = this.config.layout.center.x;
        let heatDelta = 0;

        // Direct manual thermal calibration: Z cools (contracts), X heats (expands)
        if (input.isKeyDown('KeyX')) {
          heatDelta += p.manualHeatRate * dt;
        }
        if (input.isKeyDown('KeyZ')) {
          heatDelta -= p.manualHeatRate * dt;
        }

        // Sync smoothly with external pulse heat while supporting Z/X manual overrides
        this.globalTemp = Math.max(0, Math.min(100, externalHeat + heatDelta));

        let scoreBonus = 0;
        for (let i = 0; i < this.actuators.length; i += 1) {
          const act = this.actuators[i];
          // Split-lane ambient thermal current: Left cools gently, Right warms gently
          const laneDrift = splitLanes
            ? (act.anchorX < centerX ? -10 : 10)
            : 0;

          // Coupled thermal bleed & harmonic flex ripple in advanced bending mode (Level 4+)
          let coupledBleed = 0;
          if (advancedBending && this.actuators.length > 1) {
            const neighbor = this.actuators[(i + 1) % this.actuators.length];
            coupledBleed =
              (neighbor.temperature - p.referenceTemp) * 0.12 +
              Math.sin(this.time * 2.6 + act.id) * 2.2;
          }

          const res = act.update(dt, this.globalTemp + laneDrift + coupledBleed, player);

          if (res.engagedNow) {
            scoreBonus += 75;
            this._spawnThermalSparks(act.tipX, act.tipY, act.temperature >= p.referenceTemp ? 'amber' : 'amethyst', 6);
          } else if (res.tempChangedRate > 12 && Math.random() < dt * 14) {
            this._spawnThermalSparks(act.tipX, act.tipY, act.temperature >= p.referenceTemp ? 'amber' : 'amethyst', 1);
          }

          // Connect mechanical bend directly to shard visual resonance ring
          if (act.shard) {
            if (act.contactEngaged) {
              act.shard.hoverGlow = Math.max(act.shard.hoverGlow, 0.55);
            }
          }
        }

        // Update thermal spark particles
        for (let i = this.sparks.length - 1; i >= 0; i -= 1) {
          const s = this.sparks[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt;
          if (s.life <= 0) {
            this.sparks.splice(i, 1);
          }
        }

        return {
          heatOutput: this.globalTemp,
          scoreBonus,
        };
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        const { palette } = this.config;

        for (const act of this.actuators) {
          this._drawShardConduit(ctx, act, palette);
          this._drawDrivenGearAndLinkage(ctx, act, palette);
          this._drawBimetallicStrip(ctx, act, palette);
          this._drawAnchorAndReadout(ctx, act, palette);
        }

        this._drawThermalSparks(ctx, palette);
      }

      _spawnThermalSparks(x, y, tone, count) {
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 26 + Math.random() * 52;
          this.sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 12,
            life: 0.35 + Math.random() * 0.25,
            maxLife: 0.6,
            tone,
          });
        }
      }

      _drawShardConduit(ctx, act, palette) {
        if (!act.shard) return;
        const { tipX, tipY, shard, contactEngaged } = act;

        ctx.save();
        // Articulated linkage conduit connecting bimetallic tip to its Symmetry Shard
        ctx.strokeStyle = contactEngaged
          ? 'rgba(251, 191, 36, 0.58)'
          : 'rgba(222, 156, 154, 0.22)';
        ctx.lineWidth = contactEngaged ? 2.2 : 1.3;
        ctx.setLineDash(contactEngaged ? [] : [5, 6]);
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(shard.x, shard.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated mechanical pulse packet traveling from actuator to shard
        if (contactEngaged || shard.aligned) {
          const px = tipX + (shard.x - tipX) * act.conduitPulsePos;
          const py = tipY + (shard.y - tipY) * act.conduitPulsePos;
          ctx.fillStyle = contactEngaged ? palette.amberBright : palette.roseGoldLight;
          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      _drawDrivenGearAndLinkage(ctx, act, palette) {
        const { anchorX, anchorY, baseAngle, tipX, tipY, gearAngle, contactEngaged } = act;
        // Place driven mechanical cam gear offset behind anchor along strip axis
        const gearX = anchorX + Math.cos(baseAngle) * 34;
        const gearY = anchorY + Math.sin(baseAngle) * 34;
        const gearR = 16;

        ctx.save();
        ctx.translate(gearX, gearY);
        ctx.rotate(gearAngle);

        // Mini driven escapement gear
        ctx.fillStyle = '#240f2d';
        ctx.strokeStyle = contactEngaged ? palette.amberBright : 'rgba(222, 156, 154, 0.55)';
        ctx.lineWidth = 1.4;
        const teeth = 10;
        ctx.beginPath();
        for (let i = 0; i < teeth; i += 1) {
          const a0 = (i / teeth) * Math.PI * 2;
          const a1 = a0 + (Math.PI / teeth) * 0.55;
          const rOut = gearR + 3.5;
          ctx.lineTo(Math.cos(a0) * gearR, Math.sin(a0) * gearR);
          ctx.lineTo(Math.cos(a0 + 0.08) * rOut, Math.sin(a0 + 0.08) * rOut);
          ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
          ctx.lineTo(Math.cos(a1 + 0.08) * gearR, Math.sin(a1 + 0.08) * gearR);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cam crank pin rotating with the gear
        const crankPinX = Math.cos(0) * (gearR * 0.62);
        const crankPinY = Math.sin(0) * (gearR * 0.62);
        ctx.fillStyle = palette.amber;
        ctx.beginPath();
        ctx.arc(crankPinX, crankPinY, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // World-space crank pin coordinates for articulated push-rod connecting to strip tip
        const worldPinX = gearX + Math.cos(gearAngle) * (gearR * 0.62);
        const worldPinY = gearY + Math.sin(gearAngle) * (gearR * 0.62);

        ctx.save();
        ctx.strokeStyle = 'rgba(243, 208, 202, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(worldPinX, worldPinY);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        ctx.restore();
      }

      _drawBimetallicStrip(ctx, act, palette) {
        const pts = act.arcPoints;
        if (pts.length < 2) return;

        const halfThick = 3.2;
        const refT = this.config.bimetallic.referenceTemp;
        const isHot = act.temperature >= refT;
        const heatNorm = Math.min(1, Math.abs(act.temperature - refT) / 45);

        // Draw bonded dual layers: Amber (high-expansion) and Rose Gold / Amethyst (low-expansion)
        const drawLayerOffset = (offsetSign, color, width) => {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();

          for (let i = 0; i < pts.length; i += 1) {
            const pt = pts[i];
            const nx = Math.cos(pt.angle + Math.PI / 2) * halfThick * offsetSign;
            const ny = Math.sin(pt.angle + Math.PI / 2) * halfThick * offsetSign;
            if (i === 0) ctx.moveTo(pt.x + nx, pt.y + ny);
            else ctx.lineTo(pt.x + nx, pt.y + ny);
          }
          ctx.stroke();
          ctx.restore();
        };

        const amberLayerColor = isHot
          ? `rgba(245, 158, 11, ${0.72 + heatNorm * 0.28})`
          : `rgba(165, 98, 219, ${0.65 + heatNorm * 0.3})`;
        drawLayerOffset(1, amberLayerColor, 3.2);
        drawLayerOffset(-1, palette.roseGold, 3.2);

        // Metallic rivets along centerline seam
        ctx.save();
        ctx.fillStyle = palette.roseGoldLight;
        for (let i = 2; i < pts.length - 1; i += 4) {
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Glowing bimetallic tip jewel
        ctx.save();
        ctx.fillStyle = act.contactEngaged ? palette.amberBright : palette.roseGoldLight;
        ctx.strokeStyle = '#12071a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(act.tipX, act.tipY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      _drawAnchorAndReadout(ctx, act, palette) {
        const { anchorX, anchorY, temperature, targetTemp, bendAngle, contactEngaged } = act;

        ctx.save();
        // Riveted mechanical mount base
        ctx.fillStyle = '#1d0c28';
        ctx.strokeStyle = contactEngaged ? palette.amberBright : palette.roseGold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(anchorX, anchorY, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Mini thermal target arc around anchor
        const targetNorm = targetTemp / 100;
        const currentNorm = temperature / 100;
        const startA = -Math.PI * 0.8;
        const spanA = Math.PI * 1.6;

        ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(anchorX, anchorY, 18, startA, startA + spanA);
        ctx.stroke();

        ctx.strokeStyle = temperature >= this.config.bimetallic.referenceTemp
          ? palette.amberBright
          : palette.amethystBright;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(anchorX, anchorY, 18, startA, startA + spanA * currentNorm);
        ctx.stroke();

        // Target thermal calibration pip
        const pipAngle = startA + spanA * targetNorm;
        ctx.fillStyle = palette.amberBright;
        ctx.beginPath();
        ctx.arc(anchorX + Math.cos(pipAngle) * 18, anchorY + Math.sin(pipAngle) * 18, 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Compact live physics telemetry readout (Temperature & Bend Angle in degrees)
        const bendDeg = Math.round((bendAngle * 180) / Math.PI);
        const sign = bendDeg > 0 ? '+' : '';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = contactEngaged ? palette.amberBright : palette.textMuted;
        ctx.fillText(`${Math.round(temperature)}°  ${sign}${bendDeg}°`, anchorX, anchorY + 23);
        ctx.restore();
      }

      _drawThermalSparks(ctx, palette) {
        for (const s of this.sparks) {
          const alpha = Math.max(0, s.life / s.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.tone === 'amber' ? palette.amberBright : palette.amethystBright;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.2 * alpha + 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    return { sampleBimetallicArc: sampleBimetallicArc, BimetallicSystem: BimetallicSystem };
  })();
  __M['src/gameplay/CircuitLatchSystem.js'] = (function () {
    const { CollisionSystem } = __M['src/physics/CollisionSystem.js'];
    const { sampleBimetallicArc } = __M['src/gameplay/BimetallicSystem.js'];

    /**
     * Single circuit latch connecting a BimetallicActuator's thermal bend socket
     * via an etched circuit path to a Symmetry Shard.
     */
    class CircuitLatch {
      /**
       * @param {{
       *   id: number,
       *   actuator: object,
       *   socketX: number,
       *   socketY: number,
       *   requiredTierId: string,
       *   requiredTierLabel: string,
       *   pathPoints: Array<{ x: number, y: number }>
       * }} options
       */
      constructor(options) {
        this.id = options.id;
        this.actuator = options.actuator;
        this.socketX = options.socketX;
        this.socketY = options.socketY;
        this.socketRadius = 12;
        this.requiredTierId = options.requiredTierId;
        this.requiredTierLabel = options.requiredTierLabel;
        this.pathPoints = options.pathPoints;

        /** @type {'idle'|'charging'|'latched'|'failed'} */
        this.state = 'idle';
        this.chargeProgress = 0;
        this.failTimer = 0;
        this.remainingTime = 0;
        this.maxDuration = 0;
        this.activationBurst = 0;
        this.pulseOffset = 0;
        this.synergyAwarded = false;
        this.faultReason = '';
      }
    }

    /**
     * Manages circuit connection points, chamfered circuit paths, 2D collision detection,
     * heat-threshold-gated latch states (success/failure), activation animations, and shard links.
     */
    class CircuitLatchSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;
        this.latches = [];
        this.sparks = [];
        this.lastActuatorSignature = '';
      }

      /** Clears all latch timers, fault flags, and cached actuator signatures. */
      reset() {
        this.time = 0;
        this.latches = [];
        this.sparks = [];
        this.lastActuatorSignature = '';
      }

      /**
       * Builds socket connection points and chamfered circuit paths for active actuators.
       * @param {Array<object>} actuators
       */
      syncWithActuators(actuators) {
        const signature = `${actuators.length}:${actuators
          .map((a) => `${a.id}:${Math.round(a.anchorX)},${Math.round(a.anchorY)},${a.targetTemp}`)
          .join('|')}`;
        if (signature === this.lastActuatorSignature) return;
        this.lastActuatorSignature = signature;

        const p = this.config.bimetallic;
        const tierMap = new Map(this.config.heatThresholds.tiers.map((t) => [t.id, t]));
        this.latches = [];

        for (const act of actuators) {
          // Exact 2D socket location where the bimetallic tip lands at targetTemp
          const deltaT = act.targetTemp - p.referenceTemp;
          const targetBend = Math.max(
            -p.maxBendRad,
            Math.min(p.maxBendRad, p.bendGain * (p.alphaAmber - p.alphaRose) * deltaT)
          );
          const arc = sampleBimetallicArc(act.anchorX, act.anchorY, act.baseAngle, act.length, targetBend);
          const socketPt = arc[arc.length - 1];

          const shard = act.shard;
          const pathPoints = this._buildCircuitPath(socketPt.x, socketPt.y, shard.x, shard.y);
          const tier = tierMap.get(act.targetTierId);

          this.latches.push(
            new CircuitLatch({
              id: act.id,
              actuator: act,
              socketX: socketPt.x,
              socketY: socketPt.y,
              requiredTierId: act.targetTierId,
              requiredTierLabel: tier ? tier.label : act.targetTierId.toUpperCase(),
              pathPoints,
            })
          );
        }
      }

      /**
       * Performs 2D collision detection, heat threshold validation, state transitions,
       * and shard circuit coupling.
       * @param {number} dt
       * @param {import('../core/Input.js').Input} input
       * @param {import('../entities/PlayerShard.js').PlayerShard} player
       * @param {Array<object>} actuators
       * @param {{ tierId: string, temperature: number }} heatResult
       * @param {number} [latchDuration=0] - Countdown seconds before unlatching (0 = persistent)
       * @returns {{
       *   latchedCount: number,
       *   totalCount: number,
       *   failedCount: number,
       *   scoreDelta: number,
       *   stabilityDelta: number
       * }}
       */
      update(dt, input, player, actuators, heatResult, latchDuration = 0) {
        this.time += dt;
        this.syncWithActuators(actuators);

        const tierMap = new Map(this.config.heatThresholds.tiers.map((t) => [t.id, t]));
        const globalTierId = heatResult ? heatResult.tierId : 'temperate';
        const isOverheat = globalTierId === 'overheat';

        let latchedCount = 0;
        let failedCount = 0;
        let scoreDelta = 0;
        let stabilityDelta = 0;
        const newlyLatched = [];
        const newlyFailed = [];

        for (const latch of this.latches) {
          const act = latch.actuator;
          const shard = act.shard;
          const reqTier = tierMap.get(latch.requiredTierId);

          latch.activationBurst = Math.max(0, latch.activationBurst - dt * 1.7);
          latch.pulseOffset = (latch.pulseOffset + dt * (latch.state === 'latched' ? 1.4 : 0.7)) % 1;

          // 2D Circle-Circle collision checks using broad-phase + squared-distance math
          const tipColliding = CollisionSystem.testCircleCircleSq(
            act.tipX,
            act.tipY,
            7,
            latch.socketX,
            latch.socketY,
            latch.socketRadius
          );

          const playerColliding = player
            ? CollisionSystem.testCircleCircleSq(
              player.x,
              player.y,
              this.config.player.radius,
              latch.socketX,
              latch.socketY,
              latch.socketRadius
            )
            : false;

          // Exact heat threshold membership for this actuator's local temperature
          const temp = act.temperature;
          const inRequiredBand = reqTier
            ? temp >= reqTier.min && (reqTier.max >= 100 ? temp <= 100 : temp < reqTier.max)
            : false;

          if (latch.state === 'failed') {
            latch.failTimer -= dt;
            failedCount += 1;
            if (latch.failTimer <= 0 && !isOverheat) {
              latch.state = 'idle';
              latch.faultReason = '';
            }
            continue;
          }

          // Overheat trips active/charging latches into failure state
          if (isOverheat && (latch.state === 'charging' || latch.state === 'latched' || tipColliding)) {
            this._tripFault(latch, 'OVERLOAD');
            newlyFailed.push(latch);
            failedCount += 1;
            stabilityDelta -= 4;
            continue;
          }

          // Player pulsing on socket with mismatched polarity (Amber on Cryo, or Amethyst on Surge) trips fault
          const wrongPolarity =
            (latch.requiredTierId === 'cryo' && player && player.polarity === 'amber') ||
            (latch.requiredTierId === 'surge' && player && player.polarity === 'amethyst');

          if (playerColliding && input.wasKeyPressed('Space') && wrongPolarity) {
            this._tripFault(latch, 'MISMATCH');
            newlyFailed.push(latch);
            failedCount += 1;
            stabilityDelta -= 3;
            continue;
          }

          if (latch.state === 'latched') {
            // Timed latch countdown for advanced levels (Level 2+)
            if (latchDuration > 0) {
              latch.maxDuration = latchDuration;
              // Refresh timer gently while tip remains held in required threshold
              if (tipColliding && inRequiredBand) {
                latch.remainingTime = latchDuration;
              } else {
                latch.remainingTime -= dt;
              }

              if (latch.remainingTime <= 0) {
                latch.state = 'idle';
                latch.chargeProgress = 0;
                latch.remainingTime = 0;
                continue;
              }
            } else {
              latch.remainingTime = 0;
              latch.maxDuration = 0;
            }

            latchedCount += 1;
            // Connect latched circuit state directly with Symmetry Shard synergy
            if (shard) {
              shard.hoverGlow = Math.max(shard.hoverGlow, 0.45);
              if (shard.aligned && !latch.synergyAwarded) {
                latch.synergyAwarded = true;
                latch.activationBurst = 0.85;
                scoreDelta += 150;
                stabilityDelta += 4;
              }
            }
            continue;
          }

          // Valid connection: bimetallic tip collides with socket at exact required Heat Threshold
          if (tipColliding && inRequiredBand) {
            latch.state = 'charging';
            latch.chargeProgress = Math.min(1, latch.chargeProgress + dt / 0.28);

            if (latch.chargeProgress >= 1) {
              latch.state = 'latched';
              latch.remainingTime = latchDuration > 0 ? latchDuration : 0;
              latch.maxDuration = latchDuration > 0 ? latchDuration : 0;
              latch.activationBurst = 1;
              latchedCount += 1;
              scoreDelta += 200;
              stabilityDelta += 5;
              newlyLatched.push(latch);
              this._spawnCircuitSparks(latch.socketX, latch.socketY, 'amber', 10);
              if (shard) {
                this._spawnCircuitSparks(shard.x, shard.y, 'roseGold', 6);
              }
            }
          } else {
            latch.state = 'idle';
            latch.chargeProgress = Math.max(0, latch.chargeProgress - dt * 2.5);
          }
        }

        // Update circuit sparks
        for (let i = this.sparks.length - 1; i >= 0; i -= 1) {
          const s = this.sparks[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt;
          if (s.life <= 0) {
            this.sparks.splice(i, 1);
          }
        }

        return {
          latchedCount,
          totalCount: this.latches.length,
          failedCount,
          newlyLatched,
          newlyFailed,
          scoreDelta,
          stabilityDelta,
        };
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        const { palette } = this.config;

        for (const latch of this.latches) {
          this._drawCircuitPath(ctx, latch, palette);
          this._drawSocketNode(ctx, latch, palette);
          this._drawActivationAnimation(ctx, latch, palette);
        }

        this._drawSparks(ctx, palette);
      }

      _tripFault(latch, reason) {
        latch.state = 'failed';
        latch.chargeProgress = 0;
        latch.failTimer = 1.35;
        latch.activationBurst = 0.9;
        latch.faultReason = reason;
        this._spawnCircuitSparks(latch.socketX, latch.socketY, 'fault', 10);
      }

      _buildCircuitPath(sx, sy, tx, ty) {
        const dx = tx - sx;
        const dy = ty - sy;
        const midX = sx + dx * 0.45;
        const midY = sy + dy * 0.18;
        const bendX = sx + dx * 0.65;
        const bendY = sy + dy * 0.82;

        return [
          { x: sx, y: sy },
          { x: midX, y: midY },
          { x: bendX, y: bendY },
          { x: tx, y: ty },
        ];
      }

      _drawCircuitPath(ctx, latch, palette) {
        const pts = latch.pathPoints;
        if (pts.length < 2) return;

        const isLatched = latch.state === 'latched';
        const isFailed = latch.state === 'failed';
        const isCharging = latch.state === 'charging';
        const shardAligned = Boolean(latch.actuator.shard && latch.actuator.shard.aligned);

        ctx.save();
        // Dark Plum etched trace channel
        ctx.strokeStyle = 'rgba(18, 7, 26, 0.85)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        this._tracePolyline(ctx, pts);
        ctx.stroke();

        // Inner conductive metallic trace
        if (isFailed) {
          const flicker = 0.45 + 0.55 * Math.abs(Math.sin(this.time * 24));
          ctx.strokeStyle = `rgba(217, 119, 6, ${flicker})`;
          ctx.setLineDash([7, 6]);
          ctx.lineWidth = 2.2;
        } else if (isLatched) {
          ctx.strokeStyle = shardAligned ? palette.amberBright : palette.roseGoldLight;
          ctx.lineWidth = shardAligned ? 2.8 : 2.2;
        } else if (isCharging) {
          ctx.strokeStyle = palette.amber;
          ctx.lineWidth = 2;
        } else {
          ctx.strokeStyle = 'rgba(165, 98, 219, 0.32)';
          ctx.lineWidth = 1.6;
        }

        this._tracePolyline(ctx, pts);
        ctx.stroke();
        ctx.setLineDash([]);

        // Current packet flowing along latched or charging path
        if (isLatched || isCharging) {
          const pos = this._samplePolyline(pts, latch.pulseOffset);
          ctx.fillStyle = palette.amberBright;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, isLatched ? 3.5 : 2.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Etched via pads at intermediate vertices
        for (let i = 1; i < pts.length - 1; i += 1) {
          ctx.fillStyle = isLatched ? palette.amber : '#2b123b';
          ctx.strokeStyle = isLatched ? palette.roseGoldLight : 'rgba(222, 156, 154, 0.4)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      }

      _drawSocketNode(ctx, latch, palette) {
        const { socketX, socketY, socketRadius, state, chargeProgress, requiredTierId, requiredTierLabel } = latch;
        const isLatched = state === 'latched';
        const isFailed = state === 'failed';
        const isCharging = state === 'charging';

        ctx.save();
        ctx.translate(socketX, socketY);

        // Socket housing
        ctx.fillStyle = isLatched ? '#3b1c4d' : '#12071a';
        ctx.strokeStyle = isFailed
          ? palette.amber
          : isLatched
            ? palette.amberBright
            : requiredTierId === 'cryo'
              ? palette.amethystBright
              : palette.roseGold;
        ctx.lineWidth = isLatched ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, socketRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Charging or timed-latch countdown progress ring
        if (isCharging && chargeProgress > 0) {
          ctx.strokeStyle = palette.amberBright;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(0, 0, socketRadius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * chargeProgress);
          ctx.stroke();
        } else if (isLatched && latch.maxDuration > 0 && latch.remainingTime > 0) {
          const ratio = Math.max(0, Math.min(1, latch.remainingTime / latch.maxDuration));
          ctx.strokeStyle = ratio < 0.3 ? palette.amberBright : palette.roseGoldLight;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, socketRadius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
          ctx.stroke();
        }

        // Inner contact diamond
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = isFailed
          ? palette.amberDark
          : isLatched
            ? palette.amberBright
            : 'rgba(222, 156, 154, 0.35)';
        ctx.fillRect(-4, -4, 8, 8);
        ctx.rotate(-Math.PI / 4);

        // Threshold / Status label next to connection point
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        if (isFailed) {
          ctx.fillStyle = palette.amberBright;
          ctx.fillText(latch.faultReason || 'FAULT', 0, -socketRadius - 5);
        } else if (isLatched) {
          ctx.fillStyle = palette.amberBright;
          const timerSuffix = latch.maxDuration > 0 ? ` ${Math.ceil(latch.remainingTime)}s` : '';
          ctx.fillText(`LATCHED${timerSuffix}`, 0, -socketRadius - 5);
        } else {
          ctx.fillStyle = requiredTierId === 'cryo' ? palette.amethystBright : palette.roseGoldLight;
          ctx.fillText(requiredTierLabel, 0, -socketRadius - 5);
        }

        ctx.restore();
      }

      _drawActivationAnimation(ctx, latch, palette) {
        if (latch.activationBurst <= 0) return;

        const progress = 1 - latch.activationBurst;
        const r = latch.socketRadius + progress * 38;
        const isFailed = latch.state === 'failed';

        ctx.save();
        ctx.globalAlpha = latch.activationBurst * 0.85;
        ctx.strokeStyle = isFailed ? palette.amber : palette.amberBright;
        ctx.lineWidth = 2.6 * latch.activationBurst;
        ctx.beginPath();
        ctx.arc(latch.socketX, latch.socketY, r, 0, Math.PI * 2);
        ctx.stroke();

        if (!isFailed) {
          ctx.strokeStyle = palette.roseGoldLight;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(latch.socketX, latch.socketY, r * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      _tracePolyline(ctx, pts) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i += 1) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
      }

      _samplePolyline(pts, t) {
        const segs = pts.length - 1;
        const scaled = Math.max(0, Math.min(segs - 0.0001, t * segs));
        const idx = Math.floor(scaled);
        const localT = scaled - idx;
        const a = pts[idx];
        const b = pts[idx + 1];
        return {
          x: a.x + (b.x - a.x) * localT,
          y: a.y + (b.y - a.y) * localT,
        };
      }

      _spawnCircuitSparks(x, y, tone, count) {
        for (let i = 0; i < count; i += 1) {
          const a = Math.random() * Math.PI * 2;
          const spd = 30 + Math.random() * 68;
          this.sparks.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            life: 0.32 + Math.random() * 0.25,
            maxLife: 0.57,
            tone,
          });
        }
      }

      _drawSparks(ctx, palette) {
        for (const s of this.sparks) {
          const alpha = Math.max(0, s.life / s.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.tone === 'roseGold'
            ? palette.roseGoldLight
            : s.tone === 'fault'
              ? palette.amber
              : palette.amberBright;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.3 * alpha + 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    return { CircuitLatchSystem: CircuitLatchSystem };
  })();
  __M['src/gameplay/HeatThresholdSystem.js'] = (function () {
    /**
     * Manages temperature tracking, exact heat threshold evaluation,
     * hysteresis + dwell + cooldown anti-chatter protection, and heat-based visual effects.
     */
    class HeatThresholdSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       * @param {number} [initialTemp]
       */
      constructor(config, initialTemp = config.bimetallic.referenceTemp) {
        this.config = config;
        this.cfg = config.heatThresholds;
        this.tiers = this.cfg.tiers;

        this.time = 0;
        this.temperature = this._clampTemp(initialTemp);
        this.prevTemperature = this.temperature;
        this.rateOfChange = 0;
        /** @type {'rising'|'falling'|'steady'} */
        this.trend = 'steady';

        this.activeTierIndex = this._findRawTierIndex(this.temperature);
        this.candidateTierIndex = this.activeTierIndex;
        this.candidateDwell = 0;

        /** @type {Record<string, number>} */
        this.lastActivatedAt = {};
        this.activationWaves = [];
        this.banner = null;
      }

      get activeTier() {
        return this.tiers[this.activeTierIndex];
      }

      /** Resets heat state, threshold dwell, cooldowns, and banners on level start/retry. */
      reset(initialTemp = this.config.bimetallic.referenceTemp) {
        this.time = 0;
        this.temperature = this._clampTemp(initialTemp);
        this.prevTemperature = this.temperature;
        this.rateOfChange = 0;
        this.trend = 'steady';
        this.activeTierIndex = this._findRawTierIndex(this.temperature);
        this.candidateTierIndex = this.activeTierIndex;
        this.candidateDwell = 0;
        this.lastActivatedAt = {};
        this.activationWaves = [];
        this.banner = null;
      }

      /**
       * Evaluates updated temperature, prevents invalid/chatter activations via hysteresis
       * and dwell confirmation, and returns gameplay/HUD telemetry.
       * @param {number} dt
       * @param {number} nextTemperature
       * @returns {{
       *   temperature: number,
       *   tierId: string,
       *   tierLabel: string,
       *   trend: 'rising'|'falling'|'steady',
       *   rateOfChange: number,
       *   activatedTier: object|null,
       *   stabilityDelta: number
       * }}
       */
      update(dt, nextTemperature) {
        this.time += dt;
        this.prevTemperature = this.temperature;
        this.temperature = this._clampTemp(nextTemperature);

        const instantRate = dt > 0 ? (this.temperature - this.prevTemperature) / dt : 0;
        this.rateOfChange += (instantRate - this.rateOfChange) * Math.min(1, dt * 8);

        if (this.rateOfChange > 1.5) this.trend = 'rising';
        else if (this.rateOfChange < -1.5) this.trend = 'falling';
        else this.trend = 'steady';

        // Determine candidate tier index respecting hysteresis on downward transitions
        const desiredIndex = this._evaluateWithHysteresis(this.temperature, this.activeTierIndex);
        let activatedTier = null;

        if (desiredIndex !== this.activeTierIndex) {
          if (desiredIndex === this.candidateTierIndex) {
            this.candidateDwell += dt;
          } else {
            this.candidateTierIndex = desiredIndex;
            this.candidateDwell = dt;
          }

          if (this.candidateDwell >= this.cfg.dwellSeconds) {
            const nextTier = this.tiers[desiredIndex];
            const lastTime = this.lastActivatedAt[nextTier.id] ?? -Infinity;

            this.activeTierIndex = desiredIndex;
            this.candidateDwell = 0;

            // Enforce per-threshold cooldown to prevent activation spam
            if (this.time - lastTime >= this.cfg.cooldownSeconds) {
              this.lastActivatedAt[nextTier.id] = this.time;
              activatedTier = nextTier;
              this._triggerActivationVisual(nextTier);
            }
          }
        } else {
          this.candidateTierIndex = this.activeTierIndex;
          this.candidateDwell = 0;
        }

        // Tier-based Crystal Stability effects
        let stabilityDelta = 0;
        const tierId = this.activeTier.id;
        if (tierId === 'overheat') {
          stabilityDelta = -5.5 * dt;
        } else if (tierId === 'harmonic') {
          stabilityDelta = 1.8 * dt;
        }

        // Update activation shockwaves & banner
        for (let i = this.activationWaves.length - 1; i >= 0; i -= 1) {
          const w = this.activationWaves[i];
          w.radius += w.speed * dt;
          w.life -= dt;
          if (w.life <= 0) {
            this.activationWaves.splice(i, 1);
          }
        }

        if (this.banner) {
          this.banner.life -= dt;
          if (this.banner.life <= 0) {
            this.banner = null;
          }
        }

        return {
          temperature: this.temperature,
          tierId,
          tierLabel: this.activeTier.label,
          trend: this.trend,
          rateOfChange: this.rateOfChange,
          activatedTier,
          stabilityDelta,
        };
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        const { width, height, palette, layout } = this.config;
        const tierId = this.activeTier.id;

        // 1. Cryo Royal Amethyst frost glow when cooled below 20%
        if (tierId === 'cryo') {
          const intensity = 0.14 + 0.08 * (1 - this.temperature / 20);
          this._drawEdgeGlow(ctx, width, height, `rgba(165, 98, 219, ${intensity})`);
        }

        // 2. Surge / Overheat Amber edge glow and thermal shimmer waves
        if (tierId === 'surge' || tierId === 'overheat') {
          const ratio = Math.min(1, (this.temperature - 75) / 25);
          const pulse = tierId === 'overheat' ? 0.78 + 0.22 * Math.sin(this.time * 9) : 1;
          const alpha = (0.12 + ratio * 0.18) * pulse;
          this._drawEdgeGlow(ctx, width, height, `rgba(245, 158, 11, ${alpha})`);
          this._drawHeatShimmer(ctx, layout.arena, ratio);
        }

        // 3. Harmonic subtle Amber/Rose Gold ring shimmer
        if (tierId === 'harmonic') {
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 3);
          ctx.save();
          ctx.strokeStyle = `rgba(245, 158, 11, ${0.08 + pulse * 0.07})`;
          ctx.lineWidth = 2;
          ctx.strokeRect(
            layout.arena.left + 2,
            layout.arena.top + 2,
            layout.arena.right - layout.arena.left - 4,
            layout.arena.bottom - layout.arena.top - 4
          );
          ctx.restore();
        }

        // 4. Threshold activation shockwaves
        for (const w of this.activationWaves) {
          const alpha = Math.max(0, w.life / w.maxLife) * 0.65;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = w.tone === 'cryo' ? palette.amethystBright : palette.amberBright;
          ctx.lineWidth = 3 * (w.life / w.maxLife);
          ctx.beginPath();
          ctx.arc(layout.center.x, layout.center.y - 4, w.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 5. Threshold activation notice banner
        if (this.banner) {
          this._drawActivationBanner(ctx, layout.center.x, layout.arena.top + 28, palette);
        }
      }

      _clampTemp(value) {
        if (!Number.isFinite(value)) return this.config.bimetallic.referenceTemp;
        return Math.min(100, Math.max(0, value));
      }

      _findRawTierIndex(temp) {
        for (let i = this.tiers.length - 1; i >= 0; i -= 1) {
          if (temp >= this.tiers[i].min) {
            return i;
          }
        }
        return 0;
      }

      _evaluateWithHysteresis(temp, currentIndex) {
        const h = this.cfg.hysteresis;

        // Step upward immediately once temperature reaches higher tier minimum
        for (let i = this.tiers.length - 1; i > currentIndex; i -= 1) {
          if (temp >= this.tiers[i].min) {
            return i;
          }
        }

        // Step downward only after crossing below current tier's minimum minus hysteresis buffer
        const currentMin = this.tiers[currentIndex].min;
        if (currentIndex > 0 && temp < currentMin - h) {
          for (let i = currentIndex - 1; i >= 0; i -= 1) {
            if (temp >= this.tiers[i].min - h || i === 0) {
              return i;
            }
          }
        }

        return currentIndex;
      }

      _triggerActivationVisual(tier) {
        const labelMap = {
          cryo: 'CRYO CONTRACTION',
          temperate: 'TEMPERATE EQUILIBRIUM',
          harmonic: 'HARMONIC RESONANCE',
          surge: 'THERMAL SURGE',
          overheat: 'CRITICAL OVERHEAT',
        };

        this.activationWaves.push({
          radius: 40,
          speed: 420,
          life: 0.75,
          maxLife: 0.75,
          tone: tier.id === 'cryo' ? 'cryo' : 'amber',
        });

        this.banner = {
          text: labelMap[tier.id] || tier.label,
          tierId: tier.id,
          life: 1.45,
          maxLife: 1.45,
        };
      }

      _drawEdgeGlow(ctx, width, height, edgeColor) {
        ctx.save();
        const grad = ctx.createRadialGradient(
          width / 2,
          height / 2,
          height * 0.34,
          width / 2,
          height / 2,
          width * 0.65
        );
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, edgeColor);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      _drawHeatShimmer(ctx, arena, ratio) {
        ctx.save();
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.07 + ratio * 0.1})`;
        ctx.lineWidth = 1.5;

        for (let i = 0; i < 6; i += 1) {
          const y = arena.top + 36 + i * 82 + Math.sin(this.time * 4 + i) * 6;
          ctx.beginPath();
          for (let x = arena.left + 20; x <= arena.right - 20; x += 48) {
            const wy = y + Math.sin(x * 0.025 + this.time * 6 + i) * 3.5;
            if (x === arena.left + 20) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      _drawActivationBanner(ctx, cx, y, palette) {
        const b = this.banner;
        const alpha = Math.min(1, b.life / (b.maxLife * 0.35));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 13px system-ui, -apple-system, sans-serif';
        ctx.shadowColor = 'rgba(8, 3, 12, 0.92)';
        ctx.shadowBlur = 10;
        ctx.fillStyle = b.tierId === 'cryo' ? palette.amethystBright : palette.amberBright;
        ctx.fillText(b.text, cx, y);
        ctx.restore();
      }
    }

    return { HeatThresholdSystem: HeatThresholdSystem };
  })();
  __M['src/gameplay/LabyrinthObstacles.js'] = (function () {
    /**
     * Moving mechanical obstacles for Level 4 (Bimetallic Labyrinth) and Level 5 (Kaleido Master Vault):
     * oscillating corridor pistons and patrolling clockwork cogs driven by sanctuary heat.
     */
    class LabyrinthObstacles {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.time = 0;
        this.active = false;
        this.masterMode = false;
        this.obstacles = [];
      }

      /**
       * Enables or disables labyrinth/master obstacles for the active level.
       * @param {boolean} enabled
       * @param {boolean} [masterMode=false]
       */
      configure(enabled, masterMode = false) {
        this.active = Boolean(enabled);
        this.masterMode = Boolean(enabled && masterMode);
        this.time = 0;

        if (!this.active) {
          this.obstacles = [];
          return;
        }

        const paceScale = this.masterMode ? 1.15 : 1;
        const { center } = this.config.layout;
        this.obstacles = [
          // Left corridor vertical piston cog
          {
            id: 'left-piston',
            x1: 290,
            y1: 230,
            x2: 290,
            y2: 482,
            x: 290,
            y: 356,
            vx: 0,
            vy: 0,
            radius: 18,
            speed: 1.35,
            phase: 0,
            spin: 0,
            tone: 'amethyst',
          },
          // Right corridor counter-phase vertical piston cog
          {
            id: 'right-piston',
            x1: 990,
            y1: 230,
            x2: 990,
            y2: 482,
            x: 990,
            y: 356,
            vx: 0,
            vy: 0,
            radius: 18,
            speed: 1.35,
            phase: Math.PI,
            spin: 0,
            tone: 'amber',
          },
          // Upper-left corridor horizontal sweeper gear
          {
            id: 'upper-sweeper',
            x1: 482,
            y1: 142,
            x2: 602,
            y2: 142,
            x: 542,
            y: 142,
            vx: 0,
            vy: 0,
            radius: 15,
            speed: 1.75,
            phase: 0.7,
            spin: 0,
            tone: 'roseGold',
          },
          // Lower-right corridor horizontal sweeper gear
          {
            id: 'lower-sweeper',
            x1: 678,
            y1: 570,
            x2: 798,
            y2: 570,
            x: 738,
            y: 570,
            vx: 0,
            vy: 0,
            radius: 15,
            speed: 1.75 * paceScale,
            phase: 2.3,
            spin: 0,
            tone: 'roseGold',
          },
        ];

        if (this.masterMode) {
          for (const obs of this.obstacles) {
            if (obs.id === 'left-piston' || obs.id === 'right-piston' || obs.id === 'upper-sweeper') {
              obs.speed *= paceScale;
            }
          }
          this.obstacles.push(
            {
              id: 'master-upper-sentinel',
              x1: 760,
              y1: 142,
              x2: 900,
              y2: 142,
              x: 830,
              y: 142,
              vx: 0,
              vy: 0,
              radius: 15,
              speed: 1.95,
              phase: 1.1,
              spin: 0,
              tone: 'amber',
            },
            {
              id: 'master-lower-sentinel',
              x1: 380,
              y1: 570,
              x2: 520,
              y2: 570,
              x: 450,
              y: 570,
              vx: 0,
              vy: 0,
              radius: 15,
              speed: 1.95,
              phase: 3.6,
              spin: 0,
              tone: 'amethyst',
            }
          );
        }

        // Unused center reference check avoided cleanly
        void center;
      }

      /**
       * Advances obstacle positions smoothly along their tracks, accelerated by thermal energy.
       * @param {number} dt
       * @param {number} [temperature=32]
       */
      update(dt, temperature = 32) {
        if (!this.active) return;

        const heatFactor = 1 + Math.max(0, Math.min(100, temperature)) * 0.0035;
        this.time += dt * heatFactor;

        for (const obs of this.obstacles) {
          const prevX = obs.x;
          const prevY = obs.y;
          const t = 0.5 + 0.5 * Math.sin(this.time * obs.speed + obs.phase);

          obs.x = obs.x1 + (obs.x2 - obs.x1) * t;
          obs.y = obs.y1 + (obs.y2 - obs.y1) * t;
          obs.vx = dt > 0 ? (obs.x - prevX) / dt : 0;
          obs.vy = dt > 0 ? (obs.y - prevY) / dt : 0;
          obs.spin += dt * obs.speed * 2.2 * heatFactor * (obs.tone === 'amber' ? 1 : -1);
        }
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        if (!this.active) return;
        const { palette } = this.config;

        for (const obs of this.obstacles) {
          this._drawTrack(ctx, obs);
          this._drawMovingCog(ctx, obs, palette);
        }
      }

      _drawTrack(ctx, obs) {
        ctx.save();
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.25)';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(obs.x1, obs.y1);
        ctx.lineTo(obs.x2, obs.y2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(18, 7, 26, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(obs.x1, obs.y1);
        ctx.lineTo(obs.x2, obs.y2);
        ctx.stroke();

        // Track end bumpers
        ctx.fillStyle = 'rgba(222, 156, 154, 0.45)';
        for (const [bx, by] of [[obs.x1, obs.y1], [obs.x2, obs.y2]]) {
          ctx.beginPath();
          ctx.arc(bx, by, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      _drawMovingCog(ctx, obs, palette) {
        const r = obs.radius;
        const teeth = 8;
        const accent = obs.tone === 'amber'
          ? palette.amberBright
          : obs.tone === 'amethyst'
            ? palette.amethystBright
            : palette.roseGoldLight;

        ctx.save();
        ctx.translate(obs.x, obs.y);
        ctx.rotate(obs.spin);

        ctx.fillStyle = '#1d0c28';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < teeth; i += 1) {
          const a0 = (i / teeth) * Math.PI * 2;
          const a1 = a0 + (Math.PI / teeth) * 0.55;
          const rOut = r + 3.5;
          ctx.lineTo(Math.cos(a0) * (r - 1), Math.sin(a0) * (r - 1));
          ctx.lineTo(Math.cos(a0 + 0.08) * rOut, Math.sin(a0 + 0.08) * rOut);
          ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
          ctx.lineTo(Math.cos(a1 + 0.08) * (r - 1), Math.sin(a1 + 0.08) * (r - 1));
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner hub
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    return { LabyrinthObstacles: LabyrinthObstacles };
  })();
  __M['src/gameplay/LevelManager.js'] = (function () {
    /**
     * Defines level configurations:
     * - Level 1: Tutorial Vault
     * - Level 2: Dual Target Vault
     * - Level 3: Fractured Symmetry
     * - Level 4: Bimetallic Labyrinth
     * Evaluates all level completion conditions and drives guided objectives.
     */
    class LevelManager {
      constructor() {
        this.currentLevel = 1;
        this.maxCampaignLevel = 5;
        this.completed = false;
        this.completionTimer = 0;
      }

      /**
       * Returns configuration for the requested level.
       * @param {number} level
       */
      getLevelSpec(level) {
        if (level === 1) {
          return {
            level: 1,
            name: 'Tutorial Vault',
            subtitle: 'Awaken the Bimetallic Sanctuary',
            completionMessage:
              'The Tutorial Vault resonates in harmony. Prepare for split-lane thermal mastery in the Dual Target Vault.',
            axisCount: 1,
            shardCount: 2,
            shardStepAngle: Math.PI / 4,
            latchCount: 1,
            splitLanes: false,
            hasLabyrinth: false,
            advancedBending: false,
            latchDuration: 0,
            contactWindow: 9,
            ambientDriftRate: 0.32,
            beamTorqueScale: 1,
            minStabilityRequired: 0,
            latchPresets: [{ temp: 62, tierId: 'harmonic' }],
            isTutorial: true,
            isFinalLevel: false,
            completionBonus: 750,
          };
        }

        if (level === 2) {
          return {
            level: 2,
            name: 'Dual Target Vault',
            subtitle: 'Split-Lane Thermal Calibration',
            completionMessage:
              'Both opposing thermal lanes stabilized! Enter Fractured Symmetry to master all three thermal thresholds.',
            axisCount: 2,
            shardCount: 4,
            shardStepAngle: Math.PI / 4,
            latchCount: 2,
            splitLanes: true,
            hasLabyrinth: false,
            advancedBending: false,
            latchDuration: 16,
            contactWindow: 6,
            ambientDriftRate: 0.52,
            beamTorqueScale: 1.25,
            minStabilityRequired: 0,
            latchPresets: [
              { temp: 14, tierId: 'cryo' },
              { temp: 82, tierId: 'surge' },
            ],
            isTutorial: false,
            isFinalLevel: false,
            completionBonus: 1200,
          };
        }

        if (level === 3) {
          return {
            level: 3,
            name: 'Fractured Symmetry',
            subtitle: 'Tri-Threshold Shard Nexus',
            completionMessage:
              'Fractured Symmetry restored! Descend into the Bimetallic Labyrinth for the final mechanical trial.',
            axisCount: 3,
            shardCount: 6,
            shardStepAngle: Math.PI / 6,
            latchCount: 3,
            splitLanes: true,
            hasLabyrinth: false,
            advancedBending: false,
            latchDuration: 13,
            contactWindow: 5,
            ambientDriftRate: 0.65,
            beamTorqueScale: 1.45,
            minStabilityRequired: 60,
            latchPresets: [
              { temp: 14, tierId: 'cryo' },
              { temp: 82, tierId: 'surge' },
              { temp: 62, tierId: 'harmonic' },
            ],
            isTutorial: false,
            isFinalLevel: false,
            completionBonus: 1800,
          };
        }

        if (level === 4) {
          return {
            level,
            name: 'Bimetallic Labyrinth',
            subtitle: 'Coupled Thermal & Mechanical Gauntlet',
            completionMessage:
              'Bimetallic Labyrinth conquered! Only the Kaleido Master Vault remains before the Sanctuary is restored.',
            axisCount: 4,
            shardCount: 6,
            shardStepAngle: Math.PI / 6,
            latchCount: 4,
            splitLanes: true,
            hasLabyrinth: true,
            hasMasterVault: false,
            advancedBending: true,
            latchDuration: 14,
            contactWindow: 4.5,
            ambientDriftRate: 0.72,
            beamTorqueScale: 1.65,
            minStabilityRequired: 70,
            latchPresets: [
              { temp: 14, tierId: 'cryo' },
              { temp: 82, tierId: 'surge' },
              { temp: 14, tierId: 'cryo' },
              { temp: 62, tierId: 'harmonic' },
            ],
            isTutorial: false,
            isFinalLevel: false,
            completionBonus: 2500,
          };
        }

        return {
          level,
          name: level === 5 ? 'Kaleido Master Vault' : `Master Vault ${level}`,
          subtitle: 'Apex Bimetallic Mastery',
          completionMessage:
            'Kaleido Master Vault conquered! All five bimetallic sanctums hum in eternal Rose Gold & Amber symmetry.',
          axisCount: 4,
          shardCount: 8,
          shardStepAngle: Math.PI / 6,
          latchCount: 4,
          splitLanes: true,
          hasLabyrinth: true,
          hasMasterVault: true,
          advancedBending: true,
          latchDuration: Math.max(9, 16 - level), // 11s on Level 5
          contactWindow: 4, // Apex thermal lock window
          ambientDriftRate: 0.78,
          beamTorqueScale: 1.85,
          minStabilityRequired: 80,
          latchPresets: [
            { temp: 14, tierId: 'cryo' },
            { temp: 82, tierId: 'surge' },
            { temp: 62, tierId: 'harmonic' },
            { temp: 82, tierId: 'surge' },
          ],
          isTutorial: false,
          isFinalLevel: level >= this.maxCampaignLevel,
          completionBonus: 3500 + (level - 5) * 600,
        };
      }

      startLevel(level) {
        this.currentLevel = level;
        this.completed = false;
        this.completionTimer = 0;
        return this.getLevelSpec(level);
      }

      /**
       * Evaluates whether all completion requirements for the active level are satisfied.
       */
      evaluate(dt, state) {
        const spec = this.getLevelSpec(this.currentLevel);

        const shardsDone = state.totalShards > 0 && state.alignedCount >= state.totalShards;
        const latchesDone = state.totalLatches > 0 && state.latchedCount >= state.totalLatches;
        const stabilityOk = (state.stability ?? 100) >= spec.minStabilityRequired;
        const crystalDone = Boolean(state.isCrystalBalanced) && !state.isCrystalFractured && stabilityOk;

        let steps = [];
        if (spec.isTutorial) {
          steps = [
            {
              id: 'shards',
              label: `Align Vault Prisms (${state.alignedCount}/${state.totalShards}) — Click or press Q/E nearby`,
              done: shardsDone,
              active: !shardsDone,
            },
            {
              id: 'latch',
              label: `Heat to HARMONIC (50–75%) with X to lock Primary Latch (${state.latchedCount}/${state.totalLatches})`,
              done: latchesDone,
              active: shardsDone && !latchesDone,
            },
            {
              id: 'balance',
              label: 'Keep Heart Crystal BALANCED on the tilting beam',
              done: crystalDone,
              active: shardsDone && latchesDone && !crystalDone,
            },
          ];
        } else if (spec.level === 2) {
          steps = [
            {
              id: 'shards',
              label: `Split-Lane Prisms (${state.alignedCount}/${state.totalShards}) — Cross central fulcrum gate`,
              done: shardsDone,
              active: !shardsDone,
            },
            {
              id: 'latch',
              label: `Dual Timed Latches (${state.latchedCount}/${state.totalLatches}) — Left: CRYO (<20°) | Right: SURGE (75–90°)`,
              done: latchesDone,
              active: shardsDone && !latchesDone,
            },
            {
              id: 'balance',
              label: 'Maintain Heart Crystal Balance against dual-lane torque',
              done: crystalDone,
              active: shardsDone && latchesDone && !crystalDone,
            },
          ];
        } else if (spec.level === 3) {
          steps = [
            {
              id: 'shards',
              label: `Fractured 30° Prisms (${state.alignedCount}/${state.totalShards}) — Precision split-lane alignment`,
              done: shardsDone,
              active: !shardsDone,
            },
            {
              id: 'latch',
              label: `Tri-Threshold Latches (${state.latchedCount}/${state.totalLatches}, ${spec.latchDuration}s) — CRYO, SURGE & HARMONIC`,
              done: latchesDone,
              active: shardsDone && !latchesDone,
            },
            {
              id: 'balance',
              label: `Balance Heart Crystal at ≥${spec.minStabilityRequired}% Stability under high torque`,
              done: crystalDone,
              active: shardsDone && latchesDone && !crystalDone,
            },
          ];
        } else if (spec.level === 4) {
          steps = [
            {
              id: 'shards',
              label: `Labyrinth Prisms (${state.alignedCount}/${state.totalShards}) — Alternating 30° symmetry`,
              done: shardsDone,
              active: !shardsDone,
            },
            {
              id: 'latch',
              label: `4 Heat-Sensitive Circuits (${state.latchedCount}/${state.totalLatches}, ${spec.latchDuration}s) — Coupled strips`,
              done: latchesDone,
              active: shardsDone && !latchesDone,
            },
            {
              id: 'balance',
              label: `Evade Clockwork Gears & hold ≥${spec.minStabilityRequired}% Balanced Crystal`,
              done: crystalDone,
              active: shardsDone && latchesDone && !crystalDone,
            },
          ];
        } else {
          steps = [
            {
              id: 'shards',
              label: `Master 8-Prism Array (${state.alignedCount}/${state.totalShards}) — Orthogonal & opposing 30° alignments`,
              done: shardsDone,
              active: !shardsDone,
            },
            {
              id: 'latch',
              label: `Apex Timed Latches (${state.latchedCount}/${state.totalLatches}, ${spec.latchDuration}s / ±${spec.contactWindow}°) — CRYO, SURGE & HARMONIC`,
              done: latchesDone,
              active: shardsDone && !latchesDone,
            },
            {
              id: 'balance',
              label: `Master Sweepers & hold ≥${spec.minStabilityRequired}% Balanced Crystal stability`,
              done: crystalDone,
              active: shardsDone && latchesDone && !crystalDone,
            },
          ];
        }

        const allConditionsMet = shardsDone && latchesDone && crystalDone;
        let justCompleted = false;

        if (!this.completed) {
          if (allConditionsMet) {
            this.completionTimer += dt;
            if (this.completionTimer >= 0.45) {
              this.completed = true;
              justCompleted = true;
            }
          } else {
            this.completionTimer = Math.max(0, this.completionTimer - dt * 2);
          }
        }

        const objectiveText = `${spec.name} • Prisms ${state.alignedCount}/${state.totalShards} • Latches ${state.latchedCount}/${state.totalLatches}`;

        return {
          spec,
          steps,
          allConditionsMet,
          justCompleted,
          objectiveText,
        };
      }
    }

    return { LevelManager: LevelManager };
  })();
  __M['src/gameplay/SymmetrySystem.js'] = (function () {
    const { GeometricShard } = __M['src/entities/GeometricShard.js'];

    const SHAPES = ['diamond', 'hexPrism', 'triBlade', 'octaStar'];

    /**
     * Manages kaleidoscopic symmetry axes, multiple geometric shards,
     * alignment detection, interaction mechanics, and harmony feedback.
     */
    class SymmetrySystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        this.center = {
          x: config.layout.center.x,
          y: config.layout.center.y - 4,
        };

        this.level = 1;
        this.time = 0;
        this.axes = [];
        this.shards = [];

        this.hoveredShard = null;
        this.linkedShard = null;

        this.harmonyActive = false;
        this.harmonyTimer = 0;
        this.harmonyWaveRadius = 0;
        this.fullShardBonusAwarded = false;
        this.floatingNotices = [];

        this.loadLevel(1);
      }

      /**
       * Generates symmetry axes and geometric shards for the given level.
       * @param {number} level
       * @param {{ axisCount?: number, shardCount?: number }} [spec]
       */
      loadLevel(level, spec = null) {
        this.level = level;
        this.harmonyActive = false;
        this.harmonyTimer = 0;
        this.harmonyWaveRadius = 0;
        this.fullShardBonusAwarded = false;

        const axisCount = spec?.axisCount ?? (level === 1 ? 1 : level === 2 ? 2 : 3);
        this.axes = [];
        for (let i = 0; i < axisCount; i += 1) {
          this.axes.push((i * Math.PI) / axisCount);
        }

        const shardCount = spec?.shardCount ?? Math.min(6, 1 + level);
        const stepAngle = spec?.shardStepAngle ?? Math.PI / 4;
        const orbitRx = level === 1 ? 230 : shardCount >= 8 ? 276 : shardCount >= 6 ? 268 : 256;
        const orbitRy = level === 1 ? 142 : shardCount >= 8 ? 165 : shardCount >= 6 ? 168 : 156;

        const offsetsPool = level === 1
          ? [-1, 2]
          : spec?.hasMasterVault
            ? [-5, 5, -4, 4, -5, 3, -3, 5]
            : spec?.hasLabyrinth
              ? [-5, 4, -4, 5, -3, 3]
              : shardCount >= 6
                ? [-4, 3, -3, 4, -2, 2]
                : [-3, 2, -2, 3, -1, 1];
        this.shards = [];

        for (let i = 0; i < shardCount; i += 1) {
          // Place shards symmetrically across split lanes
          let baseTheta;
          if (shardCount === 2) {
            baseTheta = [Math.PI, 0][i];
          } else if (shardCount === 4) {
            baseTheta = [Math.PI * 0.78, Math.PI * 0.22, -Math.PI * 0.22, -Math.PI * 0.78][i];
          } else if (shardCount === 6) {
            baseTheta = [
              Math.PI * 0.78,
              Math.PI * 0.22,
              -Math.PI * 0.78,
              -Math.PI * 0.22,
              Math.PI,
              0,
            ][i];
          } else if (shardCount === 8) {
            baseTheta = [
              Math.PI * 0.76,
              Math.PI * 0.24,
              -Math.PI * 0.76,
              -Math.PI * 0.24,
              Math.PI * 0.92,
              Math.PI * 0.08,
              -Math.PI * 0.92,
              -Math.PI * 0.08,
            ][i];
          } else {
            baseTheta = (i / shardCount) * Math.PI * 2 - Math.PI / 2;
          }

          const x = this.center.x + Math.cos(baseTheta) * orbitRx;
          const y = this.center.y + Math.sin(baseTheta) * orbitRy;

          // Master Vault (Level 5) mixes inward, outward, and orthogonal angles;
          // Labyrinth (Level 4) alternates inward/outward; Level 3 flips mid-lane outward
          const inwardAngle = Math.atan2(this.center.y - y, this.center.x - x);
          let targetAngle = inwardAngle;
          if (spec?.hasMasterVault) {
            if (i % 3 === 1) {
              targetAngle = inwardAngle + Math.PI;
            } else if (i % 3 === 2) {
              targetAngle = inwardAngle + (i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2);
            }
          } else {
            const flipOutward = spec?.hasLabyrinth ? (i % 2 === 1) : (shardCount >= 6 && i >= 4);
            targetAngle = flipOutward ? inwardAngle + Math.PI : inwardAngle;
          }
          const offsetSteps = level === 1
            ? offsetsPool[i % offsetsPool.length]
            : offsetsPool[(i + level) % offsetsPool.length];

          this.shards.push(
            new GeometricShard({
              id: i + 1,
              x,
              y,
              shape: SHAPES[(i + level - 1) % SHAPES.length],
              polarity: i % 2 === 0 ? 'amber' : 'amethyst',
              targetAngle,
              initialOffsetSteps: offsetSteps,
              stepAngle,
              radius: 30,
            })
          );
        }
      }

      /** Triggers the celebratory full-sanctuary harmony wave upon level completion. */
      triggerHarmonyBurst() {
        this.harmonyActive = true;
        this.harmonyTimer = 1.6;
        this.harmonyWaveRadius = 24;
        this._spawnNotice(this.center.x, this.center.y - 68, 'VAULT HARMONIZED!', 'amber');
      }

      /**
       * Processes mouse and PlayerShard interactions, then updates alignment state.
       * @param {number} dt
       * @param {import('../core/Input.js').Input} input
       * @param {import('../entities/PlayerShard.js').PlayerShard} player
       * @returns {{
       *   consumedLeftClick: boolean,
       *   consumedRightClick: boolean,
       *   consumedWheel: boolean,
       *   consumedKeysQE: boolean,
       *   scoreDelta: number,
       *   stabilityDelta: number,
       *   heatDelta: number,
       *   alignedCount: number,
       *   totalCount: number,
       *   levelCompleted: boolean
       * }}
       */
      update(dt, input, player) {
        this.time += dt;

        const result = {
          consumedLeftClick: false,
          consumedRightClick: false,
          consumedWheel: false,
          consumedKeysQE: false,
          rotatedShards: [],
          alignedShards: [],
          scoreDelta: 0,
          stabilityDelta: 0,
          heatDelta: 0,
          alignedCount: 0,
          totalCount: this.shards.length,
          levelCompleted: false,
        };

        // Update floating feedback notices
        for (let i = this.floatingNotices.length - 1; i >= 0; i -= 1) {
          const n = this.floatingNotices[i];
          n.y -= 28 * dt;
          n.life -= dt;
          if (n.life <= 0) {
            this.floatingNotices.splice(i, 1);
          }
        }

        // Advance expanding harmony wave animation when triggered by LevelManager
        if (this.harmonyActive) {
          this.harmonyTimer = Math.max(0, this.harmonyTimer - dt);
          this.harmonyWaveRadius += 540 * dt;
          if (this.harmonyTimer <= 0) {
            this.harmonyActive = false;
          }
        }

        // 1. Identify hovered shard & nearest linked shard to PlayerShard
        this.hoveredShard = this._findHoveredShard(input.pointer);
        this.linkedShard = this._findLinkedShard(player);

        for (const shard of this.shards) {
          shard.hovered = shard === this.hoveredShard;
          shard.linked = shard === this.linkedShard;
        }

        // 2. Mouse interaction directly on hovered shard
        if (this.hoveredShard && input.pointer.inside) {
          if (input.pointer.justPressed) {
            this.hoveredShard.rotateBySteps(1);
            result.consumedLeftClick = true;
            result.rotatedShards.push(this.hoveredShard);
            result.heatDelta += 4;
          }
          if (input.pointer.rightJustPressed) {
            this.hoveredShard.rotateBySteps(-1);
            result.consumedRightClick = true;
            result.rotatedShards.push(this.hoveredShard);
            result.heatDelta += 4;
          }

          const wheelSteps = input.consumeWheelSteps();
          if (wheelSteps !== 0) {
            this.hoveredShard.rotateBySteps(wheelSteps);
            result.consumedWheel = true;
            result.rotatedShards.push(this.hoveredShard);
            result.heatDelta += 3;
          }
        }

        // 3. PlayerShard proximity interaction (Space / Q / E)
        if (this.linkedShard) {
          if (input.isKeyDown('KeyQ') || input.isKeyDown('KeyE')) {
            result.consumedKeysQE = true;
          }
          if (input.wasKeyPressed('Space')) {
            this.linkedShard.rotateBySteps(1);
            result.rotatedShards.push(this.linkedShard);
            result.heatDelta += 6;
          }
          if (input.wasKeyPressed('KeyE')) {
            this.linkedShard.rotateBySteps(1);
            result.rotatedShards.push(this.linkedShard);
            result.heatDelta += 4;
          } else if (input.wasKeyPressed('KeyQ')) {
            this.linkedShard.rotateBySteps(-1);
            result.rotatedShards.push(this.linkedShard);
            result.heatDelta += 4;
          }
        }

        // 4. Update all shards and detect alignment transitions
        let alignedCount = 0;
        for (const shard of this.shards) {
          const status = shard.update(dt);
          if (shard.aligned) {
            alignedCount += 1;
          }
          if (status.justAligned) {
            result.alignedShards.push(shard);
            if (!shard.scored) {
              shard.scored = true;
              result.scoreDelta += 250;
              this._spawnNotice(shard.x, shard.y - 42, '+250 ALIGNED', 'amber');
            } else {
              this._spawnNotice(shard.x, shard.y - 42, 'ALIGNED', 'roseGold');
            }
            result.stabilityDelta += 6;
          }
        }

        result.alignedCount = alignedCount;

        // 5. Award one-time full shard-set alignment bonus (level advancement is gated by LevelManager)
        if (alignedCount === this.shards.length && this.shards.length > 0 && !this.fullShardBonusAwarded) {
          this.fullShardBonusAwarded = true;
          result.scoreDelta += 300;
          result.stabilityDelta += 8;
          this._spawnNotice(this.center.x, this.center.y - 54, 'PRISMS ALIGNED +300', 'amber');
        }

        return result;
      }

      /**
       * Renders symmetry axes, harmonic beams, shards, proximity tether, and feedback notices.
       * @param {CanvasRenderingContext2D} ctx
       * @param {import('../entities/PlayerShard.js').PlayerShard} player
       * @param {import('../assets/AssetManager.js').AssetManager} [assets]
       */
      render(ctx, player, assets = null) {
        const { palette } = this.config;

        this._drawSymmetryAxes(ctx, palette);
        this._drawHarmonicBeams(ctx, palette);
        this._drawSanctuaryCore(ctx, palette, assets);
        this._drawPlayerTether(ctx, player, palette);

        for (const shard of this.shards) {
          shard.render(ctx, palette, assets);
        }

        this._drawHarmonyWave(ctx, palette);
        this._drawFloatingNotices(ctx, palette);
      }

      _findHoveredShard(pointer) {
        if (!pointer.inside) return null;
        for (const shard of this.shards) {
          const hitR = shard.radius + 18;
          const dx = pointer.x - shard.x;
          if (dx > hitR || dx < -hitR) continue;
          const dy = pointer.y - shard.y;
          if (dy > hitR || dy < -hitR) continue;
          if (dx * dx + dy * dy <= hitR * hitR) {
            return shard;
          }
        }
        return null;
      }

      _findLinkedShard(player) {
        if (!player) return null;
        const maxDist = 114;
        let closest = null;
        let bestDistSq = maxDist * maxDist;

        for (const shard of this.shards) {
          const dx = player.x - shard.x;
          if (dx > maxDist || dx < -maxDist) continue;
          const dy = player.y - shard.y;
          if (dy > maxDist || dy < -maxDist) continue;
          const distSq = dx * dx + dy * dy;
          if (distSq <= bestDistSq) {
            bestDistSq = distSq;
            closest = shard;
          }
        }
        return closest;
      }

      _spawnNotice(x, y, text, tone) {
        this.floatingNotices.push({
          x,
          y,
          text,
          tone,
          life: 1.05,
          maxLife: 1.05,
        });
      }

      _drawSymmetryAxes(ctx, palette) {
        const { arena } = this.config.layout;
        const { x: cx, y: cy } = this.center;
        const span = Math.max(arena.right - arena.left, arena.bottom - arena.top) * 0.56;

        ctx.save();
        // Clip axes cleanly within playable arena
        ctx.beginPath();
        ctx.rect(arena.left, arena.top, arena.right - arena.left, arena.bottom - arena.top);
        ctx.clip();

        for (const axisAngle of this.axes) {
          const dx = Math.cos(axisAngle) * span;
          const dy = Math.sin(axisAngle) * span;

          ctx.strokeStyle = this.harmonyActive
            ? 'rgba(251, 191, 36, 0.45)'
            : 'rgba(222, 156, 154, 0.2)';
          ctx.lineWidth = this.harmonyActive ? 2 : 1.25;
          ctx.setLineDash(this.harmonyActive ? [] : [8, 8]);
          ctx.beginPath();
          ctx.moveTo(cx - dx, cy - dy);
          ctx.lineTo(cx + dx, cy + dy);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Symmetry reference circle
        ctx.strokeStyle = this.harmonyActive
          ? 'rgba(251, 191, 36, 0.36)'
          : 'rgba(165, 98, 219, 0.16)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(cx, cy, this.level === 1 ? 230 : 250, this.level === 1 ? 142 : 154, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      _drawHarmonicBeams(ctx, palette) {
        const { x: cx, y: cy } = this.center;

        for (const shard of this.shards) {
          if (!shard.aligned) continue;

          ctx.save();
          const grad = ctx.createLinearGradient(shard.x, shard.y, cx, cy);
          grad.addColorStop(0, palette.amberBright);
          grad.addColorStop(0.5, palette.roseGold);
          grad.addColorStop(1, palette.amethystBright);

          ctx.strokeStyle = grad;
          ctx.globalAlpha = 0.55 + 0.15 * Math.sin(this.time * 4 + shard.id);
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(shard.x, shard.y);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.restore();
        }
      }

      _drawSanctuaryCore(ctx, palette, assets = null) {
        const { x: cx, y: cy } = this.center;
        const alignedCount = this.shards.filter((s) => s.aligned).length;
        const ratio = this.shards.length > 0 ? alignedCount / this.shards.length : 0;

        ctx.save();
        ctx.translate(cx, cy);

        // Core harmonic aura
        const auraR = 46 + ratio * 24;
        const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, auraR);
        aura.addColorStop(0, `rgba(251, 191, 36, ${0.22 + ratio * 0.45})`);
        aura.addColorStop(0.6, `rgba(126, 61, 179, ${0.18 + ratio * 0.28})`);
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        if (assets && assets.isReady('sprite.sanctuary.core')) {
          assets.drawSprite(ctx, 'sprite.sanctuary.core', 0, 0, 56, 56, this.time * (0.4 + ratio * 0.9));
        } else {
          // Vector fallback prism
          ctx.save();
          ctx.rotate(this.time * (0.4 + ratio * 0.9));
          ctx.strokeStyle = ratio === 1 ? palette.amberBright : palette.roseGold;
          ctx.lineWidth = 1.8;
          ctx.strokeRect(-14, -14, 28, 28);

          ctx.rotate(Math.PI / 4);
          ctx.strokeStyle = palette.amethystBright;
          ctx.strokeRect(-14, -14, 28, 28);
          ctx.restore();
        }

        // Alignment pips around the Sanctuary Core
        for (let i = 0; i < this.shards.length; i += 1) {
          const a = (i / this.shards.length) * Math.PI * 2 - Math.PI / 2;
          const px = Math.cos(a) * 30;
          const py = Math.sin(a) * 30;
          const isLit = i < alignedCount;

          ctx.fillStyle = isLit ? palette.amberBright : 'rgba(29, 12, 40, 0.9)';
          ctx.strokeStyle = isLit ? palette.roseGoldLight : 'rgba(222, 156, 154, 0.45)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(px, py, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      }

      _drawPlayerTether(ctx, player, palette) {
        if (!player || !this.linkedShard) return;
        const shard = this.linkedShard;

        ctx.save();
        ctx.strokeStyle = palette.amberBright;
        ctx.globalAlpha = 0.55 + 0.2 * Math.sin(this.time * 6);
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(player.x, player.y);
        ctx.lineTo(shard.x, shard.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Small interaction prompt badge above linked shard
        ctx.globalAlpha = 0.9;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.font = '600 10px system-ui, -apple-system, sans-serif';
        ctx.fillStyle = palette.roseGoldLight;
        ctx.fillText('E / Q / SPACE: ROTATE', shard.x, shard.y - shard.radius - 18);
        ctx.restore();
      }

      _drawHarmonyWave(ctx, palette) {
        if (!this.harmonyActive) return;
        const progress = 1 - Math.max(0, this.harmonyTimer / 1.45);
        const alpha = (1 - progress) * 0.85;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = palette.amberBright;
        ctx.lineWidth = 4 * (1 - progress * 0.6);
        ctx.beginPath();
        ctx.arc(this.center.x, this.center.y, this.harmonyWaveRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.center.x, this.center.y, Math.max(4, this.harmonyWaveRadius * 0.72), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      _drawFloatingNotices(ctx, palette) {
        for (const n of this.floatingNotices) {
          const alpha = Math.min(1, n.life / (n.maxLife * 0.45));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 13px system-ui, -apple-system, sans-serif';
          ctx.shadowColor = 'rgba(8, 3, 12, 0.9)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = n.tone === 'amber' ? palette.amberBright : palette.roseGoldLight;
          ctx.fillText(n.text, n.x, n.y);
          ctx.restore();
        }
      }
    }

    return { SymmetrySystem: SymmetrySystem };
  })();
  __M['src/gameplay/TiltingBeamSystem.js'] = (function () {
    /**
     * Rotating bimetallic balance beam with rigid-body torque, weight distribution,
     * unstable-position detection, and smooth rotational physics.
     */
    class TiltingBeamSystem {
      /**
       * @param {object} config - GAME_CONFIG instance
       */
      constructor(config) {
        this.config = config;
        const { center } = config.layout;

        this.pivotX = center.x;
        this.pivotY = center.y + 14;
        this.halfLength = config.tiltingBeam.halfLength;

        this.angle = 0;
        this.angularVelocity = 0;
        this.time = 0;

        this.leftWeight = 0;
        this.rightWeight = 0;
        this.netTorque = 0;
        this.weightImbalance = 0;

        /** @type {'level'|'tilting'|'critical'} */
        this.zone = 'level';
        this.isUnstable = false;
      }

      reset() {
        this.angle = 0;
        this.angularVelocity = 0;
        this.leftWeight = 0;
        this.rightWeight = 0;
        this.netTorque = 0;
        this.weightImbalance = 0;
        this.zone = 'level';
        this.isUnstable = false;
      }

      /**
       * Computes exact 2D world coordinates on the rotated curved beam surface.
       * @param {number} offsetX - Signed distance along the beam [-halfLength, halfLength]
       * @param {number} [heightOffset=0] - Vertical lift above the beam surface
       * @returns {{ x: number, y: number }}
       */
      getSurfacePoint(offsetX, heightOffset = 0) {
        const curve = this.config.crystalPayload.cradleCurve;
        const yLocal = curve * offsetX * offsetX - 16 - heightOffset;
        const cos = Math.cos(this.angle);
        const sin = Math.sin(this.angle);

        return {
          x: this.pivotX + offsetX * cos - yLocal * sin,
          y: this.pivotY + offsetX * sin + yLocal * cos,
        };
      }

      /**
       * Runs rotational torque and balance calculations.
       * @param {number} dt
       * @param {{
       *   actuators?: Array<object>,
       *   payload?: import('../entities/CrystalPayload.js').CrystalPayload,
       *   player?: import('../entities/PlayerShard.js').PlayerShard,
       *   heatTierId?: string
       * }} state
       * @returns {{
       *   angle: number,
       *   angularVelocity: number,
       *   zone: 'level'|'tilting'|'critical',
       *   isUnstable: boolean,
       *   weightImbalance: number
       * }}
       */
      update(dt, state = {}) {
        this.time += dt;
        const bCfg = this.config.tiltingBeam;
        const cCfg = this.config.crystalPayload;
        const {
          actuators = [],
          payload = null,
          player = null,
          heatTierId = 'temperate',
          torqueScale = 1,
        } = state;

        // 1. Left & right bimetallic thermal weight loads
        let leftLoad = 0;
        let rightLoad = 0;
        for (const act of actuators) {
          const side = Math.sign(act.anchorX - this.pivotX);
          const load = Math.abs(act.bendAngle) * (act.temperature >= this.config.bimetallic.referenceTemp ? 1.1 : 0.7);
          if (side < 0) leftLoad += load;
          else if (side > 0) rightLoad += load;
        }

        // 2. Crystal payload gravitational weight torque: tau = m * g * r * cos(theta)
        let crystalTorque = 0;
        let crystalBias = 0;
        if (payload && !payload.isFractured) {
          const mass = cCfg.mass || 1.8;
          crystalTorque = mass * 6.5 * payload.offsetX * Math.cos(this.angle);
          crystalBias = payload.offsetX / 45;
        }

        // 3. Player proximity counterweight torque (stepping onto high arm pulls it level)
        let playerTorque = 0;
        let playerLeft = 0;
        let playerRight = 0;
        if (player) {
          const dist = Math.hypot(player.x - this.pivotX, player.y - this.pivotY);
          if (dist <= 155) {
            const proximity = 1 - dist / 155;
            const dx = Math.max(-this.halfLength, Math.min(this.halfLength, player.x - this.pivotX));
            playerTorque = dx * bCfg.playerTorqueGain * proximity;
            if (dx < 0) playerLeft = Math.abs(dx / this.halfLength) * proximity;
            else playerRight = Math.abs(dx / this.halfLength) * proximity;
          }
        }

        // 4. Thermal turbulence during Surge / Overheat
        let thermalTurbulence = 0;
        if (heatTierId === 'surge') {
          thermalTurbulence = Math.sin(this.time * 4.4) * 52;
        } else if (heatTierId === 'overheat') {
          thermalTurbulence = Math.sin(this.time * 9.2) * 125;
        }

        const bimetallicTorque = (rightLoad - leftLoad) * bCfg.bimetallicTorqueGain * torqueScale;
        const springTorque = -bCfg.restoringSpring * this.angle;

        this.leftWeight = leftLoad + playerLeft + Math.max(0, -crystalBias);
        this.rightWeight = rightLoad + playerRight + Math.max(0, crystalBias);
        this.weightImbalance = this.rightWeight - this.leftWeight;

        this.netTorque =
          crystalTorque +
          bimetallicTorque +
          playerTorque +
          thermalTurbulence +
          springTorque;

        // 5. Rigid-body rotational integration: alpha = (tau - c * omega) / I
        const angularAccel =
          (this.netTorque - bCfg.angularDamping * this.angularVelocity) / bCfg.momentOfInertia;

        this.angularVelocity += angularAccel * dt;
        this.angle += this.angularVelocity * dt;

        if (this.angle > bCfg.maxAngle) {
          this.angle = bCfg.maxAngle;
          this.angularVelocity = Math.min(0, -this.angularVelocity * 0.25);
        } else if (this.angle < -bCfg.maxAngle) {
          this.angle = -bCfg.maxAngle;
          this.angularVelocity = Math.max(0, -this.angularVelocity * 0.25);
        }

        const absAngle = Math.abs(this.angle);
        if (absAngle >= bCfg.criticalAngle) {
          this.zone = 'critical';
        } else if (absAngle >= bCfg.unstableAngle) {
          this.zone = 'tilting';
        } else {
          this.zone = 'level';
        }

        this.isUnstable = this.zone !== 'level' || Math.abs(this.angularVelocity) > 0.35;

        return {
          angle: this.angle,
          angularVelocity: this.angularVelocity,
          zone: this.zone,
          isUnstable: this.isUnstable,
          weightImbalance: this.weightImbalance,
        };
      }

      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        const { palette } = this.config;

        this._drawFulcrumPedestal(ctx, palette);
        this._drawRotatingBeam(ctx, palette);
        this._drawAngleGauge(ctx, palette);
      }

      _drawFulcrumPedestal(ctx, palette) {
        const { pivotX, pivotY } = this;

        ctx.save();
        // Dark Plum fulcrum base triangle
        ctx.fillStyle = '#1d0c28';
        ctx.strokeStyle = this.isUnstable ? palette.amber : palette.roseGold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY + 2);
        ctx.lineTo(pivotX - 15, pivotY + 24);
        ctx.lineTo(pivotX + 15, pivotY + 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Fulcrum axle pin
        ctx.fillStyle = this.zone === 'level' ? palette.roseGoldLight : palette.amberBright;
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      _drawRotatingBeam(ctx, palette) {
        const { pivotX, pivotY, halfLength, angle, isUnstable, zone } = this;
        const cCfg = this.config.crystalPayload;

        ctx.save();
        ctx.translate(pivotX, pivotY);
        ctx.rotate(angle);

        // Main bimetallic balance beam arm (curved upper trough + dark plum spine)
        ctx.strokeStyle = zone === 'critical'
          ? palette.amberBright
          : isUnstable
            ? palette.amber
            : palette.roseGold;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let ox = -halfLength; ox <= halfLength; ox += 8) {
          const cy = cCfg.cradleCurve * ox * ox;
          if (ox === -halfLength) ctx.moveTo(ox, cy);
          else ctx.lineTo(ox, cy);
        }
        ctx.stroke();

        // Lower structural Rose Gold truss rib
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.36)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-halfLength + 10, 8);
        ctx.lineTo(0, 2);
        ctx.lineTo(halfLength - 10, 8);
        ctx.stroke();

        // Safe balance zone brackets on beam
        const bz = cCfg.balanceZone;
        ctx.strokeStyle = zone === 'level' ? palette.amethystBright : 'rgba(245, 158, 11, 0.6)';
        ctx.lineWidth = 1.6;
        for (const sx of [-bz, bz]) {
          ctx.beginPath();
          ctx.moveTo(sx, -5);
          ctx.lineTo(sx, 6);
          ctx.stroke();
        }

        // End counterweight pans & live load indicators
        this._drawEndPan(ctx, -halfLength, cCfg.cradleCurve * halfLength * halfLength, this.leftWeight, palette, 'left');
        this._drawEndPan(ctx, halfLength, cCfg.cradleCurve * halfLength * halfLength, this.rightWeight, palette, 'right');

        ctx.restore();
      }

      _drawEndPan(ctx, x, y, load, palette, side) {
        const clampedLoad = Math.min(1.5, Math.max(0, load));
        const isHeavy = (side === 'left' && this.weightImbalance < -0.25) ||
          (side === 'right' && this.weightImbalance > 0.25);

        ctx.save();
        ctx.translate(x, y);

        // End stop jewel
        ctx.fillStyle = isHeavy ? palette.amberBright : palette.roseGold;
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Suspended counterweight bar hanging vertically in world space (counter-rotate by -angle)
        ctx.rotate(-this.angle);
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(0, 14);
        ctx.stroke();

        const panW = 14;
        const barH = 3 + clampedLoad * 7;
        ctx.fillStyle = isHeavy ? palette.amber : palette.amethyst;
        ctx.strokeStyle = palette.roseGoldLight;
        ctx.lineWidth = 1;
        ctx.fillRect(-panW / 2, 14, panW, barH);
        ctx.strokeRect(-panW / 2, 14, panW, barH);

        ctx.restore();
      }

      _drawAngleGauge(ctx, palette) {
        const { pivotX, pivotY, angle, zone } = this;
        const gaugeY = pivotY + 28;
        const deg = Math.round((angle * 180) / Math.PI);
        const sign = deg > 0 ? '+' : '';

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = zone === 'level' ? palette.textMuted : palette.amberBright;
        ctx.fillText(`BEAM ${sign}${deg}°`, pivotX, gaugeY);
        ctx.restore();
      }
    }

    return { TiltingBeamSystem: TiltingBeamSystem };
  })();
  __M['src/scenes/MenuScene.js'] = (function () {
    const { VisualEnvironment } = __M['src/environment/VisualEnvironment.js'];

    /**
     * Main Menu canvas scene: runs the dark fantasy sanctuary backdrop
     * alongside an animated kaleidoscopic crest and button-reactive shockwaves.
     */
    class MenuScene {
      constructor() {
        this.time = 0;
        this.environment = null;
        this.pulses = [];
      }

      enter(context) {
        this.time = 0;
        this.pulses = [];
        this.environment = context.environment || new VisualEnvironment(context.config);
      }

      /**
       * Spawns a subtle canvas resonance ring when menu controls are hovered or clicked.
       * @param {'hover'|'modal'|'play'|'close'} kind
       */
      triggerPulse(kind) {
        const isStrong = kind === 'play' || kind === 'modal';
        this.pulses.push({
          radius: isStrong ? 90 : 120,
          maxRadius: isStrong ? 420 : 280,
          alpha: isStrong ? 0.55 : 0.24,
          speed: isStrong ? 380 : 240,
          color: kind === 'play' ? 'amber' : 'roseGold',
        });
      }

      update(dt, context) {
        this.time += dt;
        const settings = context.settings;
        const envOptions = settings
          ? {
            clockworkMotion: settings.get('clockworkMotion'),
            ambientFx: settings.get('ambientFx'),
          }
          : undefined;

        if (this.environment) {
          this.environment.update(dt, envOptions);
        }

        if (context.effects) {
          context.effects.update(dt);
        }

        for (let i = this.pulses.length - 1; i >= 0; i -= 1) {
          const p = this.pulses[i];
          p.radius += p.speed * dt;
          if (p.radius >= p.maxRadius) {
            this.pulses.splice(i, 1);
          }
        }
      }

      render(ctx, context) {
        const { width, height, layout, palette } = context.config;
        const settings = context.settings;
        const envOptions = settings
          ? { ambientFx: settings.get('ambientFx') }
          : undefined;

        if (this.environment) {
          this.environment.render(ctx, envOptions);
        } else {
          ctx.fillStyle = palette.background;
          ctx.fillRect(0, 0, width, height);
        }

        const cx = layout.center.x;
        const cy = layout.center.y - 24;

        this._drawKaleidoAuraRings(ctx, cx, cy, palette);
        this._drawOrbitingShards(ctx, cx, cy, palette);
        this._drawPulses(ctx, cx, cy);

        if (context.effects) {
          context.effects.renderOverlay(ctx);
        }
      }

      _drawKaleidoAuraRings(ctx, cx, cy, palette) {
        ctx.save();
        ctx.translate(cx, cy);

        // Outer Rose Gold rotating geometric octagram halo
        ctx.save();
        ctx.rotate(this.time * 0.18);
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.26)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 2; i += 1) {
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-185, -185, 370, 370);
        }
        ctx.restore();

        // Counter-rotating Amber & Royal Amethyst segmented arcs
        ctx.save();
        ctx.rotate(-this.time * 0.28);
        ctx.lineCap = 'round';
        for (let i = 0; i < 8; i += 1) {
          const a0 = (i * Math.PI) / 4 + 0.1;
          const a1 = a0 + Math.PI / 4 - 0.2;
          ctx.strokeStyle = i % 2 === 0
            ? 'rgba(245, 158, 11, 0.34)'
            : 'rgba(165, 98, 219, 0.34)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 290, a0, a1);
          ctx.stroke();
        }
        ctx.restore();

        // Inner subtle pulse ring
        const breathe = 225 + Math.sin(this.time * 1.6) * 6;
        ctx.strokeStyle = palette.roseGoldGlow;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, breathe, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      _drawOrbitingShards(ctx, cx, cy, palette) {
        const count = 6;
        const orbitR = 328;

        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < count; i += 1) {
          const angle = this.time * 0.22 + (i * Math.PI * 2) / count;
          const x = Math.cos(angle) * orbitR;
          const y = Math.sin(angle) * (orbitR * 0.66);

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle + Math.PI / 4);
          ctx.fillStyle = i % 2 === 0 ? palette.amber : palette.roseGold;
          ctx.globalAlpha = 0.48;
          ctx.beginPath();
          ctx.moveTo(0, -7);
          ctx.lineTo(5, 0);
          ctx.lineTo(0, 7);
          ctx.lineTo(-5, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      _drawPulses(ctx, cx, cy) {
        for (const p of this.pulses) {
          const progress = p.radius / p.maxRadius;
          const alpha = p.alpha * (1 - progress);
          ctx.save();
          ctx.strokeStyle = p.color === 'amber'
            ? `rgba(251, 191, 36, ${alpha})`
            : `rgba(222, 156, 154, ${alpha})`;
          ctx.lineWidth = 2.5 * (1 - progress * 0.6);
          ctx.beginPath();
          ctx.arc(cx, cy, p.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    return { MenuScene: MenuScene };
  })();
  __M['src/scenes/PlayScene.js'] = (function () {
    const { CrystalPayload } = __M['src/entities/CrystalPayload.js'];
    const { PlayerShard } = __M['src/entities/PlayerShard.js'];
    const { EffectsSystem } = __M['src/effects/EffectsSystem.js'];
    const { VisualEnvironment } = __M['src/environment/VisualEnvironment.js'];
    const { BimetallicSystem } = __M['src/gameplay/BimetallicSystem.js'];
    const { CircuitLatchSystem } = __M['src/gameplay/CircuitLatchSystem.js'];
    const { HeatThresholdSystem } = __M['src/gameplay/HeatThresholdSystem.js'];
    const { LabyrinthObstacles } = __M['src/gameplay/LabyrinthObstacles.js'];
    const { LevelManager } = __M['src/gameplay/LevelManager.js'];
    const { SymmetrySystem } = __M['src/gameplay/SymmetrySystem.js'];
    const { TiltingBeamSystem } = __M['src/gameplay/TiltingBeamSystem.js'];
    const { CollisionSystem } = __M['src/physics/CollisionSystem.js'];

    /**
     * Active Sanctuary stage scene managing all gameplay states:
     * playing, paused, levelComplete, victory, and gameOver.
     */
    class PlayScene {
      constructor() {
        this.time = 0;
        this.environment = null;
        this.effects = null;
        this.levels = null;
        this.player = null;
        this.symmetry = null;
        this.bimetallic = null;
        this.heatSystem = null;
        this.circuitSystem = null;
        this.beam = null;
        this.payload = null;
        this.collisions = null;
        this.obstacles = null;
        this.ambientCrystalTimer = 0;
        this.barriers = [];
        this.hudState = this._createInitialHudState();
      }

      enter(context) {
        this.time = 0;
        this.ambientCrystalTimer = 0;
        this.environment = context.environment || new VisualEnvironment(context.config);
        this.effects = context.effects || new EffectsSystem(context.config);
        this.levels = new LevelManager();
        this.player = new PlayerShard(context.config);
        this.symmetry = new SymmetrySystem(context.config);
        this.bimetallic = new BimetallicSystem(context.config);
        this.heatSystem = new HeatThresholdSystem(context.config, context.config.bimetallic.referenceTemp);
        this.circuitSystem = new CircuitLatchSystem(context.config);
        this.beam = new TiltingBeamSystem(context.config);
        this.payload = new CrystalPayload(context.config);
        this.collisions = new CollisionSystem(context.config);
        this.obstacles = new LabyrinthObstacles(context.config);

        this.hudState = this._createInitialHudState();
        this._setupLevel(1, context);

        if (context.gameState) {
          context.gameState.transitionTo('playing');
        }
        if (context.input) {
          context.input.reset();
        }
        if (context.hud) {
          context.hud.hideAllStateModals();
          context.hud.setActions({
            onPauseToggle: () => this.togglePause(context),
            onResume: () => this.resumeGame(context),
            onNextLevel: () => this.advanceLevel(context),
            onRetryLevel: () => this.retryLevel(context),
            onRestartGame: () => this.restartGame(context),
            onReturnMenu: () => context.returnToMenu?.(),
          });
          context.hud.update(this.hudState);
        }
      }

      exit(context) {
        if (context.input) {
          context.input.reset();
          context.input.canvas.style.cursor = 'crosshair';
        }
        if (this.effects) {
          this.effects.reset();
        }
        if (context.hud) {
          context.hud.hideAllStateModals();
        }
      }

      togglePause(context) {
        const gs = context.gameState;
        if (!gs) return;
        if (gs.is('playing')) {
          this.pauseGame(context);
        } else if (gs.is('paused')) {
          this.resumeGame(context);
        }
      }

      pauseGame(context) {
        const gs = context.gameState;
        if (!gs || !gs.transitionTo('paused')) return;
        if (context.audio) context.audio.playUiClick();
        if (context.input) context.input.reset();
        if (context.hud) context.hud.showPauseModal();
      }

      resumeGame(context) {
        const gs = context.gameState;
        if (!gs || !gs.transitionTo('playing')) return;
        if (context.audio) context.audio.playUiClick();
        if (context.input) context.input.reset();
        if (context.hud) context.hud.hidePauseModal();
      }

      retryLevel(context) {
        const level = this.levels ? this.levels.currentLevel : 1;
        if (context.audio) context.audio.playUiClick();
        if (this.effects) {
          this.effects.reset();
          this.effects.triggerTransition(0.45);
        }
        if (context.gameState) context.gameState.transitionTo('playing');
        if (context.hud) context.hud.hideAllStateModals();
        if (context.input) context.input.reset();

        this._setupLevel(level, context);
        if (context.hud) context.hud.update(this.hudState);
      }

      restartGame(context) {
        if (context.audio) context.audio.playUiClick();
        if (this.effects) {
          this.effects.reset();
          this.effects.triggerTransition(0.5);
        }
        if (context.gameState) context.gameState.transitionTo('playing');
        if (context.hud) context.hud.hideAllStateModals();
        if (context.input) context.input.reset();

        this.hudState = this._createInitialHudState();
        this._setupLevel(1, context);
        if (context.hud) context.hud.update(this.hudState);
      }

      advanceLevel(context) {
        const gs = context.gameState;
        if (!this.levels || !this.levels.completed) return;
        if (gs && !gs.is('levelComplete')) return;

        if (this.effects) this.effects.triggerTransition(0.5);
        if (context.audio) context.audio.playUiClick();
        if (gs) gs.transitionTo('playing');
        if (context.hud) context.hud.hideAllStateModals();
        if (context.input) context.input.reset();

        const nextLevel = this.levels.currentLevel + 1;
        this._setupLevel(nextLevel, context);
        if (context.hud) context.hud.update(this.hudState);
      }

      _setupLevel(levelNumber, context) {
        const spec = this.levels.startLevel(levelNumber);

        this.ambientCrystalTimer = 0;
        this.bimetallic.reset();
        this.circuitSystem.reset();
        if (this.heatSystem) {
          this.heatSystem.reset(context.config.bimetallic.referenceTemp);
        }

        this.symmetry.loadLevel(levelNumber, spec);
        this.bimetallic.syncWithShards(
          this.symmetry.shards,
          spec.latchCount,
          spec.latchPresets,
          spec.contactWindow,
          spec.advancedBending
        );
        this.circuitSystem.syncWithActuators(this.bimetallic.actuators);
        this.beam.reset();
        this.payload.reset();
        if (this.obstacles) {
          this.obstacles.configure(Boolean(spec.hasLabyrinth), Boolean(spec.hasMasterVault));
        }

        // Build split-lane & labyrinth barriers cleanly clear of shards, sockets, and tracks
        const { arena, center } = context.config.layout;
        if (spec.hasLabyrinth) {
          this.barriers = [
            { x1: center.x, y1: arena.top + 8, x2: center.x, y2: 248, halfWidth: 10 },
            { x1: center.x, y1: 482, x2: center.x, y2: arena.bottom - 8, halfWidth: 10 },
            { x1: 240, y1: 185, x2: 420, y2: 185, halfWidth: 8 },
            { x1: 860, y1: 185, x2: 1040, y2: 185, halfWidth: 8 },
            { x1: 240, y1: 525, x2: 420, y2: 525, halfWidth: 8 },
            { x1: 860, y1: 525, x2: 1040, y2: 525, halfWidth: 8 },
            { x1: 530, y1: 268, x2: 530, y2: 344, halfWidth: 8 },
            { x1: 750, y1: 368, x2: 750, y2: 444, halfWidth: 8 },
          ];
          this.player.x = center.x - 165;
          this.player.y = center.y + 72;
        } else if (spec.splitLanes) {
          this.barriers = [
            { x1: center.x, y1: arena.top + 8, x2: center.x, y2: 248, halfWidth: 10 },
            { x1: center.x, y1: 482, x2: center.x, y2: arena.bottom - 8, halfWidth: 10 },
          ];
          this.player.x = center.x - 108;
          this.player.y = center.y + 72;
        } else {
          this.barriers = [];
          this.player.x = center.x;
          this.player.y = center.y + 82;
        }
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.moveTarget = null;

        this.hudState.level = levelNumber;
        this.hudState.heat = context.config.bimetallic.referenceTemp;
        this.hudState.heatTierId = 'temperate';
        this.hudState.heatTierLabel = 'TEMPERATE';
        this.hudState.heatTrend = 'steady';
        this.hudState.stability = 100;
        this.hudState.guideTitle = `Level ${spec.level} • ${spec.name}`;
        this.hudState.guideBadge = spec.isTutorial
          ? 'Guided Trial'
          : spec.isFinalLevel
            ? 'Final Trial'
            : 'Split-Lane Trial';
        this.hudState.objective = `${spec.name} • Prisms 0/${spec.shardCount} • Latches 0/${spec.latchCount}`;
        this.hudState.tutorialSteps = this.levels.evaluate(0, {
          alignedCount: 0,
          totalShards: spec.shardCount,
          latchedCount: 0,
          totalLatches: spec.latchCount,
          isCrystalBalanced: true,
          isCrystalFractured: false,
          stability: 100,
          heatTierId: 'temperate',
        }).steps;
      }

      update(dt, context) {
        this.time += dt;
        const audio = context.audio || null;
        const gs = context.gameState || null;
        const currentState = gs ? gs.state : 'playing';

        const settings = context.settings;
        const envOptions = settings
          ? {
            clockworkMotion: settings.get('clockworkMotion') && currentState !== 'paused',
            ambientFx: settings.get('ambientFx'),
          }
          : undefined;

        if (this.environment) {
          this.environment.update(dt, envOptions);
        }
        if (this.effects) {
          this.effects.update(dt);
        }

        // Handle Pause / Resume hotkeys (P or Escape)
        if (context.input && (context.input.wasKeyPressed('KeyP') || context.input.wasKeyPressed('Escape'))) {
          if (currentState === 'playing' || currentState === 'paused') {
            this.togglePause(context);
            return;
          }
        }

        // Freeze gameplay simulation during Pause, Level Complete, Victory, or Game Over
        if (currentState !== 'playing') {
          if (currentState === 'levelComplete' && this.symmetry) {
            this.symmetry.update(dt, context.input, this.player);
          }
          return;
        }

        this.hudState.elapsedSeconds += dt;

        if (this.symmetry && this.player && context.input) {
          const spec = this.levels.getLevelSpec(this.levels.currentLevel);

          const symResult = this.symmetry.update(dt, context.input, this.player);
          const playerEvents = this.player.update(dt, context.input, symResult);

          // Tactile cursor cue when hovering an interactive prism
          context.input.canvas.style.cursor = this.symmetry.hoveredShard ? 'pointer' : 'crosshair';

          for (const shard of symResult.rotatedShards) {
            if (audio) audio.playShardRotate();
            if (this.effects) this.effects.spawnShardRotateFx(shard.x, shard.y, shard.angle);
          }
          for (const shard of symResult.alignedShards) {
            if (audio) audio.playShardAligned();
            if (this.effects) this.effects.spawnSuccessBurst(shard.x, shard.y);
          }

          if (playerEvents.rotated && this.effects) {
            this.effects.spawnShardRotateFx(this.player.x, this.player.y, this.player.angle);
          }

          if (playerEvents.pulsed) {
            const polarityShift = this.player.polarity === 'amber' ? 12 : -12;
            this.hudState.heat = Math.max(0, Math.min(100, this.hudState.heat + polarityShift));
            if (audio) audio.playPulse(this.player.polarity);
            if (this.effects) {
              this.effects.spawnCrystalParticles(this.player.x, this.player.y, this.player.polarity, 8);
            }
          }

          this.hudState.heat = Math.min(100, this.hudState.heat + symResult.heatDelta);
          this.hudState.score += symResult.scoreDelta;
          this.hudState.level = spec.level;

          const manualAdjusting = context.input.isKeyDown('KeyZ') || context.input.isKeyDown('KeyX');
          if (!manualAdjusting) {
            const refTemp = context.config.bimetallic.referenceTemp;
            this.hudState.heat += (refTemp - this.hudState.heat) * Math.min(1, dt * spec.ambientDriftRate);
          }

          if (this.bimetallic) {
            const bimResult = this.bimetallic.update(
              dt,
              context.input,
              this.player,
              this.symmetry.shards,
              this.hudState.heat,
              {
                maxActuators: spec.latchCount,
                presets: spec.latchPresets,
                contactWindow: spec.contactWindow,
                splitLanes: spec.splitLanes,
                advancedBending: spec.advancedBending,
              }
            );
            this.hudState.heat = bimResult.heatOutput;
            this.hudState.score += bimResult.scoreBonus;
          }

          if (this.obstacles) {
            this.obstacles.update(dt, this.hudState.heat);
          }

          let heatResult = null;
          if (this.heatSystem) {
            heatResult = this.heatSystem.update(dt, this.hudState.heat);
            this.hudState.heat = heatResult.temperature;
            this.hudState.heatTierId = heatResult.tierId;
            this.hudState.heatTierLabel = heatResult.tierLabel;
            this.hudState.heatTrend = heatResult.trend;

            if (heatResult.activatedTier && this.effects) {
              if (heatResult.activatedTier.id === 'overheat') {
                this.effects.triggerShake(3.5, 0.2);
              } else if (heatResult.activatedTier.id === 'harmonic') {
                this.effects.triggerSuccessScreenFlash(0.18);
              }
            }
          }

          let circuitRes = null;
          if (this.circuitSystem && this.bimetallic) {
            circuitRes = this.circuitSystem.update(
              dt,
              context.input,
              this.player,
              this.bimetallic.actuators,
              heatResult,
              spec.latchDuration
            );
            this.hudState.score += circuitRes.scoreDelta;

            for (const latch of circuitRes.newlyLatched) {
              if (audio) audio.playCircuitLatch();
              if (this.effects) this.effects.spawnCircuitSuccessFx(latch.socketX, latch.socketY);
            }
            for (const latch of circuitRes.newlyFailed) {
              if (audio) audio.playCircuitFault();
              if (this.effects) {
                this.effects.spawnCircuitFaultFx(latch.socketX, latch.socketY, latch.faultReason || 'FAULT');
              }
            }
          }

          if (this.beam) {
            this.beam.update(dt, {
              actuators: this.bimetallic ? this.bimetallic.actuators : [],
              payload: this.payload,
              player: this.player,
              heatTierId: heatResult ? heatResult.tierId : 'temperate',
              torqueScale: spec.beamTorqueScale,
            });
          }

          let payloadRes = null;
          if (this.payload) {
            const externalStabilityDelta =
              symResult.stabilityDelta +
              (heatResult ? heatResult.stabilityDelta : 0) +
              (circuitRes ? circuitRes.stabilityDelta : 0);

            payloadRes = this.payload.update(dt, {
              beam: this.beam,
              actuators: this.bimetallic ? this.bimetallic.actuators : [],
              player: this.player,
              heatTierId: heatResult ? heatResult.tierId : 'temperate',
              externalStabilityDelta,
              playerPulsed: playerEvents.pulsed,
            });
            this.hudState.stability = payloadRes.stability;

            if (payloadRes.justImpacted || payloadRes.justFractured) {
              if (audio) audio.playCrystalImpact();
              if (this.effects) {
                this.effects.spawnCrystalParticles(this.payload.x, this.payload.y, 'amber', 10);
                this.effects.triggerShake(payloadRes.justFractured ? 7 : 3.5, 0.24);
              }
            }

            if (!payloadRes.isFractured && this.effects) {
              this.ambientCrystalTimer += dt;
              if (this.ambientCrystalTimer >= (payloadRes.isBalanced ? 0.35 : 0.14)) {
                this.ambientCrystalTimer = 0;
                this.effects.spawnCrystalParticles(
                  this.payload.x,
                  this.payload.y,
                  payloadRes.isBalanced ? 'amethyst' : 'amber',
                  1
                );
              }
            }

            // Lose condition: Heart Crystal shattered -> Game Over
            if (payloadRes.isFractured) {
              this._handleGameOver(context, heatResult ? heatResult.tierId : 'temperate');
              if (context.hud) context.hud.update(this.hudState);
              return;
            }
          }

          if (this.collisions) {
            const colResult = this.collisions.update(dt, {
              player: this.player,
              shards: this.symmetry.shards,
              actuators: this.bimetallic ? this.bimetallic.actuators : [],
              barriers: this.barriers,
              obstacles: this.obstacles ? this.obstacles.obstacles : [],
              beam: this.beam,
              payload: this.payload,
            });

            if (colResult.obstacleHits > 0) {
              if (audio) audio.playCrystalImpact();
              if (this.effects) {
                this.effects.triggerShake(4.2, 0.18);
                this.effects.spawnCrystalParticles(this.player.x, this.player.y, 'amber', 6);
              }
            }
          }

          // Evaluate level completion conditions -> Level Complete or Final Victory
          const evalResult = this.levels.evaluate(dt, {
            alignedCount: symResult.alignedCount,
            totalShards: symResult.totalCount,
            latchedCount: circuitRes ? circuitRes.latchedCount : 0,
            totalLatches: circuitRes ? circuitRes.totalCount : spec.latchCount,
            isCrystalBalanced: payloadRes ? payloadRes.isBalanced : true,
            isCrystalFractured: payloadRes ? payloadRes.isFractured : false,
            stability: payloadRes ? payloadRes.stability : this.hudState.stability,
            heatTierId: heatResult ? heatResult.tierId : 'temperate',
          });

          this.hudState.objective = circuitRes && circuitRes.failedCount > 0
            ? 'Circuit Fault! Stabilize Heat'
            : evalResult.objectiveText;
          this.hudState.tutorialSteps = evalResult.steps;

          if (evalResult.justCompleted) {
            this._handleLevelCleared(context, spec);
          }
        }

        if (context.hud) {
          context.hud.update(this.hudState);
        }
      }

      _handleLevelCleared(context, spec) {
        this.hudState.score += spec.completionBonus;
        this.symmetry.triggerHarmonyBurst();
        if (context.audio) context.audio.playLevelComplete();
        if (this.effects) {
          this.effects.triggerSuccessScreenFlash(0.42);
          this.effects.spawnSuccessBurst(this.symmetry.center.x, this.symmetry.center.y);
        }

        const isVictory = Boolean(spec.isFinalLevel);
        const nextState = isVictory ? 'victory' : 'levelComplete';
        if (context.gameState) {
          context.gameState.transitionTo(nextState, { level: spec.level });
        }
        if (context.input) {
          context.input.reset();
        }

        if (context.hud) {
          const scoreStr = Math.floor(this.hudState.score).toLocaleString('en-US');
          const timeStr = this._formatTime(this.hudState.elapsedSeconds);
          context.hud.showOutcomeModal({
            outcome: nextState,
            eyebrow: isVictory ? 'Grand Resonance Achieved' : 'Chamber Harmonized',
            title: isVictory ? 'Sanctuary Restored — Victory' : `${spec.name} Cleared`,
            message: spec.completionMessage,
            summary: `Score: ${scoreStr}  •  Time: ${timeStr}  •  Bonus: +${spec.completionBonus}`,
          });
        }
      }

      _handleGameOver(context, heatTierId) {
        if (context.audio) context.audio.playGameOver();
        if (context.gameState) {
          context.gameState.transitionTo('gameOver', { level: this.levels.currentLevel });
        }
        if (context.input) {
          context.input.reset();
        }

        if (context.hud) {
          const scoreStr = Math.floor(this.hudState.score).toLocaleString('en-US');
          const timeStr = this._formatTime(this.hudState.elapsedSeconds);
          const causeMsg = heatTierId === 'overheat'
            ? 'Sustained thermal overload shattered the fragile Heart Crystal.'
            : 'Excessive cradle imbalance and impacts shattered the Heart Crystal.';

          context.hud.showOutcomeModal({
            outcome: 'gameOver',
            eyebrow: 'Crystal Fractured',
            title: 'Sanctuary Lost — Game Over',
            message: causeMsg,
            summary: `Chamber ${this.levels.currentLevel}  •  Score: ${scoreStr}  •  Time: ${timeStr}`,
          });
        }
      }

      _formatTime(totalSeconds) {
        const safe = Math.max(0, Math.floor(totalSeconds));
        const m = Math.floor(safe / 60);
        const s = safe % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }

      render(ctx, context) {
        const { width, height, palette, layout } = context.config;
        const { pointer } = context.input;
        const settings = context.settings;
        const complexityLevel = this.levels ? this.levels.currentLevel : 1;
        const envOptions = settings
          ? { ambientFx: settings.get('ambientFx'), complexityLevel }
          : { complexityLevel };

        const shake = this.effects ? this.effects.getShakeOffset() : { x: 0, y: 0 };

        ctx.save();
        if (shake.x !== 0 || shake.y !== 0) {
          ctx.translate(shake.x, shake.y);
        }

        if (this.environment) {
          this.environment.render(ctx, envOptions);
        } else {
          ctx.fillStyle = palette.background;
          ctx.fillRect(0, 0, width, height);
        }

        this._drawArenaBounds(ctx, layout.arena);
        this._drawSplitLaneBarriers(ctx, palette, layout.arena);

        if (this.heatSystem) {
          this.heatSystem.render(ctx);
        }

        if (this.circuitSystem) {
          this.circuitSystem.render(ctx);
        }

        if (this.bimetallic) {
          this.bimetallic.render(ctx);
        }

        if (this.symmetry) {
          this.symmetry.render(ctx, this.player, context.assets);
        }

        if (this.beam) {
          this.beam.render(ctx);
        }

        if (this.obstacles) {
          this.obstacles.render(ctx);
        }

        if (this.payload) {
          this.payload.render(ctx, !this.beam);
        }

        if (this.player) {
          this.player.render(ctx, context.assets);
        }

        if (this.collisions) {
          this.collisions.render(ctx);
        }

        if (this.effects) {
          this.effects.renderWorld(ctx);
        }

        ctx.restore();

        if (this.effects) {
          this.effects.renderOverlay(ctx);
        }

        if (pointer.inside) {
          this._drawReticle(ctx, pointer.x, pointer.y, palette);
        }

        this._drawControlsHint(ctx, width, height, palette);
      }

      _createInitialHudState() {
        return {
          level: 1,
          objective: 'Tutorial Vault • Prisms 0/2 • Latch 0/1',
          elapsedSeconds: 0,
          score: 0,
          heat: 32,
          heatTierId: 'temperate',
          heatTierLabel: 'TEMPERATE',
          heatTrend: 'steady',
          stability: 100,
          guideTitle: 'Level 1 • Tutorial Vault',
          guideBadge: 'Guided Trial',
          tutorialSteps: [],
        };
      }

      _drawArenaBounds(ctx, arena) {
        ctx.save();
        ctx.strokeStyle = 'rgba(222, 156, 154, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(
          arena.left,
          arena.top,
          arena.right - arena.left,
          arena.bottom - arena.top
        );
        ctx.restore();
      }

      _drawSplitLaneBarriers(ctx, palette, arena) {
        if (this.barriers.length === 0) return;

        ctx.save();
        for (const b of this.barriers) {
          const isVertical = Math.abs(b.x2 - b.x1) < Math.abs(b.y2 - b.y1);
          const x = Math.min(b.x1, b.x2) - (isVertical ? b.halfWidth : 0);
          const y = Math.min(b.y1, b.y2) - (isVertical ? 0 : b.halfWidth);
          const w = isVertical ? b.halfWidth * 2 : Math.abs(b.x2 - b.x1);
          const h = isVertical ? Math.abs(b.y2 - b.y1) : b.halfWidth * 2;

          const grad = isVertical
            ? ctx.createLinearGradient(x, y, x + w, y)
            : ctx.createLinearGradient(x, y, x, y + h);
          grad.addColorStop(0, '#12071a');
          grad.addColorStop(0.5, '#4d226e');
          grad.addColorStop(1, '#12071a');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);

          ctx.strokeStyle = palette.roseGold;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x, y, w, h);

          ctx.strokeStyle = 'rgba(222, 156, 154, 0.35)';
          ctx.lineWidth = 1;
          if (isVertical) {
            for (let py = y + 14; py < y + h - 10; py += 22) {
              ctx.beginPath();
              ctx.moveTo(b.x1, py - 6);
              ctx.lineTo(b.x1 + 5, py);
              ctx.lineTo(b.x1, py + 6);
              ctx.lineTo(b.x1 - 5, py);
              ctx.closePath();
              ctx.stroke();
            }
          } else {
            const midY = (b.y1 + b.y2) / 2;
            for (let px = x + 16; px < x + w - 12; px += 24) {
              ctx.beginPath();
              ctx.moveTo(px - 6, midY);
              ctx.lineTo(px, midY - 4.5);
              ctx.lineTo(px + 6, midY);
              ctx.lineTo(px, midY + 4.5);
              ctx.closePath();
              ctx.stroke();
            }
          }
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = palette.amethystBright;
        ctx.globalAlpha = 0.72;
        ctx.fillText('LEFT LANE • CRYO', (arena.left + 640) / 2, arena.top + 10);

        ctx.fillStyle = palette.amberBright;
        ctx.fillText('RIGHT LANE • SURGE', (640 + arena.right) / 2, arena.top + 10);

        ctx.restore();
      }

      _drawReticle(ctx, x, y, palette) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(this.time * 0.8);
        ctx.strokeStyle = palette.roseGold;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = palette.amberBright;
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      _drawControlsHint(ctx, width, height, palette) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.font = '500 11.5px system-ui, -apple-system, sans-serif';
        ctx.fillStyle = palette.textMuted;
        ctx.globalAlpha = 0.78;
        ctx.fillText(
          'Click Shard / Wheel: Rotate  •  WASD: Move  •  Z / X: Cool / Heat Strips  •  P / ESC: Pause',
          width / 2,
          height - 24
        );
        ctx.restore();
      }
    }

    return { PlayScene: PlayScene };
  })();
  __M['src/ui/HudController.js'] = (function () {
    /**
     * Manages DOM updates for the in-game Heads-Up Display, guided tutorial checklist,
     * pause overlay, and level-complete / victory / game-over state modals.
     */
    class HudController {
      constructor() {
        this.elLevel = document.getElementById('hud-level');
        this.elObjective = document.getElementById('hud-objective');
        this.elTimer = document.getElementById('hud-timer');
        this.elScore = document.getElementById('hud-score');

        this.elHeatValue = document.getElementById('hud-heat-value');
        this.elHeatFill = document.getElementById('hud-heat-fill');
        this.elHeatTrack = document.getElementById('hud-heat-track');
        this.elHeatCard = document.getElementById('hud-heat-card');
        this.elHeatTier = document.getElementById('hud-heat-tier');
        this.elHeatTrend = document.getElementById('hud-heat-trend');

        this.elStabilityValue = document.getElementById('hud-stability-value');
        this.elStabilityFill = document.getElementById('hud-stability-fill');
        this.elStabilityTrack = document.getElementById('hud-stability-track');
        this.elStabilityCard = document.getElementById('hud-stability-card');

        this.elTutorialGuide = document.getElementById('hud-tutorial-guide');
        this.elGuideTitle = document.getElementById('hud-guide-title');
        this.elGuideBadge = document.getElementById('hud-guide-badge');
        this.elTutorialSteps = document.getElementById('hud-tutorial-steps');

        // Top-right pause button & Pause modal
        this.btnPause = document.getElementById('btn-pause');
        this.elPauseModal = document.getElementById('hud-pause-modal');
        this.btnResume = document.getElementById('btn-resume');
        this.btnPauseRestart = document.getElementById('btn-pause-restart');
        this.btnPauseMenu = document.getElementById('btn-pause-menu');

        // Outcome modal (levelComplete | victory | gameOver)
        this.elOutcomeModal = document.getElementById('hud-outcome-modal');
        this.elOutcomeCard = document.getElementById('hud-outcome-card');
        this.elOutcomeEyebrow = document.getElementById('outcome-eyebrow');
        this.elOutcomeTitle = document.getElementById('outcome-modal-title');
        this.elOutcomeMessage = document.getElementById('outcome-message');
        this.elOutcomeSummary = document.getElementById('outcome-summary');

        this.btnNextLevel = document.getElementById('btn-next-level');
        this.btnOutcomeRetry = document.getElementById('btn-outcome-retry');
        this.btnOutcomeRestart = document.getElementById('btn-outcome-restart');
        this.btnOutcomeMenu = document.getElementById('btn-outcome-menu');

        this._actions = {};
        this._bindButtons();
        this._cache = {};
      }

      /**
       * Registers callbacks for Pause, Resume, Next Level, Retry, Restart, and Main Menu.
       * @param {{
       *   onPauseToggle?: Function,
       *   onResume?: Function,
       *   onNextLevel?: Function,
       *   onRetryLevel?: Function,
       *   onRestartGame?: Function,
       *   onReturnMenu?: Function
       * }} actions
       */
      setActions(actions) {
        this._actions = actions || {};
      }

      showPauseModal() {
        this.hideOutcomeModal();
        if (this.elPauseModal) {
          this.elPauseModal.hidden = false;
        }
        if (this.btnResume) {
          this.btnResume.focus();
        }
      }

      hidePauseModal() {
        if (this.elPauseModal) {
          this.elPauseModal.hidden = true;
        }
      }

      /**
       * Displays the Level Complete, Victory, or Game Over modal.
       * @param {{
       *   outcome: 'levelComplete'|'victory'|'gameOver',
       *   eyebrow: string,
       *   title: string,
       *   message: string,
       *   summary: string
       * }} data
       */
      showOutcomeModal({ outcome, eyebrow, title, message, summary }) {
        this.hidePauseModal();
        if (!this.elOutcomeModal) return;

        if (this.elOutcomeCard) {
          this.elOutcomeCard.setAttribute('data-outcome', outcome);
        }
        if (this.elOutcomeEyebrow) this.elOutcomeEyebrow.textContent = eyebrow;
        if (this.elOutcomeTitle) this.elOutcomeTitle.textContent = title;
        if (this.elOutcomeMessage) this.elOutcomeMessage.textContent = message;
        if (this.elOutcomeSummary) this.elOutcomeSummary.textContent = summary;

        const isLevelComplete = outcome === 'levelComplete';
        const isVictory = outcome === 'victory';
        const isGameOver = outcome === 'gameOver';

        if (this.btnNextLevel) this.btnNextLevel.hidden = !isLevelComplete;
        if (this.btnOutcomeRetry) this.btnOutcomeRetry.hidden = isVictory;
        if (this.btnOutcomeRestart) {
          this.btnOutcomeRestart.hidden = isLevelComplete;
          const label = this.btnOutcomeRestart.querySelector('.btn-label');
          if (label) label.textContent = isVictory ? 'Play Again' : 'Restart Run';
        }
        if (this.btnOutcomeMenu) this.btnOutcomeMenu.hidden = false;

        this.elOutcomeModal.hidden = false;

        const primaryFocus = isLevelComplete
          ? this.btnNextLevel
          : isGameOver
            ? this.btnOutcomeRetry
            : this.btnOutcomeRestart;
        if (primaryFocus) {
          primaryFocus.focus();
        }
      }

      hideOutcomeModal() {
        if (this.elOutcomeModal) {
          this.elOutcomeModal.hidden = true;
        }
      }

      hideAllStateModals() {
        this.hidePauseModal();
        this.hideOutcomeModal();
      }

      /**
       * Synchronizes HUD elements and guide panel with current game state.
       */
      update(state) {
        const levelText = String(Math.max(1, Math.floor(state.level ?? 1)));
        this._setText(this.elLevel, 'level', levelText);

        const objectiveText = state.objective || 'Stabilize the Sanctuary';
        this._setText(this.elObjective, 'objective', objectiveText);

        const timerText = this._formatTime(state.elapsedSeconds ?? 0);
        this._setText(this.elTimer, 'timer', timerText);

        const scoreText = Math.max(0, Math.floor(state.score ?? 0)).toLocaleString('en-US');
        this._setText(this.elScore, 'score', scoreText);

        const heat = this._clampPercent(state.heat ?? 0);
        this._updateMeter(
          'heat',
          heat,
          this.elHeatValue,
          this.elHeatFill,
          this.elHeatTrack,
          this.elHeatCard,
          heat >= 75
        );

        const tierId = state.heatTierId || 'temperate';
        const tierLabel = state.heatTierLabel || 'TEMPERATE';
        this._setText(this.elHeatTier, 'heatTierLabel', tierLabel);
        if (this.elHeatCard && this._cache.heatTierId !== tierId) {
          this._cache.heatTierId = tierId;
          this.elHeatCard.setAttribute('data-tier', tierId);
        }

        const trend = state.heatTrend || 'steady';
        if (this.elHeatTrend && this._cache.heatTrend !== trend) {
          this._cache.heatTrend = trend;
          this.elHeatTrend.textContent = trend === 'rising' ? '▲' : trend === 'falling' ? '▼' : '•';
          this.elHeatTrend.classList.toggle('is-rising', trend === 'rising');
          this.elHeatTrend.classList.toggle('is-falling', trend === 'falling');
        }

        const stability = this._clampPercent(state.stability ?? 100);
        this._updateMeter(
          'stability',
          stability,
          this.elStabilityValue,
          this.elStabilityFill,
          this.elStabilityTrack,
          this.elStabilityCard,
          stability <= 25
        );

        if (state.guideTitle) {
          this._setText(this.elGuideTitle, 'guideTitle', state.guideTitle);
        }
        if (state.guideBadge) {
          this._setText(this.elGuideBadge, 'guideBadge', state.guideBadge);
        }
        this._updateTutorialSteps(state.tutorialSteps || []);
      }

      _bindButtons() {
        if (this.btnPause) {
          this.btnPause.addEventListener('click', () => this._actions.onPauseToggle?.());
        }
        if (this.btnResume) {
          this.btnResume.addEventListener('click', () => this._actions.onResume?.());
        }
        if (this.btnPauseRestart) {
          this.btnPauseRestart.addEventListener('click', () => this._actions.onRetryLevel?.());
        }
        if (this.btnPauseMenu) {
          this.btnPauseMenu.addEventListener('click', () => this._actions.onReturnMenu?.());
        }
        if (this.btnNextLevel) {
          this.btnNextLevel.addEventListener('click', () => this._actions.onNextLevel?.());
        }
        if (this.btnOutcomeRetry) {
          this.btnOutcomeRetry.addEventListener('click', () => this._actions.onRetryLevel?.());
        }
        if (this.btnOutcomeRestart) {
          this.btnOutcomeRestart.addEventListener('click', () => this._actions.onRestartGame?.());
        }
        if (this.btnOutcomeMenu) {
          this.btnOutcomeMenu.addEventListener('click', () => this._actions.onReturnMenu?.());
        }
      }

      _updateTutorialSteps(steps) {
        if (!this.elTutorialGuide || !this.elTutorialSteps) return;

        const shouldShow = steps.length > 0;
        if (this._cache.showTutorial !== shouldShow) {
          this._cache.showTutorial = shouldShow;
          this.elTutorialGuide.hidden = !shouldShow;
        }

        if (!shouldShow) return;

        const sig = steps.map((s) => `${s.id}:${s.done ? 1 : 0}:${s.active ? 1 : 0}:${s.label}`).join('|');
        if (this._cache.tutorialSig === sig) return;
        this._cache.tutorialSig = sig;

        this.elTutorialSteps.innerHTML = '';
        for (const step of steps) {
          const li = document.createElement('li');
          li.className = 'tutorial-step';
          if (step.done) li.classList.add('is-done');
          else if (step.active) li.classList.add('is-active');

          const mark = document.createElement('span');
          mark.className = 'tutorial-step-mark';
          mark.textContent = step.done ? '✦' : step.active ? '▸' : '◇';

          const text = document.createElement('span');
          text.textContent = step.label;

          li.append(mark, text);
          this.elTutorialSteps.appendChild(li);
        }
      }

      _updateMeter(key, value, elText, elFill, elTrack, elCard, isWarning) {
        const rounded = Math.round(value);
        if (this._cache[key] !== rounded) {
          this._cache[key] = rounded;
          if (elText) elText.textContent = `${rounded}%`;
          if (elFill) elFill.style.width = `${rounded}%`;
          if (elTrack) elTrack.setAttribute('aria-valuenow', String(rounded));
        }

        const warnKey = `${key}Warn`;
        if (this._cache[warnKey] !== isWarning) {
          this._cache[warnKey] = isWarning;
          if (elCard) elCard.classList.toggle('is-warning', isWarning);
        }
      }

      _setText(el, key, value) {
        if (!el || this._cache[key] === value) return;
        this._cache[key] = value;
        el.textContent = value;
      }

      _clampPercent(val) {
        return Math.min(100, Math.max(0, Number.isFinite(val) ? val : 0));
      }

      _formatTime(totalSeconds) {
        const safe = Math.max(0, Math.floor(totalSeconds));
        const minutes = Math.floor(safe / 60);
        const seconds = safe % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }
    }

    return { HudController: HudController };
  })();
  __M['src/ui/MainMenuController.js'] = (function () {
    /**
     * Controls the Main Menu DOM overlay, modal dialogs (Instructions / Settings),
     * keyboard navigation, and hover/click ripple effects.
     */
    class MainMenuController {
      /**
       * @param {{ settings: object, audio?: object, onPlay: Function, onReturnMenu: Function, onPulse?: Function }} options
       */
      constructor({ settings, audio = null, onPlay, onReturnMenu, onPulse }) {
        this.settings = settings;
        this.audio = audio;
        this.onPlay = onPlay;
        this.onReturnMenu = onReturnMenu;
        this.onPulse = onPulse || (() => { });

        this.overlay = document.getElementById('menu-overlay');
        this.menuCard = document.getElementById('menu-home');
        this.instructionsPanel = document.getElementById('panel-instructions');
        this.settingsPanel = document.getElementById('panel-settings');
        this.hudOverlay = document.getElementById('hud-overlay');
        this.returnMenuBtn = document.getElementById('btn-return-menu');

        this.toggleAmbient = document.getElementById('setting-ambient-fx');
        this.toggleClockwork = document.getElementById('setting-clockwork');
        this.toggleRipples = document.getElementById('setting-ripples');
        this.toggleMusic = document.getElementById('setting-music');
        this.toggleSfx = document.getElementById('setting-sfx');
        this.resetSettingsBtn = document.getElementById('btn-reset-settings');
        this.assetStatusEl = document.getElementById('menu-asset-status');

        this.activeModal = null;
        this._bindEvents();
        this._syncSettingsUI();
      }

      /**
       * Displays live asset preload progress or fallback status in the menu footer.
       * @param {{ state: string, loaded: number, fallback: number, total: number, progress: number }} report
       */
      updateAssetStatus(report) {
        if (!this.assetStatusEl || !report) return;

        if (report.state === 'loading') {
          const pct = Math.round(report.progress * 100);
          this.assetStatusEl.textContent = `Loading Sprites ${pct}% (${report.completed}/${report.total})`;
        } else if (report.state === 'degraded') {
          this.assetStatusEl.textContent = `Sprites: ${report.loaded}/${report.total} (${report.fallback} Fallback)`;
        } else if (report.state === 'ready') {
          this.assetStatusEl.textContent = `Sprites Ready (${report.loaded}/${report.total})`;
        } else {
          this.assetStatusEl.textContent = 'Sprites Idle';
        }
      }

      showMenu() {
        this.closeModal();
        if (this.overlay) {
          this.overlay.classList.remove('is-hidden');
        }
        if (this.hudOverlay) {
          this.hudOverlay.hidden = true;
        }
      }

      hideMenu() {
        this.closeModal();
        if (this.overlay) {
          this.overlay.classList.add('is-hidden');
        }
        if (this.hudOverlay) {
          this.hudOverlay.hidden = false;
        }
      }

      openModal(name) {
        this.closeModal();
        const target = name === 'instructions' ? this.instructionsPanel : this.settingsPanel;
        if (!target) return;

        this.activeModal = target;
        target.hidden = false;
        if (this.menuCard) {
          this.menuCard.classList.add('is-dimmed');
        }

        const focusTarget = target.querySelector('[data-close-panel]');
        if (focusTarget instanceof HTMLElement) {
          focusTarget.focus();
        }
      }

      closeModal() {
        if (this.instructionsPanel) this.instructionsPanel.hidden = true;
        if (this.settingsPanel) this.settingsPanel.hidden = true;
        this.activeModal = null;

        if (this.menuCard) {
          this.menuCard.classList.remove('is-dimmed');
        }
      }

      _bindEvents() {
        const buttons = this.overlay ? this.overlay.querySelectorAll('.menu-btn') : [];
        buttons.forEach((btn) => {
          btn.addEventListener('mouseenter', () => {
            this.onPulse('hover');
            if (this.audio) this.audio.playUiHover();
          });

          btn.addEventListener('click', (event) => {
            if (this.audio) {
              this.audio.unlock();
              this.audio.playUiClick();
            }
            this._triggerClickEffect(btn, event);
            const action = btn.getAttribute('data-action');
            if (action === 'play') {
              this.onPulse('play');
              this.onPlay();
            } else if (action === 'instructions') {
              this.onPulse('modal');
              this.openModal('instructions');
            } else if (action === 'settings') {
              this.onPulse('modal');
              this.openModal('settings');
            }
          });
        });

        const closeButtons = this.overlay ? this.overlay.querySelectorAll('[data-close-panel]') : [];
        closeButtons.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (this.audio) this.audio.playUiClick();
            this.onPulse('close');
            this.closeModal();
          });
        });

        if (this.returnMenuBtn) {
          this.returnMenuBtn.addEventListener('click', () => {
            if (this.audio) this.audio.playUiClick();
            this.onReturnMenu();
          });
        }

        // Bind Settings toggles
        if (this.toggleAmbient) {
          this.toggleAmbient.addEventListener('change', (e) => {
            this.settings.set('ambientFx', e.target.checked);
          });
        }
        if (this.toggleClockwork) {
          this.toggleClockwork.addEventListener('change', (e) => {
            this.settings.set('clockworkMotion', e.target.checked);
          });
        }
        if (this.toggleRipples) {
          this.toggleRipples.addEventListener('change', (e) => {
            this.settings.set('clickRipples', e.target.checked);
          });
        }
        if (this.toggleMusic) {
          this.toggleMusic.addEventListener('change', (e) => {
            this.settings.set('musicEnabled', e.target.checked);
          });
        }
        if (this.toggleSfx) {
          this.toggleSfx.addEventListener('change', (e) => {
            this.settings.set('sfxEnabled', e.target.checked);
          });
        }
        if (this.resetSettingsBtn) {
          this.resetSettingsBtn.addEventListener('click', () => {
            this.settings.reset();
            this._syncSettingsUI();
          });
        }

        this.settings.onChange(() => this._syncSettingsUI());

        // Keyboard navigation & Escape modal dismissal (only active while Main Menu is visible)
        window.addEventListener('keydown', (event) => {
          if (this.overlay && this.overlay.classList.contains('is-hidden')) {
            return;
          }

          if (event.code === 'Escape' && this.activeModal) {
            event.preventDefault();
            this.closeModal();
            return;
          }

          if (!this.activeModal && (event.code === 'ArrowDown' || event.code === 'ArrowUp')) {
            this._moveMenuFocus(event.code === 'ArrowDown' ? 1 : -1);
          }
        });
      }

      _moveMenuFocus(delta) {
        if (!this.menuCard) return;
        const navButtons = Array.from(this.menuCard.querySelectorAll('.menu-btn'));
        if (navButtons.length === 0) return;

        const currentIndex = navButtons.indexOf(document.activeElement);
        const nextIndex = currentIndex === -1
          ? 0
          : (currentIndex + delta + navButtons.length) % navButtons.length;
        navButtons[nextIndex].focus();
      }

      _triggerClickEffect(btn, event) {
        btn.classList.remove('is-clicked');
        // Force reflow so rapid clicks re-trigger tactile press
        void btn.offsetWidth;
        btn.classList.add('is-clicked');
        window.setTimeout(() => btn.classList.remove('is-clicked'), 140);

        if (!this.settings.get('clickRipples')) return;

        const rect = btn.getBoundingClientRect();
        const hasPointer = event.clientX !== 0 || event.clientY !== 0;
        const x = hasPointer ? event.clientX - rect.left : rect.width / 2;
        const y = hasPointer ? event.clientY - rect.top : rect.height / 2;

        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      }

      _syncSettingsUI() {
        if (this.toggleAmbient) {
          this.toggleAmbient.checked = Boolean(this.settings.get('ambientFx'));
        }
        if (this.toggleClockwork) {
          this.toggleClockwork.checked = Boolean(this.settings.get('clockworkMotion'));
        }
        if (this.toggleRipples) {
          this.toggleRipples.checked = Boolean(this.settings.get('clickRipples'));
        }
        if (this.toggleMusic) {
          this.toggleMusic.checked = Boolean(this.settings.get('musicEnabled'));
        }
        if (this.toggleSfx) {
          this.toggleSfx.checked = Boolean(this.settings.get('sfxEnabled'));
        }
      }
    }

    return { MainMenuController: MainMenuController };
  })();
  __M['game.js'] = (function () {
    const { ASSET_MANIFEST } = __M['src/assets/AssetManifest.js'];
    const { AssetManager } = __M['src/assets/AssetManager.js'];
    const { AudioManager } = __M['src/audio/AudioManager.js'];
    const { GAME_CONFIG } = __M['src/config.js'];
    const { Engine } = __M['src/core/Engine.js'];
    const { GameStateManager } = __M['src/core/GameStateManager.js'];
    const { Input } = __M['src/core/Input.js'];
    const { SceneManager } = __M['src/core/SceneManager.js'];
    const { SettingsStore } = __M['src/core/SettingsStore.js'];
    const { EffectsSystem } = __M['src/effects/EffectsSystem.js'];
    const { VisualEnvironment } = __M['src/environment/VisualEnvironment.js'];
    const { MenuScene } = __M['src/scenes/MenuScene.js'];
    const { PlayScene } = __M['src/scenes/PlayScene.js'];
    const { HudController } = __M['src/ui/HudController.js'];
    const { MainMenuController } = __M['src/ui/MainMenuController.js'];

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

    return {};
  })();
})();
