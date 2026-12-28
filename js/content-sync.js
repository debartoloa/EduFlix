import {
  CONTENT_CACHE_NAME,
  CONTENT_SYNC_CONFIG,
  getLessonRevision,
} from './config.js?v=0.8.3';
import {
  CONTENT_SYNC_STATES,
  CONTENT_SYNC_TRANSITIONS,
  StateMachine,
} from './fsm.js?v=0.8.3';
import {
  getContentSyncState,
  getPrefs,
  saveContentSyncState,
} from './storage.js?v=0.8.3';

export function computeLessonFingerprint(lesson) {
  if (!lesson || typeof lesson !== 'object') return '';
  return [
    lesson.id || '',
    lesson.module || '',
    lesson.thumbnail || '',
    lesson.durationSec || 0,
    lesson.chapterCount || 0,
    lesson.title || '',
    lesson.updatedAt || '',
    lesson.contentVersion || '',
  ].join('|');
}

export function diffCatalogLessons(remoteCatalog, currentCatalog = null, storedLessons = {}) {
  const remoteLessons = Array.isArray(remoteCatalog?.lessons) ? remoteCatalog.lessons : [];
  const remoteIds = new Set(remoteLessons.map((l) => l?.id).filter(Boolean));
  const currentIds = new Set(
    Array.isArray(currentCatalog?.lessons) ? currentCatalog.lessons.map((l) => l.id) : []
  );

  const newLessons = [];
  const updatedLessons = [];
  const pendingOfflineLessons = [];

  for (const lesson of remoteLessons) {
    if (!lesson || !lesson.id) continue;
    const fp = computeLessonFingerprint(lesson);
    const saved = storedLessons?.[lesson.id];

    if (!saved || (currentIds.size > 0 && !currentIds.has(lesson.id))) {
      newLessons.push(lesson);
    } else if (saved.fingerprint !== fp) {
      updatedLessons.push(lesson);
    } else if (!saved.offlineReady) {
      pendingOfflineLessons.push(lesson);
    }
  }

  // Detect lessons deleted remotely on GitHub (present locally in store or UI, absent in remote catalog.json)
  const knownLocalIds = new Set([...Object.keys(storedLessons || {}), ...currentIds]);
  const removedLessonIds = [...knownLocalIds].filter((id) => id && !remoteIds.has(id));

  return { newLessons, updatedLessons, pendingOfflineLessons, removedLessonIds };
}

function classifyNetworkError(err) {
  if (!err) return 'Errore di rete sconosciuto.';
  if (err.name === 'AbortError') {
    return 'Timeout di rete (10s): il server non risponde. Controlla la connessione e riprova.';
  }
  if (err.name === 'TypeError') {
    return 'Errore di rete: impossibile contattare il server. Verifica connessione o firewall.';
  }
  return err.message || 'Errore imprevisto durante la verifica del catalogo.';
}

function pickPreferredAudioTrack(audioTracks, preferredVoiceURI = '') {
  if (!Array.isArray(audioTracks) || !audioTracks.length) return null;
  if (preferredVoiceURI) {
    const exact = audioTracks.find((t) => t.id === preferredVoiceURI);
    if (exact) return exact;
  }
  return (
    audioTracks.find((t) => t.id === 'neural-it-william') ||
    audioTracks.find((t) => t.lang === 'it') ||
    audioTracks[0]
  );
}

export class ContentSyncManager {
  constructor({ onStateChange, onUpdatesDetected, onCatalogUpdated } = {}) {
    this.onStateChange = onStateChange;
    this.onUpdatesDetected = onUpdatesDetected;
    this.onCatalogUpdated = onCatalogUpdated;

    this.fsm = new StateMachine(
      'CONTENT_SYNC',
      CONTENT_SYNC_STATES.IDLE,
      CONTENT_SYNC_TRANSITIONS
    );

    this.currentCatalog = null;
    this.remoteCatalog = null;
    this.newLessons = [];
    this.updatedLessons = [];
    this.pendingOfflineLessons = [];

    const initialStore = getContentSyncState();
    this.lastCheckedAt = initialStore.lastCheckedAt || '';
    this.lastError = null;
    this.lastErrorPhase = null; // 'check' | 'download' | null
    this.progress = null;

    this._lastCheckTs = 0;
    this._lastNotifiedKey = '';
    this._autoTimer = null;
    this._bootTimer = null;
    this._boundVisibility = null;
    this._boundOnline = null;
  }

