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
export class GameStateManager {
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
