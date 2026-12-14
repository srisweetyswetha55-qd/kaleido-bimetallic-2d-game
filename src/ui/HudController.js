/**
 * Manages DOM updates for the in-game Heads-Up Display with dirty-checking
 * so 60fps scene loops only touch the DOM when displayed values change.
 */
export class HudController {
  constructor() {
    this.elLevel = document.getElementById('hud-level');
    this.elObjective = document.getElementById('hud-objective');
    this.elTimer = document.getElementById('hud-timer');
    this.elScore = document.getElementById('hud-score');

    this.elHeatValue = document.getElementById('hud-heat-value');
    this.elHeatFill = document.getElementById('hud-heat-fill');
    this.elHeatTrack = document.getElementById('hud-heat-track');
    this.elHeatCard = document.getElementById('hud-heat-card');

    this.elStabilityValue = document.getElementById('hud-stability-value');
    this.elStabilityFill = document.getElementById('hud-stability-fill');
    this.elStabilityTrack = document.getElementById('hud-stability-track');
    this.elStabilityCard = document.getElementById('hud-stability-card');

    this._cache = {};
  }

  /**
   * Synchronizes HUD elements with current game state.
   * @param {{
   *   level: number,
   *   objective: string,
   *   elapsedSeconds: number,
   *   score: number,
   *   heat: number,
   *   stability: number
   * }} state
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
      heat >= 80
    );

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