  get state() {
    return this.fsm.state;
  }

  getSnapshot() {
    const store = getContentSyncState();
    return {
      state: this.fsm.state,
      currentCatalog: this.currentCatalog,
      remoteCatalog: this.remoteCatalog,
      newLessons: this.newLessons,
      updatedLessons: this.updatedLessons,
      pendingOfflineLessons: this.pendingOfflineLessons,
      storedLessons: store.lessons,
      lastCheckedAt: this.lastCheckedAt,
      lastError: this.lastError,
      lastErrorPhase: this.lastErrorPhase,
      progress: this.progress,
    };
  }

  _emitState() {
    if (typeof this.onStateChange === 'function') {
      this.onStateChange(this.getSnapshot());
    }
  }

  getLessonStatusSets() {
    const store = getContentSyncState();
    const newLessonIds = new Set(this.newLessons.map((l) => l.id));
    const updatedLessonIds = new Set(this.updatedLessons.map((l) => l.id));
    const offlineReadyIds = new Set(
      Object.entries(store.lessons)
        .filter(([, meta]) => Boolean(meta?.offlineReady))
        .map(([id]) => id)
    );
    return { newLessonIds, updatedLessonIds, offlineReadyIds };
  }

  initWithCatalog(catalog) {
    this.currentCatalog = catalog;
    this.remoteCatalog = catalog;

    const store = getContentSyncState();
    const lessons = Array.isArray(catalog?.lessons) ? catalog.lessons : [];

    // Seed baseline on very first visit to avoid false-positive "N new lessons" alert
    if (Object.keys(store.lessons).length === 0) {
      const seededLessons = {};
      for (const lesson of lessons) {
        if (!lesson?.id) continue;
        seededLessons[lesson.id] = {
          fingerprint: computeLessonFingerprint(lesson),
          offlineReady: false,
          downloadedAt: '',
        };
      }
      saveContentSyncState({
        syncedCatalogUpdatedAt: catalog?.updatedAt || '',
        lastCheckedAt: new Date().toISOString(),
        lessons: seededLessons,
      });
      this.lastCheckedAt = new Date().toISOString();
      this.newLessons = [];
      this.updatedLessons = [];
      this.pendingOfflineLessons = lessons.slice();
      this.fsm.transitionTo(CONTENT_SYNC_STATES.UP_TO_DATE, { seeded: true });
      this._emitState();
      return;
    }

    const diff = diffCatalogLessons(catalog, catalog, store.lessons);
    if (diff.removedLessonIds.length > 0) {
      this._pruneRemovedLessons(diff.removedLessonIds, catalog);
    }
    this.newLessons = diff.newLessons;
    this.updatedLessons = diff.updatedLessons;
    this.pendingOfflineLessons = diff.pendingOfflineLessons;

    if (this.newLessons.length + this.updatedLessons.length > 0) {
      this.fsm.transitionTo(CONTENT_SYNC_STATES.UPDATES_AVAILABLE, {
        newCount: this.newLessons.length,
        updatedCount: this.updatedLessons.length,
      });
      this._notifyUpdatesIfNeeded(true);
    } else {
      this.fsm.transitionTo(CONTENT_SYNC_STATES.UP_TO_DATE);
    }
    this._emitState();
  }

  _notifyUpdatesIfNeeded(forceNotify = false) {
    const combined = [...this.newLessons, ...this.updatedLessons];
    if (!combined.length || typeof this.onUpdatesDetected !== 'function') return;
    const key = combined.map((l) => `${l.id}:${computeLessonFingerprint(l)}`).join('||');
    if (forceNotify || key !== this._lastNotifiedKey) {
      this._lastNotifiedKey = key;
      this.onUpdatesDetected(this.getSnapshot());
    }
  }

