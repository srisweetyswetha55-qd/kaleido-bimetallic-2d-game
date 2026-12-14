/**
 * Manages DOM updates for the in-game Heads-Up Display, guided tutorial checklist,
 * pause overlay, and level-complete / victory / game-over state modals.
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
