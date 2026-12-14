/**
 * Manages DOM updates for the in-game Heads-Up Display, guided tutorial checklist,
 * and level completion dialog with dirty-checking.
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
    this.elHeatTier = document.getElementById('hud-heat-tier');
    this.elHeatTrend = document.getElementById('hud-heat-trend');

    this.elStabilityValue = document.getElementById('hud-stability-value');
    this.elStabilityFill = document.getElementById('hud-stability-fill');
    this.elStabilityTrack = document.getElementById('hud-stability-track');
    this.elStabilityCard = document.getElementById('hud-stability-card');

    this.elTutorialGuide = document.getElementById('hud-tutorial-guide');
    this.elTutorialSteps = document.getElementById('hud-tutorial-steps');

    this.elLevelComplete = document.getElementById('hud-level-complete');
    this.elLevelCompleteTitle = document.getElementById('level-complete-title');
    this.elLevelCompleteSummary = document.getElementById('level-complete-summary');
    this.btnNextLevel = document.getElementById('btn-next-level');

    this._onNextLevel = null;
    if (this.btnNextLevel) {
      this.btnNextLevel.addEventListener('click', () => {
        if (this._onNextLevel) this._onNextLevel();
      });
    }

    this._cache = {};
  }

  /**
   * Registers callback for the "Enter Next Chamber" button on level completion.
   * @param {Function} callback
   */
  setNextLevelHandler(callback) {
    this._onNextLevel = callback;
  }

  showLevelComplete({ title, summary }) {
    if (!this.elLevelComplete) return;
    if (this.elLevelCompleteTitle) {
      this.elLevelCompleteTitle.textContent = title;
    }
    if (this.elLevelCompleteSummary) {
      this.elLevelCompleteSummary.textContent = summary;
    }
    this.elLevelComplete.hidden = false;
    if (this.btnNextLevel) {
      this.btnNextLevel.focus();
    }
  }

  hideLevelComplete() {
    if (this.elLevelComplete) {
      this.elLevelComplete.hidden = true;
    }
  }

  /**
   * Synchronizes HUD elements and tutorial guide with current game state.
   * @param {{
   *   level: number,
   *   objective: string,
   *   elapsedSeconds: number,
   *   score: number,
   *   heat: number,
   *   heatTierId?: string,
   *   heatTierLabel?: string,
   *   heatTrend?: 'rising'|'falling'|'steady',
   *   stability: number,
   *   tutorialSteps?: Array<{ id: string, label: string, done: boolean, active: boolean }>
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

    this._updateTutorialSteps(state.tutorialSteps || []);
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
