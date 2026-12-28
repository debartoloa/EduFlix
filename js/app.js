import { APP_VERSION, EXPORT_PRESETS, getLessonRevision } from './config.js?v=0.8.4';
import {
  APP_STATES,
  APP_TRANSITIONS,
  CONTENT_SYNC_STATES,
  StateMachine,
} from './fsm.js?v=0.8.4';
import {
  deleteExport,
  formatBytes,
  getGitHubConfig,
  getPrefs,
  listExports,
  saveExport,
  saveGitHubConfig,
  savePrefs,
  updateExport,
} from './storage.js?v=0.8.4';
import { testConnection, uploadAssetToRelease } from './github-api.js?v=0.8.4';
import { CatalogManager } from './catalog.js?v=0.8.4';
import { ContentSyncManager } from './content-sync.js?v=0.8.4';
import { LessonPlayer } from './player.js?v=0.8.4';
import { PwaManager } from './pwa.js?v=0.8.4';

const appFsm = new StateMachine('APP', APP_STATES.BOOTING, APP_TRANSITIONS);
let prefs = getPrefs();
let activeDetailLesson = null;
let previewObjectUrls = [];
let catalogRef = null;

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3800);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  if (id === 'history-modal') {
    previewObjectUrls.forEach((u) => URL.revokeObjectURL(u));
    previewObjectUrls = [];
  }
  const anyOpen = document.querySelector('.modal-backdrop:not(.hidden)');
  if (!anyOpen) document.body.classList.remove('modal-open');
}

function setVersionBadges() {
  const headerBadge = document.getElementById('header-version-badge');
  const footerBadge = document.getElementById('footer-version-badge');
  if (headerBadge) headerBadge.textContent = `v${APP_VERSION}`;
  if (footerBadge) footerBadge.textContent = `v${APP_VERSION}`;
}

async function refreshHistoryCount() {
  const badge = document.getElementById('history-count-badge');
  if (!badge) return;
  try {
    const items = await listExports();
    badge.textContent = String(items.length);
    badge.classList.toggle('hidden', items.length === 0);
  } catch (err) {
    console.warn('[App] Lettura conteggio storico fallita:', err);
  }
}

