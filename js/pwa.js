import { APP_VERSION } from './config.js';

export class PwaManager {
  constructor({ onUpdateAvailable, onInstallStateChange, onWakeLockChange }) {
    this.onUpdateAvailable = onUpdateAvailable;
    this.onInstallStateChange = onInstallStateChange;
    this.onWakeLockChange = onWakeLockChange;

    this._registration = null;
    this._waitingWorker = null;
    this._deferredPrompt = null;
    this._reloading = false;

    this._wakeLock = null;
    this._wakeLockDesired = false;
    this._wakeLockEnabled = true;

    this._init();
  }

  get isStandalone() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  get isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent);
  }

  get canPromptInstall() {
    return Boolean(this._deferredPrompt) && !this.isStandalone;
  }

  get wakeLockSupported() {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator && typeof navigator.wakeLock.request === 'function';
  }

  get wakeLockActive() {
    return Boolean(this._wakeLock && !this._wakeLock.released);
  }

  _init() {
    // Install prompt handling
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this._deferredPrompt = e;
      this._emitInstallState();
    });

    window.addEventListener('appinstalled', () => {
      this._deferredPrompt = null;
      this._emitInstallState();
    });

    this._emitInstallState();

    // Service Worker registration
    if ('serviceWorker' in navigator) {
      if (window.isSecureContext) {
        this._registerServiceWorker();
      } else {
        console.warn('[PWA] Service Worker saltato: contesto non sicuro (usa https:// o localhost).');
      }
    }

    // Check updates & re-acquire Wake Lock when returning to foreground
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (this._registration) {
          this._registration.update().catch((err) => {
            console.warn('[PWA] Controllo aggiornamenti SW fallito:', err);
          });
        }
        if (this._wakeLockDesired && this._wakeLockEnabled) {
          this.acquireWakeLock();
        }
      }
    });
  }

  _emitInstallState() {
    if (typeof this.onInstallStateChange === 'function') {
      this.onInstallStateChange({
        isStandalone: this.isStandalone,
        canPrompt: this.canPromptInstall,
        isIOS: this.isIOS,
      });
    }
  }

  async _registerServiceWorker() {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
      this._registration = reg;

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (this._reloading) return;
        this._reloading = true;
        window.location.reload();
      });

      if (reg.waiting && navigator.serviceWorker.controller) {
        await this._checkWaitingVersion(reg.waiting);
      }

      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            this._checkWaitingVersion(newWorker);
          }
        });
      });

      // Proactive update check on startup
      reg.update().catch((err) => console.warn('[PWA] SW update check failed:', err));
    } catch (err) {
      console.warn('SW registration failed:', err);
    }
  }

  async _checkWaitingVersion(worker) {
    try {
      const remoteVersion = await this._queryWorkerVersion(worker);
      if (remoteVersion && remoteVersion !== APP_VERSION) {
        this._waitingWorker = worker;
        if (typeof this.onUpdateAvailable === 'function') {
          this.onUpdateAvailable(remoteVersion);
        }
      }
    } catch (err) {
      console.warn('[PWA] Verifica versione waiting SW fallita:', err);
    }
  }

  _queryWorkerVersion(worker) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), 1800);
      try {
        const channel = new MessageChannel();
        channel.port1.onmessage = (event) => {
          clearTimeout(timer);
          resolve(event.data && event.data.type === 'SW_VERSION' ? event.data.version : null);
        };
        worker.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
      } catch {
        clearTimeout(timer);
        resolve(null);
      }
    });
  }

  applyUpdate() {
    if (!this._waitingWorker) {
      window.location.reload();
      return;
    }
    this._waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  }

  async promptInstall() {
    if (this.isStandalone) {
      return { outcome: 'already_installed', message: 'EduFlix è già installata su questo dispositivo.' };
    }

    if (this._deferredPrompt) {
      this._deferredPrompt.prompt();
      const choice = await this._deferredPrompt.userChoice;
      this._deferredPrompt = null;
      this._emitInstallState();
      if (choice.outcome === 'accepted') {
        return { outcome: 'accepted', message: 'Installazione avviata!' };
      }
      return { outcome: 'dismissed', message: 'Installazione annullata. Puoi riprovare in qualsiasi momento.' };
    }

    if (this.isIOS) {
      return {
        outcome: 'ios_guide',
        message: 'Su iOS/iPadOS: apri in Safari, tocca Condividi → Aggiungi alla schermata Home.',
      };
    }

    return {
      outcome: 'manual_guide',
      message:
        'Apri il menu del browser (⋮ → Installa app / Aggiungi alla schermata Home). Assicurati di non essere in modalità incognito.',
    };
  }

  setWakeLockEnabled(enabled) {
    this._wakeLockEnabled = Boolean(enabled);
    if (!this._wakeLockEnabled) {
      this.releaseWakeLock(false);
    } else if (this._wakeLockDesired) {
      this.acquireWakeLock();
    }
  }

  async acquireWakeLock() {
    this._wakeLockDesired = true;
    if (!this._wakeLockEnabled || !this.wakeLockSupported) {
      this._emitWakeLock();
      return false;
    }
    if (this.wakeLockActive) {
      this._emitWakeLock();
      return true;
    }
    try {
      this._wakeLock = await navigator.wakeLock.request('screen');
      this._wakeLock.addEventListener('release', () => {
        this._wakeLock = null;
        this._emitWakeLock();
      });
      this._emitWakeLock();
      return true;
    } catch (err) {
      console.warn('[PWA] Wake Lock non attivato:', err);
      this._wakeLock = null;
      this._emitWakeLock();
      return false;
    }
  }

  async releaseWakeLock(clearDesired = true) {
    if (clearDesired) this._wakeLockDesired = false;
    if (this._wakeLock) {
      try {
        await this._wakeLock.release();
      } catch {
        // ignore
      }
      this._wakeLock = null;
    }
    this._emitWakeLock();
  }

  _emitWakeLock() {
    if (typeof this.onWakeLockChange === 'function') {
      this.onWakeLockChange(this.wakeLockActive, this.wakeLockSupported);
    }
  }
}
