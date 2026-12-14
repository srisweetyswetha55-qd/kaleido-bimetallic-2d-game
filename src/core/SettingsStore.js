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
export class SettingsStore {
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