async function renderHistoryModal() {
  const listEl = document.getElementById('history-list');
  const totalEl = document.getElementById('history-total-info');
  if (!listEl || !totalEl) return;

  previewObjectUrls.forEach((u) => URL.revokeObjectURL(u));
  previewObjectUrls = [];
  listEl.innerHTML = '<div class="status-banner loading"><div class="spinner inline"></div><span>Caricamento storico locale...</span></div>';

  try {
    const items = await listExports();
    const totalBytes = items.reduce((s, x) => s + (x.sizeBytes || 0), 0);
    totalEl.textContent = `${items.length} video salvati • ${formatBytes(totalBytes)} usati in IndexedDB`;

    if (!items.length) {
      listEl.innerHTML = `
        <div class="empty-results">
          <h3>Nessun video esportato</h3>
          <p>Apri una lezione 3D e clicca su <strong>Esporta Video</strong> per generare e salvare un file scaricabile qui.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'export-item';

      const dateStr = new Date(item.createdAt).toLocaleString('it-IT');
      const top = document.createElement('div');
      top.className = 'export-item-top';
      top.innerHTML = `
        <div>
          <h4 class="export-item-title">${item.lessonTitle || item.lessonId}</h4>
          <div class="export-item-meta">${item.filename} • ${formatBytes(item.sizeBytes)} • ${item.presetLabel} • ${dateStr}</div>
        </div>
        <span class="badge ${item.githubUpload ? 'green' : ''}">${item.githubUpload ? 'Su GitHub' : 'Locale'}</span>
      `;
      card.appendChild(top);

      if (item.blob) {
        const video = document.createElement('video');
        video.className = 'export-preview-video';
        video.controls = true;
        video.preload = 'metadata';
        const url = URL.createObjectURL(item.blob);
        previewObjectUrls.push(url);
        video.src = url;
        card.appendChild(video);
      }

      const statusBox = document.createElement('div');
      statusBox.className = 'status-banner hidden';
      if (item.githubUpload && item.githubUpload.assetUrl) {
        statusBox.className = 'status-banner success';
        statusBox.innerHTML = `Caricato su Release <strong>${item.githubUpload.releaseTag}</strong>: <a href="${item.githubUpload.assetUrl}" target="_blank" rel="noopener noreferrer">Scarica asset</a>`;
      }
      card.appendChild(statusBox);

      const progressWrap = document.createElement('div');
      progressWrap.className = 'hidden';
      progressWrap.innerHTML = `
        <div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>
        <div class="progress-stats"><span class="up-phase">Preparazione...</span><span class="up-pct">0%</span></div>
      `;
      card.appendChild(progressWrap);

      const actions = document.createElement('div');
      actions.className = 'export-item-actions';

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-secondary btn-sm';
      dlBtn.textContent = 'Scarica file';
      dlBtn.addEventListener('click', () => {
        if (!item.blob) return;
        const u = URL.createObjectURL(item.blob);
        const a = document.createElement('a');
        a.href = u;
        a.download = item.filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
      });

      const ghBtn = document.createElement('button');
      ghBtn.type = 'button';
      ghBtn.className = 'btn btn-primary btn-sm';
      ghBtn.textContent = item.githubUpload ? 'Ricarica su GitHub' : 'Carica su GitHub';
      ghBtn.addEventListener('click', async () => {
        const cfg = getGitHubConfig();
        if (!cfg.token || !cfg.owner || !cfg.repo) {
          closeModal('history-modal');
          openModal('settings-modal');
          showToast('Configura prima Token, Owner e Repository GitHub.', 'error');
          return;
        }

        ghBtn.disabled = true;
        delBtn.disabled = true;
        progressWrap.classList.remove('hidden');
        statusBox.className = 'status-banner loading';
        statusBox.innerHTML = '<div class="spinner inline"></div><span>Upload verso GitHub Releases in corso...</span>';

        const fill = progressWrap.querySelector('.progress-fill');
        const phaseEl = progressWrap.querySelector('.up-phase');
        const pctEl = progressWrap.querySelector('.up-pct');

        try {
          const uploaded = await uploadAssetToRelease(item, cfg, (pct, phase) => {
            if (fill) fill.style.width = `${pct}%`;
            if (pctEl) pctEl.textContent = `${pct}%`;
            if (phaseEl) phaseEl.textContent = phase;
          });
          await updateExport(item.id, { githubUpload: uploaded });
          statusBox.className = 'status-banner success';
          statusBox.innerHTML = `Upload completato su Release <strong>${uploaded.releaseTag}</strong>: <a href="${uploaded.assetUrl}" target="_blank" rel="noopener noreferrer">Apri asset</a>`;
          showToast('Video caricato su GitHub Releases!', 'success');
          ghBtn.disabled = false;
          delBtn.disabled = false;
          progressWrap.classList.add('hidden');
        } catch (err) {
          statusBox.className = 'status-banner error';
          statusBox.textContent = err.message || 'Errore durante l’upload su GitHub.';
          progressWrap.classList.add('hidden');
          ghBtn.disabled = false;
          delBtn.disabled = false;
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.textContent = 'Elimina';
      delBtn.addEventListener('click', async () => {
        try {
          await deleteExport(item.id);
          await refreshHistoryCount();
          await renderHistoryModal();
          showToast('Esportazione eliminata dallo storico locale.');
        } catch (err) {
          showToast(`Errore eliminazione: ${err.message}`, 'error');
        }
      });

      actions.append(dlBtn, ghBtn, delBtn);
      card.appendChild(actions);
      listEl.appendChild(card);
    });
  } catch (err) {
    listEl.innerHTML = `<div class="status-banner error">Errore lettura storico IndexedDB: ${err.message}</div>`;
  }
}

async function openLessonDetail(lesson) {
  activeDetailLesson = lesson;
  const titleEl = document.getElementById('detail-modal-title');
  const metaEl = document.getElementById('detail-meta');
  const descEl = document.getElementById('detail-description');
  const chEl = document.getElementById('detail-chapters');
  const tagsEl = document.getElementById('detail-tags');

  if (titleEl) titleEl.textContent = lesson.title;
  if (descEl) descEl.textContent = lesson.description || lesson.shortDescription;
  if (metaEl) {
    metaEl.innerHTML = `
      <span class="badge red">${lesson.subjectLabel}</span>
      <span class="badge">${lesson.ageLabel}</span>
      <span class="badge">Durata ${lesson.durationLabel}</span>
      <span class="badge green">Livello ${lesson.level || 'Base'}</span>
    `;
  }
  if (tagsEl) {
    tagsEl.innerHTML = (lesson.tags || []).map((t) => `<span class="badge">#${t}</span>`).join('');
  }
  if (chEl) {
    chEl.innerHTML = '<div class="status-banner loading"><div class="spinner inline"></div><span>Caricamento capitoli...</span></div>';
    try {
      const rev = getLessonRevision(lesson, catalogRef?.catalog || null);
      const moduleUrl = new URL(`${lesson.module}?rev=${rev}`, document.baseURI).href;
      const mod = await import(moduleUrl);
      const chapters = mod.manifest?.chapters || [];
      chEl.innerHTML = chapters
        .map(
          (c) => `
          <div class="chapter-list-item">
            <span class="chapter-time">${Math.round(c.startSec)}s</span>
            <strong>${c.title}</strong>
          </div>
        `
        )
        .join('');
    } catch (err) {
      chEl.innerHTML = `<div class="status-banner error">Impossibile leggere i capitoli: ${err.message}</div>`;
    }
  }

  openModal('detail-modal');
}

function hydrateSettingsModal() {
  const cfg = getGitHubConfig();
  const tokenEl = document.getElementById('gh-token');
  const ownerEl = document.getElementById('gh-owner');
  const repoEl = document.getElementById('gh-repo');
  const tagEl = document.getElementById('gh-tag');
  const wakeToggle = document.getElementById('pref-wakelock-toggle');
  const presetSel = document.getElementById('pref-preset-select');

  if (tokenEl) tokenEl.value = cfg.token;
  if (ownerEl) ownerEl.value = cfg.owner;
  if (repoEl) repoEl.value = cfg.repo;
  if (tagEl) tagEl.value = cfg.releaseTag;
  if (wakeToggle) wakeToggle.setAttribute('aria-checked', String(prefs.wakeLockEnabled !== false));
  if (presetSel && EXPORT_PRESETS[prefs.exportPreset]) presetSel.value = prefs.exportPreset;
}

function formatCheckedTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function renderSyncUI(snapshot) {
  const headerBtn = document.getElementById('lessons-sync-btn');
  const badge = document.getElementById('lessons-sync-badge');
  const statusBanner = document.getElementById('sync-status-banner');
  const progressWrap = document.getElementById('sync-progress-wrap');
  const progressFill = document.getElementById('sync-progress-fill');
  const progressPhase = document.getElementById('sync-progress-phase');
  const progressPct = document.getElementById('sync-progress-pct');
  const downloadBtn = document.getElementById('sync-download-btn');
  const checkBtn = document.getElementById('sync-check-btn');
  const offlineAllBtn = document.getElementById('sync-offline-all-btn');
  const retryBtn = document.getElementById('sync-retry-btn');
  const listEl = document.getElementById('sync-lessons-list');

  const newCount = snapshot.newLessons.length;
  const updatedCount = snapshot.updatedLessons.length;
  const pendingUpdates = newCount + updatedCount;
  const pendingOffline = snapshot.pendingOfflineLessons.length;
  const isBusy =
    snapshot.state === CONTENT_SYNC_STATES.CHECKING ||
    snapshot.state === CONTENT_SYNC_STATES.DOWNLOADING;

  // Header indicator & badge
  if (headerBtn) {
    headerBtn.classList.toggle('has-updates', pendingUpdates > 0 && !isBusy);
    headerBtn.classList.toggle('is-spinning', isBusy);
  }
  if (badge) {
    badge.textContent = String(pendingUpdates);
    badge.classList.toggle('hidden', pendingUpdates === 0);
  }

  // Buttons enabled/disabled during async work
  if (downloadBtn) downloadBtn.disabled = isBusy;
  if (checkBtn) checkBtn.disabled = isBusy;
  if (offlineAllBtn) offlineAllBtn.disabled = isBusy;
  if (retryBtn) retryBtn.disabled = isBusy;

  // Progress bar
  if (progressWrap) {
    progressWrap.classList.toggle('hidden', snapshot.state !== CONTENT_SYNC_STATES.DOWNLOADING);
  }
  if (snapshot.state === CONTENT_SYNC_STATES.DOWNLOADING && snapshot.progress) {
    if (progressFill) progressFill.style.width = `${snapshot.progress.percent}%`;
    if (progressPct) progressPct.textContent = `${snapshot.progress.percent}%`;
    if (progressPhase) {
      const sizeTxt =
        snapshot.progress.bytesDownloaded > 0
          ? ` • ${formatBytes(snapshot.progress.bytesDownloaded)}`
          : '';
      progressPhase.textContent = `${snapshot.progress.phase}${sizeTxt}`;
    }
  }

  // Single dominant CTA & explicit state banner
  const setCheckStyle = (primary) => {
    if (!checkBtn) return;
    checkBtn.classList.toggle('btn-primary', primary);
    checkBtn.classList.toggle('btn-secondary', !primary);
  };

  const checkedSuffix = snapshot.lastCheckedAt
    ? ` (ultimo controllo: ${formatCheckedTime(snapshot.lastCheckedAt)})`
    : '';

  if (statusBanner) {
    if (snapshot.state === CONTENT_SYNC_STATES.CHECKING) {
      statusBanner.className = 'status-banner loading';
      statusBanner.innerHTML =
        '<div class="spinner inline"></div><span>Verifica nuove lezioni nel catalogo in corso...</span>';
    } else if (snapshot.state === CONTENT_SYNC_STATES.DOWNLOADING) {
      statusBanner.className = 'status-banner loading';
      statusBanner.innerHTML =
        '<div class="spinner inline"></div><span>Download delle lezioni selezionate in cache offline...</span>';
    } else if (snapshot.state === CONTENT_SYNC_STATES.UPDATES_AVAILABLE) {
      statusBanner.className = 'status-banner warning';
      const parts = [];
      if (newCount > 0) parts.push(`${newCount} ${newCount === 1 ? 'nuova lezione' : 'nuove lezioni'}`);
      if (updatedCount > 0) parts.push(`${updatedCount} ${updatedCount === 1 ? 'aggiornata' : 'aggiornate'}`);
      statusBanner.textContent = `Trovate modifiche nel catalogo: ${parts.join(' e ')}. Premi "Scarica nuove lezioni" per aggiungerle subito senza aggiornare l'app.`;
    } else if (snapshot.state === CONTENT_SYNC_STATES.UP_TO_DATE) {
      statusBanner.className = 'status-banner success';
      statusBanner.textContent = `Catalogo aggiornato: nessuna nuova lezione disponibile${checkedSuffix}.`;
    } else if (snapshot.state === CONTENT_SYNC_STATES.ERROR) {
      statusBanner.className = 'status-banner error';
      statusBanner.textContent = snapshot.lastError || 'Errore durante la sincronizzazione delle lezioni.';
    } else {
      statusBanner.className = 'status-banner';
      statusBanner.textContent = 'Premi "Verifica nuove lezioni" per controllare il catalogo aggiornato.';
    }
  }

  if (snapshot.state === CONTENT_SYNC_STATES.ERROR) {
    retryBtn?.classList.remove('hidden');
    downloadBtn?.classList.add('hidden');
    offlineAllBtn?.classList.add('hidden');
    setCheckStyle(false);
  } else if (pendingUpdates > 0) {
    retryBtn?.classList.add('hidden');
    downloadBtn?.classList.remove('hidden');
    if (downloadBtn) {
      const span = downloadBtn.querySelector('span');
      if (span) {
        span.textContent =
          pendingUpdates === 1
            ? 'Scarica 1 lezione'
            : `Scarica ${pendingUpdates} lezioni`;
      }
    }
    offlineAllBtn?.classList.add('hidden');
    setCheckStyle(false);
  } else {
    retryBtn?.classList.add('hidden');
    downloadBtn?.classList.add('hidden');
    offlineAllBtn?.classList.toggle('hidden', pendingOffline === 0);
    setCheckStyle(true);
  }

  // Per-lesson sync list
  if (listEl) {
    const catalog = snapshot.remoteCatalog || snapshot.currentCatalog;
    const lessons = Array.isArray(catalog?.lessons) ? catalog.lessons : [];
    const newIds = new Set(snapshot.newLessons.map((l) => l.id));
    const updIds = new Set(snapshot.updatedLessons.map((l) => l.id));

    if (!lessons.length) {
      listEl.innerHTML = '';
      return;
    }

    listEl.innerHTML = '';
    lessons.forEach((lesson) => {
      const stored = snapshot.storedLessons?.[lesson.id];
      const item = document.createElement('div');
      item.className = 'sync-lesson-item';

      const info = document.createElement('div');
      info.className = 'sync-lesson-info';
      const title = document.createElement('div');
      title.className = 'sync-lesson-title';
      title.textContent = lesson.title;
      const meta = document.createElement('div');
      meta.className = 'sync-lesson-meta';
      const sizeInfo = stored?.bytesDownloaded ? ` • ${formatBytes(stored.bytesDownloaded)}` : '';
      meta.textContent = `${lesson.subjectLabel} • ${lesson.ageLabel} • ${lesson.durationLabel}${sizeInfo}`;
      info.append(title, meta);

      const pill = document.createElement('span');
      if (newIds.has(lesson.id)) {
        pill.className = 'badge green';
        pill.textContent = 'Nuova';
      } else if (updIds.has(lesson.id)) {
        pill.className = 'badge amber';
        pill.textContent = 'Aggiornata';
      } else if (stored?.offlineReady) {
        pill.className = 'badge blue';
        pill.textContent = 'Offline ✓';
      } else {
        pill.className = 'badge';
        pill.textContent = 'Online';
      }

      item.append(info, pill);
      listEl.appendChild(item);
    });
  }
}

function bootstrap() {
  setVersionBadges();

  // Header scroll darken effect
  const header = document.getElementById('app-header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 28);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let player;

  const pwa = new PwaManager({
    onUpdateAvailable: (newVersion) => {
      const banner = document.getElementById('pwa-update-banner');
      const msg = document.getElementById('pwa-update-msg');
      if (msg) {
        msg.textContent = `Nuova versione EduFlix v${newVersion} pronta. Aggiorna ora per applicarla.`;
      }
      banner?.classList.remove('hidden');
    },
    onInstallStateChange: ({ isStandalone, canPrompt, isIOS }) => {
      const headerBtn = document.getElementById('header-install-btn');
      const settingsBtn = document.getElementById('settings-install-btn');
      const statusText = document.getElementById('install-status-text');

      if (isStandalone) {
        headerBtn?.classList.add('hidden');
        settingsBtn?.classList.add('hidden');
        if (statusText) statusText.textContent = 'EduFlix è già installata e attiva in modalità standalone.';
      } else {
        headerBtn?.classList.remove('hidden');
        settingsBtn?.classList.remove('hidden');
        if (statusText) {
          if (canPrompt) {
            statusText.textContent = 'Pronta per l’installazione! Tocca "Installa App" per aggiungerla al dispositivo.';
          } else if (isIOS) {
            statusText.textContent = 'Su iOS/iPadOS: apri in Safari, tocca Condividi → Aggiungi alla schermata Home.';
          } else {
            statusText.textContent = 'Installa EduFlix su desktop o smartphone per un’esperienza a tutto schermo e offline.';
          }
        }
      }
    },
    onWakeLockChange: (active, supported) => {
      player?.setWakeLockIndicator(active);
      const note = document.getElementById('wakelock-support-note');
      if (note && !supported) {
        note.textContent = 'API Screen Wake Lock non supportata da questo browser (fallback automatico disattivato).';
      }
    },
  });

  pwa.setWakeLockEnabled(prefs.wakeLockEnabled !== false);

  const catalog = new CatalogManager({
    onPlayLesson: (lesson) => {
      appFsm.transitionTo(APP_STATES.PLAYER_LOADING, { lessonId: lesson.id });
      player.open(lesson, catalog.catalog).then(() => {
        appFsm.transitionTo(APP_STATES.PLAYER_ACTIVE, { lessonId: lesson.id });
      });
    },
    onOpenDetail: (lesson) => openLessonDetail(lesson),
  });
  catalogRef = catalog;

  const contentSync = new ContentSyncManager({
    onStateChange: (snapshot) => {
      renderSyncUI(snapshot);
    },
    onUpdatesDetected: (snapshot) => {
      const banner = document.getElementById('lessons-update-banner');
      const msg = document.getElementById('lessons-update-msg');
      const combined = [...snapshot.newLessons, ...snapshot.updatedLessons];
      if (msg && combined.length) {
        const titles = combined
          .slice(0, 2)
          .map((l) => l.title)
          .join(', ');
        const extra = combined.length > 2 ? ` e altre ${combined.length - 2}` : '';
        msg.textContent = `${combined.length} ${combined.length === 1 ? 'lezione pronta' : 'lezioni pronte'} (${titles}${extra}). Nessun aggiornamento dell'app richiesto.`;
      }
      banner?.classList.remove('hidden');
      catalog.setLessonStatuses(contentSync.getLessonStatusSets());
    },
    onCatalogUpdated: (remoteCatalog, downloadedLessons) => {
      catalog.applyCatalog(remoteCatalog, contentSync.getLessonStatusSets());
      document.getElementById('lessons-update-banner')?.classList.add('hidden');
      if (downloadedLessons.length > 0) {
        showToast(
          downloadedLessons.length === 1
            ? `Lezione "${downloadedLessons[0].title}" scaricata!`
            : `${downloadedLessons.length} lezioni scaricate e pronte!`,
          'success'
        );
      }
    },
  });

  player = new LessonPlayer({
    prefs,
    onSavePrefs: (patch) => {
      prefs = savePrefs(patch);
    },
    onClose: () => {
      appFsm.transitionTo(APP_STATES.CATALOG_READY);
    },
    onExportSaved: async (record) => {
      await saveExport(record);
      await refreshHistoryCount();
    },
    onOpenHistory: () => {
      openModal('history-modal');
      renderHistoryModal();
    },
    onWakeLockRequest: () => pwa.acquireWakeLock(),
    onWakeLockRelease: () => pwa.releaseWakeLock(true),
    onToast: showToast,
  });

  // Home click
  document.getElementById('brand-home-btn')?.addEventListener('click', () => {
    catalog.resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Detail modal watch CTA
  document.getElementById('detail-watch-btn')?.addEventListener('click', () => {
    closeModal('detail-modal');
    if (activeDetailLesson) player.open(activeDetailLesson, catalog.catalog);
  });

  // Lessons sync modal & update banner triggers
  const openLessonsSync = () => {
    openModal('lessons-sync-modal');
    contentSync.checkForUpdates({ silent: false, force: true });
  };
  document.getElementById('lessons-sync-btn')?.addEventListener('click', openLessonsSync);
  document.getElementById('footer-sync-btn')?.addEventListener('click', openLessonsSync);
  document.getElementById('sync-check-btn')?.addEventListener('click', () => {
    contentSync.checkForUpdates({ silent: false, force: true });
  });
  document.getElementById('sync-download-btn')?.addEventListener('click', () => {
    contentSync.downloadLessons('updates');
  });
  document.getElementById('sync-offline-all-btn')?.addEventListener('click', () => {
    contentSync.downloadLessons('all');
  });
  document.getElementById('sync-retry-btn')?.addEventListener('click', () => {
    const snap = contentSync.getSnapshot();
    if (
      snap.lastErrorPhase === 'download' &&
      snap.newLessons.length + snap.updatedLessons.length > 0
    ) {
      contentSync.downloadLessons('updates');
    } else {
      contentSync.checkForUpdates({ silent: false, force: true });
    }
  });

  const dismissLessonsBanner = () =>
    document.getElementById('lessons-update-banner')?.classList.add('hidden');
  document.getElementById('lessons-update-dismiss-btn')?.addEventListener('click', dismissLessonsBanner);
  document.getElementById('lessons-update-later-btn')?.addEventListener('click', dismissLessonsBanner);
  document.getElementById('lessons-update-now-btn')?.addEventListener('click', () => {
    dismissLessonsBanner();
    openModal('lessons-sync-modal');
    contentSync.downloadLessons('updates');
  });

  // History modal triggers
  const openHistory = () => {
    openModal('history-modal');
    renderHistoryModal();
  };
  document.getElementById('history-open-btn')?.addEventListener('click', openHistory);
  document.getElementById('footer-history-btn')?.addEventListener('click', openHistory);
  document.getElementById('history-open-settings-btn')?.addEventListener('click', () => {
    closeModal('history-modal');
    hydrateSettingsModal();
    openModal('settings-modal');
  });

  // Settings modal triggers
  const openSettings = () => {
    hydrateSettingsModal();
    openModal('settings-modal');
  };
  document.getElementById('settings-open-btn')?.addEventListener('click', openSettings);
  document.getElementById('footer-settings-btn')?.addEventListener('click', openSettings);
  document.getElementById('footer-about-btn')?.addEventListener('click', () => {
    openSettings();
    document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Modal close handlers
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Install buttons
  const handleInstallClick = async () => {
    const res = await pwa.promptInstall();
    showToast(res.message, res.outcome === 'accepted' ? 'success' : 'info');
  };
  document.getElementById('header-install-btn')?.addEventListener('click', handleInstallClick);
  document.getElementById('settings-install-btn')?.addEventListener('click', handleInstallClick);

  // PWA update banner buttons
  document.getElementById('pwa-update-now-btn')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner inline"></span><span>Aggiornamento in corso...</span>';
    pwa.applyUpdate();
  });
  const dismissUpdate = () => document.getElementById('pwa-update-banner')?.classList.add('hidden');
  document.getElementById('pwa-update-dismiss-btn')?.addEventListener('click', dismissUpdate);
  document.getElementById('pwa-update-later-btn')?.addEventListener('click', dismissUpdate);

  // GitHub Settings form
  const ghBanner = document.getElementById('gh-status-banner');
  const setGhBanner = (type, text) => {
    if (!ghBanner) return;
    ghBanner.className = `status-banner ${type}`;
    if (type === 'loading') {
      ghBanner.innerHTML = `<div class="spinner inline"></div><span>${text}</span>`;
    } else {
      ghBanner.textContent = text;
    }
  };

  document.getElementById('gh-toggle-token-btn')?.addEventListener('click', (e) => {
    const input = document.getElementById('gh-token');
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    e.currentTarget.textContent = isPass ? 'Nascondi' : 'Mostra';
  });

  document.getElementById('github-config-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const saved = saveGitHubConfig({
      token: document.getElementById('gh-token')?.value,
      owner: document.getElementById('gh-owner')?.value,
      repo: document.getElementById('gh-repo')?.value,
      releaseTag: document.getElementById('gh-tag')?.value,
    });
    setGhBanner('success', `Configurazione salvata in locale per ${saved.owner || '...'}/${saved.repo || '...'} (tag: ${saved.releaseTag}).`);
    showToast('Configurazione GitHub salvata.', 'success');
  });

  document.getElementById('gh-test-btn')?.addEventListener('click', async () => {
    const cfg = {
      token: document.getElementById('gh-token')?.value.trim() || '',
      owner: document.getElementById('gh-owner')?.value.trim() || '',
      repo: document.getElementById('gh-repo')?.value.trim() || '',
      releaseTag: document.getElementById('gh-tag')?.value.trim() || 'eduflix-videos',
    };
    saveGitHubConfig(cfg);
    setGhBanner('loading', 'Verifica connessione e permessi su GitHub API...');
    try {
      const info = await testConnection(cfg);
      setGhBanner(
        info.canPush ? 'success' : 'warning',
        `Connesso a ${info.fullName} (${info.isPrivate ? 'privato' : 'pubblico'}). Permessi upload: ${info.canPush ? 'OK' : 'SOLA LETTURA'}.`
      );
    } catch (err) {
      setGhBanner('error', err.message || 'Errore verifica connessione GitHub.');
    }
  });

  // Wake Lock toggle
  document.getElementById('pref-wakelock-toggle')?.addEventListener('click', (e) => {
    const next = !(prefs.wakeLockEnabled !== false);
    prefs = savePrefs({ wakeLockEnabled: next });
    e.currentTarget.setAttribute('aria-checked', String(next));
    pwa.setWakeLockEnabled(next);
    showToast(next ? 'Screen Wake Lock attivo durante le lezioni.' : 'Screen Wake Lock disattivato.');
  });

  // Default export preset select
  document.getElementById('pref-preset-select')?.addEventListener('change', (e) => {
    const val = e.target.value;
    prefs = savePrefs({ exportPreset: val });
    player.setExportPreset(val);
  });

  // Initial catalog load
  appFsm.transitionTo(APP_STATES.CATALOG_LOADING);
  catalog
    .load()
    .then((data) => {
      appFsm.transitionTo(APP_STATES.CATALOG_READY);
      contentSync.initWithCatalog(data);
      catalog.setLessonStatuses(contentSync.getLessonStatusSets());
      contentSync.startAutoCheck();
    })
    .catch((err) => {
      console.error('[App] Errore caricamento catalogo:', err);
      appFsm.transitionTo(APP_STATES.CATALOG_ERROR, { error: err.message });
    });

  refreshHistoryCount();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