  startAutoCheck() {
    if (typeof window === 'undefined' || this._autoTimer) return;

    this._bootTimer = setTimeout(() => {
      if (navigator.onLine !== false) {
        this.checkForUpdates({ silent: true, force: true });
      }
    }, 4000);

    this._autoTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine !== false) {
        this.checkForUpdates({ silent: true });
      }
    }, CONTENT_SYNC_CONFIG.CHECK_INTERVAL_MS);

    this._boundVisibility = () => {
      if (document.visibilityState === 'visible' && navigator.onLine !== false) {
        this.checkForUpdates({ silent: true });
      }
    };
    this._boundOnline = () => {
      this.checkForUpdates({ silent: true, force: true });
    };

    document.addEventListener('visibilitychange', this._boundVisibility);
    window.addEventListener('online', this._boundOnline);
  }

  stopAutoCheck() {
    if (this._bootTimer) {
      clearTimeout(this._bootTimer);
      this._bootTimer = null;
    }
    if (this._autoTimer) {
      clearInterval(this._autoTimer);
      this._autoTimer = null;
    }
    if (this._boundVisibility && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._boundVisibility);
      this._boundVisibility = null;
    }
    if (this._boundOnline && typeof window !== 'undefined') {
      window.removeEventListener('online', this._boundOnline);
      this._boundOnline = null;
    }
  }

  async checkForUpdates({ silent = false, force = false } = {}) {
    if (
      this.fsm.state === CONTENT_SYNC_STATES.CHECKING ||
      this.fsm.state === CONTENT_SYNC_STATES.DOWNLOADING
    ) {
      return this.getSnapshot();
    }

    if (
      silent &&
      !force &&
      Date.now() - this._lastCheckTs < CONTENT_SYNC_CONFIG.MIN_AUTO_CHECK_GAP_MS
    ) {
      return this.getSnapshot();
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (!silent) {
        this.lastError =
          'Sei offline: nessuna connessione di rete disponibile. Connettiti a Internet e riprova.';
        this.lastErrorPhase = 'check';
        this.fsm.transitionTo(CONTENT_SYNC_STATES.ERROR, { reason: 'offline' });
        this._emitState();
      }
      return this.getSnapshot();
    }

    const prevState = this.fsm.state;
    this.lastError = null;
    this.lastErrorPhase = null;
    this.fsm.transitionTo(CONTENT_SYNC_STATES.CHECKING, { silent });
    this._emitState();

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller
      ? setTimeout(() => controller.abort(), CONTENT_SYNC_CONFIG.FETCH_TIMEOUT_MS)
      : null;

    try {
      const res = await fetch(`./catalog.json?t=${Date.now()}`, {
        cache: 'no-store',
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} — Impossibile raggiungere catalog.json.`);
      }
      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error('Errore parsing JSON: catalog.json non è valido.');
      }
      if (!data || !Array.isArray(data.lessons)) {
        throw new Error('Formato catalog.json non valido: array "lessons" mancante.');
      }

      this.remoteCatalog = data;
      this._lastCheckTs = Date.now();
      this.lastCheckedAt = new Date().toISOString();

      const store = getContentSyncState();
      saveContentSyncState({
        ...store,
        lastCheckedAt: this.lastCheckedAt,
      });

      const diff = diffCatalogLessons(data, this.currentCatalog, store.lessons);
      if (diff.removedLessonIds.length > 0) {
        await this._pruneRemovedLessons(diff.removedLessonIds, data);
      }

      const refreshedStore = getContentSyncState();
      const postDiff = diffCatalogLessons(data, this.currentCatalog, refreshedStore.lessons);
      this.newLessons = postDiff.newLessons;
      this.updatedLessons = postDiff.updatedLessons;
      this.pendingOfflineLessons = postDiff.pendingOfflineLessons;

      if (this.newLessons.length + this.updatedLessons.length > 0) {
        this.fsm.transitionTo(CONTENT_SYNC_STATES.UPDATES_AVAILABLE, {
          newCount: this.newLessons.length,
          updatedCount: this.updatedLessons.length,
        });
        this._notifyUpdatesIfNeeded(!silent);
      } else {
        this.fsm.transitionTo(CONTENT_SYNC_STATES.UP_TO_DATE);
      }

      this._emitState();
      return this.getSnapshot();
    } catch (err) {
      const msg = classifyNetworkError(err);
      if (!silent) {
        this.lastError = msg;
        this.lastErrorPhase = 'check';
        this.fsm.transitionTo(CONTENT_SYNC_STATES.ERROR, { error: msg });
        this._emitState();
      } else {
        console.warn('[ContentSync] Verifica automatica silenziosa fallita:', msg);
        const fallbackState =
          prevState === CONTENT_SYNC_STATES.IDLE
            ? CONTENT_SYNC_STATES.UP_TO_DATE
            : prevState;
        this.fsm.transitionTo(fallbackState);
        this._emitState();
      }
      return this.getSnapshot();
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  async _openContentCache() {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    try {
      return await window.caches.open(CONTENT_CACHE_NAME);
    } catch (err) {
      console.warn('[ContentSync] Cache API non disponibile:', err);
      return null;
    }
  }

  async _purgeLessonFromCache(cache, lessonId) {
    if (!cache || !lessonId) return 0;
    let deleted = 0;
    try {
      const keys = await cache.keys();
      const modSuffix = `/lessons/${lessonId}.js`;
      const audioSeg = `/lessons/audio/${lessonId}/`;
      const thumbSuffix = `/assets/thumbnails/${lessonId}.png`;
      for (const req of keys) {
        const pathname = new URL(req.url).pathname;
        if (
          pathname.endsWith(modSuffix) ||
          pathname.includes(audioSeg) ||
          pathname.endsWith(thumbSuffix)
        ) {
          const ok = await cache.delete(req);
          if (ok) deleted += 1;
        }
      }
    } catch (err) {
      console.warn('[ContentSync] Pulizia cache fallita per lezione:', lessonId, err);
    }
    return deleted;
  }

  async _pruneRemovedLessons(removedIds, remoteCatalog) {
    if (!Array.isArray(removedIds) || !removedIds.length) return;
    const removedSet = new Set(removedIds);
    const cache = await this._openContentCache();
    const store = getContentSyncState();

    for (const id of removedIds) {
      await this._purgeLessonFromCache(cache, id);
      delete store.lessons[id];
    }
    saveContentSyncState(store);

    if (this.currentCatalog && Array.isArray(this.currentCatalog.lessons)) {
      this.currentCatalog = {
        ...this.currentCatalog,
        lessons: this.currentCatalog.lessons.filter((l) => !removedSet.has(l.id)),
      };
    }

    if (cache && this.currentCatalog) {
      try {
        const catalogUrl = new URL('./catalog.json', document.baseURI);
        const canonicalCatalogReq = new Request(`${catalogUrl.origin}${catalogUrl.pathname}`);
        await cache.put(
          canonicalCatalogReq,
          new Response(JSON.stringify(this.currentCatalog, null, 2), {
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          })
        );
      } catch (err) {
        console.warn('[ContentSync] Aggiornamento catalog.json in cache fallito:', err);
      }
    }

    if (typeof this.onCatalogUpdated === 'function' && this.currentCatalog) {
      this.onCatalogUpdated(this.currentCatalog, []);
    }
  }

  async _fetchAndCache(cache, relUrl, rev, { optional = false } = {}) {
    const baseUrl = new URL(relUrl, document.baseURI);
    const canonicalUrl = `${baseUrl.origin}${baseUrl.pathname}`;
    const fetchUrl = rev ? `${canonicalUrl}?rev=${rev}` : `${canonicalUrl}?t=${Date.now()}`;

    const res = await fetch(fetchUrl, { cache: 'no-store' });
    if (!res.ok) {
      if (optional && res.status === 404) return { ok: false, bytes: 0, response: null };
      throw new Error(`HTTP ${res.status} durante il download di ${relUrl}`);
    }

    const buf = await res.clone().arrayBuffer();
    if (cache) {
      try {
        await cache.put(new Request(canonicalUrl), res.clone());
      } catch (err) {
        console.warn('[ContentSync] Salvataggio cache fallito per:', relUrl, err);
      }
    }
    return { ok: true, bytes: buf.byteLength, response: res };
  }

  async downloadLessons(mode = 'updates') {
    if (
      this.fsm.state === CONTENT_SYNC_STATES.CHECKING ||
      this.fsm.state === CONTENT_SYNC_STATES.DOWNLOADING
    ) {
      return this.getSnapshot();
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.lastError =
        'Sei offline: impossibile scaricare le lezioni senza connessione Internet.';
      this.lastErrorPhase = 'download';
      this.fsm.transitionTo(CONTENT_SYNC_STATES.ERROR, { reason: 'offline' });
      this._emitState();
      return this.getSnapshot();
    }

    const targets =
      mode === 'all'
        ? [...this.newLessons, ...this.updatedLessons, ...this.pendingOfflineLessons]
        : [...this.newLessons, ...this.updatedLessons];

    if (!targets.length) {
      if (this.remoteCatalog && this.remoteCatalog !== this.currentCatalog) {
        this.currentCatalog = this.remoteCatalog;
        this.onCatalogUpdated?.(this.remoteCatalog, []);
      }
      this.fsm.transitionTo(CONTENT_SYNC_STATES.UP_TO_DATE);
      this._emitState();
      return this.getSnapshot();
    }

    this.lastError = null;
    this.lastErrorPhase = null;
    this.progress = {
      percent: 0,
      completedFiles: 0,
      totalFiles: targets.length * 3,
      phase: 'Preparazione download lezioni...',
      bytesDownloaded: 0,
    };
    this.fsm.transitionTo(CONTENT_SYNC_STATES.DOWNLOADING, { count: targets.length, mode });
    this._emitState();

    const cache = await this._openContentCache();
    const store = getContentSyncState();
    const prefs = getPrefs();
    const downloaded = [];
    let completedFiles = 0;
    let totalFiles = targets.length * 3;
    let totalBytes = 0;

    const updateProgress = (phase) => {
      const pct = totalFiles > 0 ? Math.min(100, Math.round((completedFiles / totalFiles) * 100)) : 0;
      this.progress = {
        percent: pct,
        completedFiles,
        totalFiles,
        phase,
        bytesDownloaded: totalBytes,
      };
      this._emitState();
    };

    try {
      const updatedIdSet = new Set(this.updatedLessons.map((l) => l.id));
      for (let i = 0; i < targets.length; i += 1) {
        const lesson = targets[i];
        const rev = getLessonRevision(lesson, this.remoteCatalog);
        const label = `[${i + 1}/${targets.length}] ${lesson.title}`;
        let lessonBytes = 0;
        let lessonAssetCount = 0;

        // Prune old cached files before downloading updated lesson (prevents stale audio/assets)
        if (updatedIdSet.has(lesson.id)) {
          await this._purgeLessonFromCache(cache, lesson.id);
        }

        // 1. Lesson JS module
        updateProgress(`Download modulo: ${label}...`);
        const modResult = await this._fetchAndCache(cache, lesson.module, rev);
        completedFiles += 1;
        lessonBytes += modResult.bytes;
        totalBytes += modResult.bytes;
        lessonAssetCount += 1;

        // 2. Thumbnail PNG
        const thumbUrl = lesson.thumbnail || `./assets/thumbnails/${lesson.id}.png`;
        updateProgress(`Download copertina: ${label}...`);
        const thumbResult = await this._fetchAndCache(cache, thumbUrl, rev, { optional: true });
        completedFiles += 1;
        lessonBytes += thumbResult.bytes;
        totalBytes += thumbResult.bytes;
        if (thumbResult.ok) lessonAssetCount += 1;

        // 3. timing.json
        const timingUrl = `./lessons/audio/${lesson.id}/timing.json`;
        updateProgress(`Download sincronizzazione: ${label}...`);
        const timingResult = await this._fetchAndCache(cache, timingUrl, rev, { optional: true });
        completedFiles += 1;
        lessonBytes += timingResult.bytes;
        totalBytes += timingResult.bytes;
        if (timingResult.ok) lessonAssetCount += 1;

        // 4. Default/preferred Italian neural voice track MP3s
        try {
          const modUrl = new URL(`${lesson.module}?rev=${rev}`, document.baseURI).href;
          const mod = await import(modUrl);
          const track = pickPreferredAudioTrack(mod?.manifest?.audioTracks, prefs.voiceURI);
          if (track && Array.isArray(track.files) && track.files.length) {
            totalFiles += track.files.length;
            updateProgress(`Download voce "${track.label}": ${label}...`);
            for (let f = 0; f < track.files.length; f += 1) {
              const mp3Res = await this._fetchAndCache(cache, track.files[f], rev, { optional: true });
              completedFiles += 1;
              lessonBytes += mp3Res.bytes;
              totalBytes += mp3Res.bytes;
              if (mp3Res.ok) lessonAssetCount += 1;
              updateProgress(`Download audio (${f + 1}/${track.files.length}): ${lesson.title}`);
            }
          }
        } catch (err) {
          console.warn('[ContentSync] Pre-download audio saltato per:', lesson.id, err);
        }

        // Persist incrementally after each lesson succeeds
        store.lessons[lesson.id] = {
          fingerprint: computeLessonFingerprint(lesson),
          offlineReady: Boolean(cache),
          downloadedAt: new Date().toISOString(),
          assetCount: lessonAssetCount,
          bytesDownloaded: lessonBytes,
        };
        saveContentSyncState(store);
        downloaded.push(lesson);
        updateProgress(`Completata: ${lesson.title}`);
      }

      // Cache canonical catalog.json so offline reload shows all newly downloaded lessons
      if (cache && this.remoteCatalog) {
        const catalogUrl = new URL('./catalog.json', document.baseURI);
        const canonicalCatalogReq = new Request(`${catalogUrl.origin}${catalogUrl.pathname}`);
        await cache.put(
          canonicalCatalogReq,
          new Response(JSON.stringify(this.remoteCatalog, null, 2), {
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          })
        );
      }

      store.syncedCatalogUpdatedAt = this.remoteCatalog?.updatedAt || '';
      store.lastCheckedAt = new Date().toISOString();
      this.lastCheckedAt = store.lastCheckedAt;
      saveContentSyncState(store);

      this.currentCatalog = this.remoteCatalog;
      const diff = diffCatalogLessons(this.remoteCatalog, this.currentCatalog, store.lessons);
      this.newLessons = diff.newLessons;
      this.updatedLessons = diff.updatedLessons;
      this.pendingOfflineLessons = diff.pendingOfflineLessons;
      this._lastNotifiedKey = '';

      this.progress = {
        percent: 100,
        completedFiles: totalFiles,
        totalFiles,
        phase: 'Download completato!',
        bytesDownloaded: totalBytes,
      };
      this.fsm.transitionTo(CONTENT_SYNC_STATES.UP_TO_DATE, { downloaded: downloaded.length });
      this._emitState();

      if (typeof this.onCatalogUpdated === 'function') {
        this.onCatalogUpdated(this.remoteCatalog, downloaded);
      }
      return this.getSnapshot();
    } catch (err) {
      const msg = classifyNetworkError(err);
      this.lastError = msg;
      this.lastErrorPhase = 'download';
      this.fsm.transitionTo(CONTENT_SYNC_STATES.ERROR, { error: msg });
      this._emitState();
      return this.getSnapshot();
    }
  }
}
