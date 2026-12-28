import { DEFAULT_GITHUB_CONFIG, DEFAULT_PREFS, STORAGE_KEYS } from './config.js?v=0.8.0';

const DB_NAME = 'eduflix-db';
const DB_VERSION = 1;
const STORE_EXPORTS = 'exports';

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB non supportato da questo browser.'));
  }

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_EXPORTS)) {
        const store = db.createObjectStore(STORE_EXPORTS, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('lessonId', 'lessonId', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Impossibile aprire IndexedDB.'));
  });

  return dbPromise;
}

export async function saveExport(record) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_EXPORTS, 'readwrite');
    const store = tx.objectStore(STORE_EXPORTS);
    const entry = {
      id: record.id || `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      lessonId: record.lessonId,
      lessonTitle: record.lessonTitle,
      filename: record.filename,
      mimeType: record.mimeType || 'video/webm',
      extension: record.extension || 'webm',
      sizeBytes: record.sizeBytes || (record.blob ? record.blob.size : 0),
      durationSec: record.durationSec || 0,
      presetId: record.presetId || 'web',
      presetLabel: record.presetLabel || 'Qualità Web',
      createdAt: record.createdAt || new Date().toISOString(),
      blob: record.blob,
      githubUpload: record.githubUpload || null,
    };
    const req = store.put(entry);
    req.onsuccess = () => resolve(entry);
    req.onerror = () => reject(req.error || new Error('Errore nel salvataggio in IndexedDB.'));
  });
}

export async function listExports() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_EXPORTS, 'readonly');
    const store = tx.objectStore(STORE_EXPORTS);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = Array.isArray(req.result) ? req.result : [];
      items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      resolve(items);
    };
    req.onerror = () => reject(req.error || new Error('Errore nella lettura dello storico IndexedDB.'));
  });
}

export async function getExport(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_EXPORTS, 'readonly');
    const store = tx.objectStore(STORE_EXPORTS);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error || new Error('Errore nel recupero del video esportato.'));
  });
}

export async function updateExport(id, patch) {
  const existing = await getExport(id);
  if (!existing) throw new Error('Esportazione non trovata in IndexedDB.');
  return saveExport({ ...existing, ...patch, id });
}

export async function deleteExport(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_EXPORTS, 'readwrite');
    const store = tx.objectStore(STORE_EXPORTS);
    const req = store.delete(id);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error || new Error('Errore durante l’eliminazione da IndexedDB.'));
  });
}

export async function getTotalStorageBytes() {
  const items = await listExports();
  return items.reduce((sum, item) => sum + (Number(item.sizeBytes) || 0), 0);
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let value = bytes;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

export function getGitHubConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GITHUB_CONFIG);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      token: typeof parsed.token === 'string' ? parsed.token.trim() : '',
      owner: typeof parsed.owner === 'string' ? parsed.owner.trim() : '',
      repo: typeof parsed.repo === 'string' ? parsed.repo.trim() : '',
      releaseTag:
        typeof parsed.releaseTag === 'string' && parsed.releaseTag.trim()
          ? parsed.releaseTag.trim()
          : DEFAULT_GITHUB_CONFIG.releaseTag,
    };
  } catch (err) {
    console.warn('[Storage] Lettura configurazione GitHub fallita:', err);
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export function saveGitHubConfig(cfg) {
  const clean = {
    token: (cfg.token || '').trim(),
    owner: (cfg.owner || '').trim(),
    repo: (cfg.repo || '').trim(),
    releaseTag: (cfg.releaseTag || DEFAULT_GITHUB_CONFIG.releaseTag).trim(),
  };
  localStorage.setItem(STORAGE_KEYS.GITHUB_CONFIG, JSON.stringify(clean));
  return clean;
}

export function getPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFS, ...parsed };
  } catch (err) {
    console.warn('[Storage] Lettura preferenze fallita:', err);
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(patch) {
  const next = { ...getPrefs(), ...patch };
  try {
    localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(next));
  } catch (err) {
    console.warn('[Storage] Salvataggio preferenze fallito:', err);
  }
  return next;
}

export function getContentSyncState() {
  const empty = {
    syncedCatalogUpdatedAt: '',
    lastCheckedAt: '',
    lessons: {},
  };
  try {
    if (typeof localStorage === 'undefined') return empty;
    const raw = localStorage.getItem(STORAGE_KEYS.CONTENT_SYNC);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      syncedCatalogUpdatedAt: typeof parsed?.syncedCatalogUpdatedAt === 'string' ? parsed.syncedCatalogUpdatedAt : '',
      lastCheckedAt: typeof parsed?.lastCheckedAt === 'string' ? parsed.lastCheckedAt : '',
      lessons: parsed?.lessons && typeof parsed.lessons === 'object' && !Array.isArray(parsed.lessons) ? parsed.lessons : {},
    };
  } catch (err) {
    console.warn('[Storage] Lettura stato sync lezioni fallita:', err);
    return empty;
  }
}

export function saveContentSyncState(nextState) {
  const clean = {
    syncedCatalogUpdatedAt: typeof nextState?.syncedCatalogUpdatedAt === 'string' ? nextState.syncedCatalogUpdatedAt : '',
    lastCheckedAt: typeof nextState?.lastCheckedAt === 'string' ? nextState.lastCheckedAt : '',
    lessons: nextState?.lessons && typeof nextState.lessons === 'object' && !Array.isArray(nextState.lessons) ? nextState.lessons : {},
  };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.CONTENT_SYNC, JSON.stringify(clean));
    }
  } catch (err) {
    console.warn('[Storage] Salvataggio stato sync lezioni fallito:', err);
  }
  return clean;
}
