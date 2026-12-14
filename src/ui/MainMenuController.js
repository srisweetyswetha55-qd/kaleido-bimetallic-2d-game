/**
 * Controls the Main Menu DOM overlay, modal dialogs (Instructions / Settings),
 * keyboard navigation, and hover/click ripple effects.
 */
export class MainMenuController {
  /**
   * @param {{ settings: object, audio?: object, onPlay: Function, onReturnMenu: Function, onPulse?: Function }} options
   */
  constructor({ settings, audio = null, onPlay, onReturnMenu, onPulse }) {
    this.settings = settings;
    this.audio = audio;
    this.onPlay = onPlay;
    this.onReturnMenu = onReturnMenu;
    this.onPulse = onPulse || (() => {});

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

    // Keyboard navigation & Escape modal dismissal
    window.addEventListener('keydown', (event) => {
      if (this.overlay && this.overlay.classList.contains('is-hidden')) {
        if (event.code === 'Escape') {
          this.onReturnMenu();
        }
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
