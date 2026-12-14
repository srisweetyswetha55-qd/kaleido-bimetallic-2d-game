/**
 * Web Audio API Manager for Kaleido Bimetallic.
 * Synthesizes atmospheric dark-fantasy background music and crisp interaction/gameplay SFX
 * with zero external audio dependencies and safe browser autoplay unlocking.
 */
export class AudioManager {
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
      this.ctx.resume().catch(() => {});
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
      this.ctx.resume().catch(() => {});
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
