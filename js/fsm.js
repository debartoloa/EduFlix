export const APP_STATES = Object.freeze({
  BOOTING: 'BOOTING',
  CATALOG_LOADING: 'CATALOG_LOADING',
  CATALOG_READY: 'CATALOG_READY',
  CATALOG_ERROR: 'CATALOG_ERROR',
  PLAYER_LOADING: 'PLAYER_LOADING',
  PLAYER_ACTIVE: 'PLAYER_ACTIVE',
  PLAYER_ERROR: 'PLAYER_ERROR',
});

export const PLAYER_STATES = Object.freeze({
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  ENDED: 'ENDED',
  EXPORTING: 'EXPORTING',
  EXPORT_DONE: 'EXPORT_DONE',
  EXPORT_ERROR: 'EXPORT_ERROR',
  ERROR: 'ERROR',
});

export const APP_TRANSITIONS = Object.freeze({
  [APP_STATES.BOOTING]: [APP_STATES.CATALOG_LOADING, APP_STATES.CATALOG_ERROR],
  [APP_STATES.CATALOG_LOADING]: [APP_STATES.CATALOG_READY, APP_STATES.CATALOG_ERROR],
  [APP_STATES.CATALOG_ERROR]: [APP_STATES.CATALOG_LOADING],
  [APP_STATES.CATALOG_READY]: [APP_STATES.PLAYER_LOADING, APP_STATES.CATALOG_LOADING],
  [APP_STATES.PLAYER_LOADING]: [APP_STATES.PLAYER_ACTIVE, APP_STATES.PLAYER_ERROR, APP_STATES.CATALOG_READY],
  [APP_STATES.PLAYER_ACTIVE]: [APP_STATES.CATALOG_READY, APP_STATES.PLAYER_ERROR, APP_STATES.PLAYER_LOADING],
  [APP_STATES.PLAYER_ERROR]: [APP_STATES.PLAYER_LOADING, APP_STATES.CATALOG_READY],
});

export const PLAYER_TRANSITIONS = Object.freeze({
  [PLAYER_STATES.IDLE]: [PLAYER_STATES.LOADING],
  [PLAYER_STATES.LOADING]: [PLAYER_STATES.PLAYING, PLAYER_STATES.PAUSED, PLAYER_STATES.ERROR, PLAYER_STATES.IDLE],
  [PLAYER_STATES.PLAYING]: [PLAYER_STATES.PAUSED, PLAYER_STATES.ENDED, PLAYER_STATES.EXPORTING, PLAYER_STATES.ERROR, PLAYER_STATES.IDLE],
  [PLAYER_STATES.PAUSED]: [PLAYER_STATES.PLAYING, PLAYER_STATES.ENDED, PLAYER_STATES.EXPORTING, PLAYER_STATES.ERROR, PLAYER_STATES.IDLE],
  [PLAYER_STATES.ENDED]: [PLAYER_STATES.PLAYING, PLAYER_STATES.PAUSED, PLAYER_STATES.EXPORTING, PLAYER_STATES.IDLE],
  [PLAYER_STATES.EXPORTING]: [PLAYER_STATES.EXPORT_DONE, PLAYER_STATES.EXPORT_ERROR, PLAYER_STATES.PAUSED, PLAYER_STATES.PLAYING, PLAYER_STATES.IDLE],
  [PLAYER_STATES.EXPORT_DONE]: [PLAYER_STATES.PAUSED, PLAYER_STATES.PLAYING, PLAYER_STATES.EXPORTING, PLAYER_STATES.IDLE],
  [PLAYER_STATES.EXPORT_ERROR]: [PLAYER_STATES.PAUSED, PLAYER_STATES.PLAYING, PLAYER_STATES.EXPORTING, PLAYER_STATES.IDLE],
  [PLAYER_STATES.ERROR]: [PLAYER_STATES.LOADING, PLAYER_STATES.IDLE],
});

export class StateMachine {
  constructor(name, initialState, transitions) {
    this.name = name;
    this._state = initialState;
    this._transitions = transitions;
    this._listeners = new Set();
  }

  get state() {
    return this._state;
  }

  canTransition(nextState) {
    if (nextState === this._state) return true;
    const allowed = this._transitions[this._state] || [];
    return allowed.includes(nextState);
  }

  transitionTo(nextState, meta = {}) {
    if (nextState === this._state) return true;
    if (!this.canTransition(nextState)) {
      console.warn(`[FSM:${this.name}] Transizione non consentita: ${this._state} -> ${nextState}`, meta);
      return false;
    }
    const prevState = this._state;
    this._state = nextState;
    console.debug(`[FSM:${this.name}] ${prevState} -> ${nextState}`, meta);
    for (const listener of this._listeners) {
      try {
        listener(nextState, prevState, meta);
      } catch (err) {
        console.error(`[FSM:${this.name}] Errore nel listener:`, err);
      }
    }
    return true;
  }

  subscribe(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }
}
