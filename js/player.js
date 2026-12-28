import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { APP_VERSION, EXPORT_PRESETS, getLessonRevision } from './config.js?v=0.8.3';
import { PLAYER_STATES, PLAYER_TRANSITIONS, StateMachine } from './fsm.js?v=0.8.3';
import { AudioEngine } from './audio-engine.js?v=0.8.3';
import { VideoExporter } from './exporter.js?v=0.8.3';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function interpolateCamera(keyframes, timeSec) {
  if (!Array.isArray(keyframes) || !keyframes.length) return null;
  if (timeSec <= keyframes[0].atSec) return keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (timeSec >= last.atSec) return last;

  for (let i = 0; i < keyframes.length - 1; i += 1) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (timeSec >= a.atSec && timeSec <= b.atSec) {
      const span = Math.max(0.001, b.atSec - a.atSec);
      const u = easeInOutCubic((timeSec - a.atSec) / span);
      return {
        position: [
          a.position[0] + (b.position[0] - a.position[0]) * u,
          a.position[1] + (b.position[1] - a.position[1]) * u,
          a.position[2] + (b.position[2] - a.position[2]) * u,
        ],
        target: [
          a.target[0] + (b.target[0] - a.target[0]) * u,
          a.target[1] + (b.target[1] - a.target[1]) * u,
          a.target[2] + (b.target[2] - a.target[2]) * u,
        ],
      };
    }
  }
  return last;
}

function mapAnchoredTime(anchors, realTimeSec) {
  if (!Array.isArray(anchors) || anchors.length < 2) return realTimeSec;
  for (let i = 0; i < anchors.length - 1; i += 1) {
    const [r0, v0] = anchors[i];
    const [r1, v1] = anchors[i + 1];
    if (realTimeSec <= r1 || i === anchors.length - 2) {
      const span = Math.max(0.001, r1 - r0);
      const u = Math.max(0, Math.min(1, (realTimeSec - r0) / span));
      return v0 + u * (v1 - v0);
    }
  }
  return anchors[anchors.length - 1][1];
}

export class LessonPlayer {
  constructor({ prefs, onSavePrefs, onClose, onExportSaved, onOpenHistory, onWakeLockRequest, onWakeLockRelease, onToast }) {
    this.prefs = prefs;
    this.onSavePrefs = onSavePrefs;
    this.onClose = onClose;
    this.onExportSaved = onExportSaved;
    this.onOpenHistory = onOpenHistory;
    this.onWakeLockRequest = onWakeLockRequest;
    this.onWakeLockRelease = onWakeLockRelease;
    this.onToast = onToast;

    this.fsm = new StateMachine('PLAYER', PLAYER_STATES.IDLE, PLAYER_TRANSITIONS);
    this.audio = new AudioEngine();
    this.exporter = new VideoExporter();

    this.lessonMeta = null;
    this.lessonManifest = null;
    this.lessonInstance = null;

    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.controls = null;
    this._resizeObserver = null;
    this._rafId = null;

    this.timeSec = 0;
    this.durationSec = 60;
    this.autoCamera = true;
    this.subtitlesEnabled = prefs.subtitlesEnabled !== false;
    this.exportPresetId = prefs.exportPreset || 'web';
    this._lastFrameTs = 0;
    this._activeChapterIndex = -1;
    this._isScrubbing = false;
    this._isOpen = false;
    this._hudHideTimer = null;
    this._hudHovered = false;
    this._hudDelayMs = 2500;
    this._speechHoldSec = 0;

    this.audio.setSfxEnabled(prefs.sfxEnabled !== false);
    this.audio.setVoiceEnabled(prefs.voiceEnabled !== false);
    this.audio.setLanguage(prefs.lang || 'it');
    this.audio.setSpeed(prefs.speed || 1.0);
    this.audio.setVoiceURI(prefs.voiceURI || '');

    this.els = {
      view: document.getElementById('player-view'),
      stage: document.getElementById('three-stage'),
      backBtn: document.getElementById('player-back-btn'),
      title: document.getElementById('player-title'),
      metaBadge: document.getElementById('player-meta-badge'),
      wakeLockBadge: document.getElementById('player-wakelock-badge'),
      autoCamBtn: document.getElementById('player-autocam-btn'),
      historyBtn: document.getElementById('player-history-btn'),
      fullscreenBtn: document.getElementById('player-fullscreen-btn'),

      loading: document.getElementById('player-loading'),
      loadingMsg: document.getElementById('player-loading-msg'),
      error: document.getElementById('player-error'),
      errorMsg: document.getElementById('player-error-msg'),
      retryBtn: document.getElementById('player-retry-btn'),
      errorBackBtn: document.getElementById('player-error-back-btn'),

      exportOverlay: document.getElementById('export-overlay'),
      exportBox: document.getElementById('export-overlay-box'),
      exportSpinner: document.getElementById('export-spinner'),
      exportTitle: document.getElementById('export-title'),
      exportPhase: document.getElementById('export-phase'),
      exportFill: document.getElementById('export-progress-fill'),
      exportPercent: document.getElementById('export-percent'),
      exportPresetInfo: document.getElementById('export-preset-info'),
      exportCancelBtn: document.getElementById('export-cancel-btn'),

      subtitleOverlay: document.getElementById('subtitle-overlay'),

      playBtn: document.getElementById('hud-play-btn'),
      playIcon: document.getElementById('hud-play-icon'),
      playLabel: document.getElementById('hud-play-label'),
      restartBtn: document.getElementById('hud-restart-btn'),
      sfxBtn: document.getElementById('hud-sfx-btn'),
      voiceBtn: document.getElementById('hud-voice-btn'),
      ccBtn: document.getElementById('hud-cc-btn'),
      langBtn: document.getElementById('hud-lang-btn'),
      langLabel: document.getElementById('hud-lang-label'),
      voiceSelect: document.getElementById('hud-voice-select'),
      speedSelect: document.getElementById('hud-speed-select'),
      presetSelect: document.getElementById('hud-preset-select'),
      exportBtn: document.getElementById('hud-export-btn'),

      chapterBadge: document.getElementById('hud-chapter-badge'),
      timecode: document.getElementById('hud-timecode'),
      frame: document.getElementById('hud-frame'),
      version: document.getElementById('hud-version'),
      scrubber: document.getElementById('hud-scrubber'),
      chapters: document.getElementById('hud-chapters'),
    };

    if (this.els.version) this.els.version.textContent = `v${APP_VERSION}`;
    this._bindEvents();
    this._syncControlUI();
    this._populateVoices();
    this.audio.onVoicesChange(() => this._populateVoices());
  }

  _bindEvents() {
    this.els.backBtn?.addEventListener('click', () => this.close());
    this.els.errorBackBtn?.addEventListener('click', () => this.close());
    this.els.retryBtn?.addEventListener('click', () => {
      if (this.lessonMeta) this.open(this.lessonMeta);
    });

    this.els.historyBtn?.addEventListener('click', () => this.onOpenHistory?.());

    this.els.autoCamBtn?.addEventListener('click', () => this.resumeAutoCamera());

    this.els.fullscreenBtn?.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else {
        this.els.view?.requestFullscreen?.().catch(() => {});
      }
    });

    this.els.playBtn?.addEventListener('click', () => this.togglePlay());
    this.els.restartBtn?.addEventListener('click', () => this.restart());

    this.els.sfxBtn?.addEventListener('click', () => this.toggleSfx());
    this.els.voiceBtn?.addEventListener('click', () => this.toggleVoice());
    this.els.ccBtn?.addEventListener('click', () => this.toggleSubtitles());
    this.els.langBtn?.addEventListener('click', () => this.toggleLanguage());

    this.els.voiceSelect?.addEventListener('change', (e) => {
      const uri = e.target.value;
      this.audio.setVoiceURI(uri);
      this.onSavePrefs?.({ voiceURI: uri });
    });

    this.els.speedSelect?.addEventListener('change', (e) => {
      const speed = Number(e.target.value) || 1.0;
      this.audio.setSpeed(speed);
      this.onSavePrefs?.({ speed });
    });

    this.els.presetSelect?.addEventListener('change', (e) => {
      this.setExportPreset(e.target.value);
    });

    this.els.exportBtn?.addEventListener('click', () => this.startExport());
    this.els.exportCancelBtn?.addEventListener('click', () => this.exporter.cancel());

    this.els.scrubber?.addEventListener('pointerdown', () => {
      this._isScrubbing = true;
    });
    this.els.scrubber?.addEventListener('pointerup', () => {
      this._isScrubbing = false;
    });
    this.els.scrubber?.addEventListener('input', (e) => {
      this.seekTo(Number(e.target.value) || 0, false);
    });
    this.els.scrubber?.addEventListener('change', (e) => {
      this._isScrubbing = false;
      this.seekTo(Number(e.target.value) || 0, true);
    });

    window.addEventListener('keydown', (e) => this._handleKeydown(e));

    // Auto-hide Studio HUD & Player Topbar after 2.5s of inactivity, reappear on mouse move inside canvas
    const chromeBars = [
      this.els.view?.querySelector('.studio-hud'),
      this.els.view?.querySelector('.player-topbar'),
    ].filter(Boolean);
    chromeBars.forEach((barEl) => {
      barEl.addEventListener('pointerenter', () => {
        this._hudHovered = true;
        this._showHud();
      });
      barEl.addEventListener('pointerleave', () => {
        this._hudHovered = false;
        this._scheduleHudHide();
      });
      barEl.addEventListener('focusin', () => this._showHud());
      barEl.addEventListener('focusout', () => this._scheduleHudHide());
    });

    const wakeHud = () => {
      if (!this._isOpen) return;
      this._showHud();
      this._scheduleHudHide();
    };
    this.els.stage?.addEventListener('pointermove', wakeHud, { passive: true });
    this.els.stage?.addEventListener('pointerdown', wakeHud, { passive: true });
    this.els.stage?.addEventListener('touchstart', wakeHud, { passive: true });
  }

  _clearHudTimer() {
    if (this._hudHideTimer) {
      clearTimeout(this._hudHideTimer);
      this._hudHideTimer = null;
    }
  }

  _showHud() {
    this._clearHudTimer();
    this.els.view?.classList.remove('hud-hidden');
  }

  _scheduleHudHide() {
    this._clearHudTimer();
    if (!this._isOpen || this._hudHovered || this._isScrubbing) return;
    if (this.fsm.state !== PLAYER_STATES.PLAYING) return;
    this._hudHideTimer = setTimeout(() => {
      if (!this._isOpen || this._hudHovered || this._isScrubbing) return;
      if (this.fsm.state === PLAYER_STATES.PLAYING) {
        this.els.view?.classList.add('hud-hidden');
      }
    }, this._hudDelayMs);
  }

  _handleKeydown(e) {
    if (!this._isOpen) return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

    if (e.code === 'Space') {
      e.preventDefault();
      if (this.fsm.state !== PLAYER_STATES.EXPORTING) this.togglePlay();
    } else if (e.key === 'ArrowLeft') {
      if (this.fsm.state !== PLAYER_STATES.EXPORTING) this.seekTo(Math.max(0, this.timeSec - 5), true);
    } else if (e.key === 'ArrowRight') {
      if (this.fsm.state !== PLAYER_STATES.EXPORTING) this.seekTo(Math.min(this.durationSec, this.timeSec + 5), true);
    } else if (e.key.toLowerCase() === 'm') {
      this.toggleSfx();
    } else if (e.key.toLowerCase() === 'v') {
      this.toggleVoice();
    } else if (e.key.toLowerCase() === 'c') {
      this.toggleSubtitles();
    } else if (e.key.toLowerCase() === 'r') {
      this.resumeAutoCamera();
    } else if (e.key === 'Escape' && this.fsm.state !== PLAYER_STATES.EXPORTING) {
      this.close();
    }
  }

  setExportPreset(presetId) {
    if (!EXPORT_PRESETS[presetId]) return;
    this.exportPresetId = presetId;
    if (this.els.presetSelect) this.els.presetSelect.value = presetId;
    this.onSavePrefs?.({ exportPreset: presetId });
    this._updateTelemetry();
  }

  setWakeLockIndicator(active) {
    this.els.wakeLockBadge?.classList.toggle('hidden', !active);
  }

  _populateVoices() {
    const select = this.els.voiceSelect;
    if (!select) return;
    const prev = this.audio.voiceURI;
    select.innerHTML = '';

    const voices = this.audio.getVoicesForLang(this.audio.lang);
    const onlyNeural = voices.length > 0 && voices.every((v) => v.isNeural);

    if (!onlyNeural) {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = '';
      defaultOpt.textContent = this.audio.speechSupported ? 'Voce auto' : 'Sintesi non disp.';
      select.appendChild(defaultOpt);
    }

    voices.slice(0, 24).forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      const shortName = v.name.replace(/Microsoft |Google /g, '');
      opt.textContent = v.isNeural ? `★ ${shortName}` : `${shortName} (${v.lang})`;
      select.appendChild(opt);
    });

    if (prev && [...select.options].some((o) => o.value === prev)) {
      select.value = prev;
    } else if (onlyNeural && this.audio._activeTrackId && [...select.options].some((o) => o.value === this.audio._activeTrackId)) {
      select.value = this.audio._activeTrackId;
    } else if (onlyNeural) {
      select.value = voices[0].voiceURI;
    }
  }

  _syncControlUI() {
    const sfxOn = this.audio.sfxEnabled;
    if (this.els.sfxBtn) {
      this.els.sfxBtn.classList.toggle('toggle-on', sfxOn);
      this.els.sfxBtn.setAttribute('aria-pressed', String(sfxOn));
      this.els.sfxBtn.querySelector('span').textContent = `SFX: ${sfxOn ? 'ON' : 'OFF'}`;
    }

    const voiceOn = this.audio.voiceEnabled;
    if (this.els.voiceBtn) {
      this.els.voiceBtn.classList.toggle('toggle-on', voiceOn);
      this.els.voiceBtn.setAttribute('aria-pressed', String(voiceOn));
      this.els.voiceBtn.querySelector('span').textContent = `Voce: ${voiceOn ? 'ON' : 'OFF'}`;
    }

    if (this.els.ccBtn) {
      this.els.ccBtn.classList.toggle('toggle-on', this.subtitlesEnabled);
      this.els.ccBtn.setAttribute('aria-pressed', String(this.subtitlesEnabled));
      this.els.ccBtn.querySelector('span').textContent = `CC: ${this.subtitlesEnabled ? 'ON' : 'OFF'}`;
    }

    if (this.els.langLabel) {
      this.els.langLabel.textContent = this.audio.lang.toUpperCase();
    }
    if (this.els.speedSelect) {
      this.els.speedSelect.value = String(this.audio.speed);
    }
    if (this.els.presetSelect) {
      this.els.presetSelect.value = this.exportPresetId;
    }
  }

  async open(lessonMeta, catalogMeta = null) {
    this._disposeScene();
    this.lessonMeta = lessonMeta;
    this._isOpen = true;
    this.autoCamera = true;
    this.timeSec = 0;
    this._activeChapterIndex = -1;
    this._speechHoldSec = 0;

    document.body.classList.add('player-open');
    this.els.view?.classList.remove('hidden');
    this.els.error?.classList.add('hidden');
    this.els.exportOverlay?.classList.add('hidden');
    this.els.autoCamBtn?.classList.add('hidden');
    this.els.loading?.classList.remove('hidden');
    if (this.els.title) this.els.title.textContent = lessonMeta.title;
    if (this.els.metaBadge) this.els.metaBadge.textContent = `${lessonMeta.subjectLabel} • ${lessonMeta.ageLabel}`;

    this.fsm.transitionTo(PLAYER_STATES.LOADING, { lessonId: lessonMeta.id });
    this.audio.ensureContext();
    this.audio.resetCueState();
    this.onWakeLockRequest?.();

    const rev = getLessonRevision(lessonMeta, catalogMeta);

    try {
      if (this.els.loadingMsg) this.els.loadingMsg.textContent = `Caricamento modulo ${lessonMeta.title}...`;
      const moduleUrl = new URL(`${lessonMeta.module}?rev=${rev}`, document.baseURI).href;
      const mod = await import(moduleUrl);
      if (!mod || !mod.manifest || typeof mod.createLesson !== 'function') {
        throw new Error('Modulo lezione non conforme a LESSON_SPEC.md (manca manifest o createLesson).');
      }

      this.lessonManifest = { ...mod.manifest };
      this._timeAnchors = null;

      // Auto-load exact audio-synced timing map (prevents scenes changing before voice ends)
      if (Array.isArray(this.lessonManifest.audioTracks) && this.lessonManifest.audioTracks.length) {
        try {
          const timingUrl = new URL(`./lessons/audio/${this.lessonManifest.id}/timing.json?rev=${rev}`, document.baseURI).href;
          const timingRes = await fetch(timingUrl, { cache: 'no-store' });
          if (timingRes.ok) {
            const timing = await timingRes.json();
            if (timing && timing.durationSec && Array.isArray(timing.subtitles)) {
              this.lessonManifest.durationSec = timing.durationSec;
              if (Array.isArray(timing.chapters)) this.lessonManifest.chapters = timing.chapters;
              this.lessonManifest.subtitles = timing.subtitles;
              if (Array.isArray(timing.sfxCues)) this.lessonManifest.sfxCues = timing.sfxCues;
              if (Array.isArray(timing.cameraKeyframes)) this.lessonManifest.cameraKeyframes = timing.cameraKeyframes;
              if (Array.isArray(timing.timeAnchors)) this._timeAnchors = timing.timeAnchors;
            }
          }
        } catch (err) {
          console.warn('[Player] timing.json non caricato, uso tempistiche del manifest:', err);
        }
      }

      this.audio.setLessonAudioTracks(this.lessonManifest.audioTracks || []);
      if (this.audio.hasNeuralVoices) {
        if (this.els.loadingMsg) this.els.loadingMsg.textContent = 'Pre-caricamento voce neurale...';
        await this.audio.preloadActiveTrack();
      }
      this._populateVoices();
      this.durationSec = Number(this.lessonManifest.durationSec) || Number(lessonMeta.durationSec) || 60;
      if (this.els.scrubber) {
        this.els.scrubber.max = String(this.durationSec);
        this.els.scrubber.value = '0';
      }

      this._initThree();
      this.lessonInstance = mod.createLesson({
        THREE,
        scene: this.scene,
        camera: this.camera,
        controls: this.controls,
        renderer: this.renderer,
        manifest: this.lessonManifest,
        playSfx: (type, params) => this.audio.playSfx(type, params),
      });

      if (typeof this.lessonInstance.init === 'function') {
        this.lessonInstance.init();
      }

      this._renderChapters();
      this._updateScene(0, 0.016);
      this.els.loading?.classList.add('hidden');

      this.fsm.transitionTo(PLAYER_STATES.PLAYING, { lessonId: lessonMeta.id });
      this._updatePlayButton();
      this._showHud();
      this._scheduleHudHide();
      this._lastFrameTs = performance.now();
      this._startLoop();
    } catch (err) {
      console.error('[Player] Errore apertura lezione:', err);
      this.els.loading?.classList.add('hidden');
      this.els.error?.classList.remove('hidden');
      if (this.els.errorMsg) {
        this.els.errorMsg.textContent =
          err.message || 'Impossibile caricare la scena 3D. Verifica la connessione (Three.js CDN).';
      }
      this.fsm.transitionTo(PLAYER_STATES.ERROR, { error: err.message });
    }
  }

  _initThree() {
    const container = this.els.stage;
    container.innerHTML = '';

    const width = Math.max(320, container.clientWidth || window.innerWidth);
    const height = Math.max(240, container.clientHeight || window.innerHeight);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050507);
    this.scene.fog = new THREE.FogExp2(0x050507, 0.022);

    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 420);
    this.camera.position.set(0, 4.2, 13.5);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 85;
    this.controls.addEventListener('start', () => {
      if (this.autoCamera && this.fsm.state !== PLAYER_STATES.EXPORTING) {
        this.autoCamera = false;
        this.els.autoCamBtn?.classList.remove('hidden');
      }
    });

    this._resizeObserver = new ResizeObserver(() => this._handleResize());
    this._resizeObserver.observe(container);
  }

  _handleResize() {
    if (!this.renderer || !this.camera || !this.els.stage) return;
    const width = Math.max(320, this.els.stage.clientWidth || window.innerWidth);
    const height = Math.max(240, this.els.stage.clientHeight || window.innerHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  _renderChapters() {
    const container = this.els.chapters;
    if (!container || !this.lessonManifest) return;
    container.innerHTML = '';

    const chapters = this.lessonManifest.chapters || [];
    chapters.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-pill';
      const label = this.audio.lang === 'en' ? ch.titleEn || ch.title : ch.title;
      btn.textContent = `${Math.round(ch.startSec)}s ${label}`;
      btn.dataset.index = String(idx);
      btn.addEventListener('click', () => {
        if (this.fsm.state === PLAYER_STATES.EXPORTING) return;
        this.seekTo(ch.startSec, true);
        if (this.fsm.state === PLAYER_STATES.ENDED) {
          this.fsm.transitionTo(PLAYER_STATES.PLAYING);
          this._updatePlayButton();
        }
      });
      container.appendChild(btn);
    });
  }

  _getNextAudioBarrier(currTime) {
    const subs = this.lessonManifest?.subtitles || [];
    const chapters = this.lessonManifest?.chapters || [];
    const activeCueIdx = this.audio.activeCueIndex;
    let barrier = this.durationSec;

    // 1. Never enter the next subtitle cue before the active voice clip finishes
    if (activeCueIdx >= 0 && activeCueIdx + 1 < subs.length) {
      const nextSubStart = subs[activeCueIdx + 1].startSec;
      if (nextSubStart >= currTime - 0.05 && nextSubStart < barrier) {
        barrier = nextSubStart;
      }
    }

    // 2. Never switch chapter/scene before the active voice clip finishes
    const activeCueStart =
      activeCueIdx >= 0 && subs[activeCueIdx] ? subs[activeCueIdx].startSec : currTime;
    const cueChapterIdx = this._findChapterIndex(activeCueStart);
    if (cueChapterIdx >= 0 && cueChapterIdx + 1 < chapters.length) {
      const nextChStart = chapters[cueChapterIdx + 1].startSec;
      if (nextChStart >= currTime - 0.05 && nextChStart < barrier) {
        barrier = nextChStart;
      }
    }

    return barrier;
  }

  _startLoop() {
    if (this._rafId) cancelAnimationFrame(this._rafId);
    const loop = (now) => {
      if (!this._isOpen) return;
      const dt = Math.min(0.05, Math.max(0, (now - this._lastFrameTs) / 1000));
      this._lastFrameTs = now;

      if (this.fsm.state === PLAYER_STATES.PLAYING) {
        const prev = this.timeSec;
        let nextTime = this.timeSec + dt * this.audio.speed;

        // Audio-Master Speech Gate: never change chapter/scene or cut voice while narrator is speaking
        if (this.audio.voiceEnabled && this.audio.isSpeechBusy) {
          const barrier = this._getNextAudioBarrier(this.timeSec);
          const safeStop = Math.max(0, barrier - 0.02);
          if (nextTime >= safeStop && this._speechHoldSec < 12.0) {
            nextTime = Math.min(this.timeSec, safeStop);
            this._speechHoldSec += dt;
          } else {
            this._speechHoldSec = 0;
          }
        } else {
          this._speechHoldSec = 0;
        }

        this.timeSec = nextTime;
        if (this.timeSec >= this.durationSec) {
          this.timeSec = this.durationSec;
          this.fsm.transitionTo(PLAYER_STATES.ENDED);
          this.audio.stopSpeech();
          this._updatePlayButton();
        }
        this.audio.syncSfxCues(prev, this.timeSec, this.lessonManifest?.sfxCues);
        this._updateScene(this.timeSec, dt);
      } else if (this.fsm.state !== PLAYER_STATES.EXPORTING) {
        this.controls?.update();
        if (this.renderer && this.scene && this.camera) {
          this.renderer.render(this.scene, this.camera);
        }
      }

      this._rafId = requestAnimationFrame(loop);
    };
    this._rafId = requestAnimationFrame(loop);
  }

  _updateScene(timeSec, dt) {
    const chIdx = this._findChapterIndex(timeSec);
    if (chIdx !== this._activeChapterIndex) {
      this._activeChapterIndex = chIdx;
      this._highlightChapter(chIdx);
    }

    if (this.autoCamera && this.lessonManifest?.cameraKeyframes && this.camera && this.controls) {
      const kf = interpolateCamera(this.lessonManifest.cameraKeyframes, timeSec);
      if (kf) {
        this.camera.position.set(kf.position[0], kf.position[1], kf.position[2]);
        this.controls.target.set(kf.target[0], kf.target[1], kf.target[2]);
      }
    }

    this.controls?.update();

    if (this.lessonInstance && typeof this.lessonInstance.update === 'function') {
      const visualTimeSec = this._timeAnchors ? mapAnchoredTime(this._timeAnchors, timeSec) : timeSec;
      this.lessonInstance.update(visualTimeSec, dt, {
        lang: this.audio.lang,
        chapterIndex: Math.max(0, chIdx),
        isPlaying: this.fsm.state === PLAYER_STATES.PLAYING || this.fsm.state === PLAYER_STATES.EXPORTING,
      });
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }

    const subText = this._getSubtitleText(timeSec);
    this._updateSubtitleOverlay(subText);

    if (this.fsm.state === PLAYER_STATES.PLAYING) {
      this.audio.syncSubtitleSpeech(timeSec, this.lessonManifest?.subtitles, true);
    }

    this._updateTelemetry();
  }

  _findChapterIndex(timeSec) {
    const chapters = this.lessonManifest?.chapters || [];
    if (!chapters.length) return -1;
    let idx = 0;
    for (let i = 0; i < chapters.length; i += 1) {
      if (timeSec >= chapters[i].startSec) idx = i;
    }
    return idx;
  }

  _highlightChapter(chIdx) {
    const chapters = this.lessonManifest?.chapters || [];
    if (chapters[chIdx] && this.els.chapterBadge) {
      const ch = chapters[chIdx];
      this.els.chapterBadge.textContent = this.audio.lang === 'en' ? ch.titleEn || ch.title : ch.title;
    }
    const pills = this.els.chapters?.querySelectorAll('.chapter-pill') || [];
    pills.forEach((pill, i) => {
      pill.classList.toggle('active', i === chIdx);
    });
  }

  _getSubtitleText(timeSec) {
    const subs = this.lessonManifest?.subtitles || [];
    const found = subs.find((s) => timeSec >= s.startSec && timeSec < s.endSec);
    if (!found) return '';
    return this.audio.lang === 'en' ? found.en || found.it : found.it;
  }

  _updateSubtitleOverlay(text) {
    if (!this.els.subtitleOverlay) return;
    if (!this.subtitlesEnabled || !text) {
      this.els.subtitleOverlay.classList.add('hidden');
      this.els.subtitleOverlay.textContent = '';
      return;
    }
    this.els.subtitleOverlay.classList.remove('hidden');
    this.els.subtitleOverlay.textContent = text;
  }

  _updateTelemetry() {
    const preset = EXPORT_PRESETS[this.exportPresetId] || EXPORT_PRESETS.web;
    const frameNum = Math.floor(this.timeSec * preset.fps);
    if (this.els.timecode) {
      this.els.timecode.textContent = `${this.timeSec.toFixed(2)}s / ${this.durationSec.toFixed(1)}s`;
    }
    if (this.els.frame) {
      this.els.frame.textContent = `F${String(frameNum).padStart(4, '0')} • ${preset.fps}fps`;
    }
    if (this.els.scrubber && !this._isScrubbing) {
      this.els.scrubber.value = String(this.timeSec);
    }
  }

  _updatePlayButton() {
    const playing = this.fsm.state === PLAYER_STATES.PLAYING;
    if (this.els.playLabel) this.els.playLabel.textContent = playing ? 'Pausa' : 'Play';
    if (this.els.playIcon) {
      this.els.playIcon.innerHTML = playing
        ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
        : '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
    }
  }

  togglePlay() {
    this.audio.ensureContext();
    if (this.fsm.state === PLAYER_STATES.PLAYING) {
      this.fsm.transitionTo(PLAYER_STATES.PAUSED);
      this.audio.pauseSpeech();
      this._showHud();
    } else if (this.fsm.state === PLAYER_STATES.ENDED) {
      this.restart();
      return;
    } else if (this.fsm.state === PLAYER_STATES.PAUSED) {
      this.fsm.transitionTo(PLAYER_STATES.PLAYING);
      this.audio.resumeSpeech();
      this._scheduleHudHide();
      this._lastFrameTs = performance.now();
    }
    this._updatePlayButton();
  }

  restart() {
    this.audio.ensureContext();
    this.audio.stopSpeech();
    this.audio.resetCueState();
    this.timeSec = 0;
    this._speechHoldSec = 0;
    this.autoCamera = true;
    this.els.autoCamBtn?.classList.add('hidden');
    this._lastFrameTs = performance.now();
    this.fsm.transitionTo(PLAYER_STATES.PLAYING);
    this._updateScene(0, 0.016);
    this._updatePlayButton();
  }

  seekTo(targetSec, triggerVoice = true) {
    this.timeSec = Math.max(0, Math.min(this.durationSec, targetSec));
    this._speechHoldSec = 0;
    this.audio.stopSpeech();
    this.audio.resetCueState();
    this._updateScene(this.timeSec, 0.016);
    if (triggerVoice && this.fsm.state === PLAYER_STATES.PLAYING && this.audio.voiceEnabled) {
      this.audio.syncSubtitleSpeech(this.timeSec, this.lessonManifest?.subtitles, true);
    }
  }

  resumeAutoCamera() {
    this.autoCamera = true;
    this.els.autoCamBtn?.classList.add('hidden');
    this._updateScene(this.timeSec, 0.016);
  }

  toggleSfx() {
    const next = !this.audio.sfxEnabled;
    this.audio.ensureContext();
    this.audio.setSfxEnabled(next);
    this.onSavePrefs?.({ sfxEnabled: next });
    this._syncControlUI();
  }

  toggleVoice() {
    const next = !this.audio.voiceEnabled;
    this.audio.setVoiceEnabled(next);
    this.onSavePrefs?.({ voiceEnabled: next });
    this._syncControlUI();
    if (next && this.fsm.state === PLAYER_STATES.PLAYING) {
      this.audio.resetCueState();
      this.audio.syncSubtitleSpeech(this.timeSec, this.lessonManifest?.subtitles, true);
    }
  }

  toggleSubtitles() {
    this.subtitlesEnabled = !this.subtitlesEnabled;
    this.onSavePrefs?.({ subtitlesEnabled: this.subtitlesEnabled });
    this._syncControlUI();
    this._updateSubtitleOverlay(this._getSubtitleText(this.timeSec));
  }

  toggleLanguage() {
    const next = this.audio.lang === 'it' ? 'en' : 'it';
    this.audio.setLanguage(next);
    if (this.audio.hasNeuralVoices) {
      this.audio.preloadActiveTrack();
    }
    this.onSavePrefs?.({ lang: next });
    this._populateVoices();
    this._renderChapters();
    this._highlightChapter(this._activeChapterIndex);
    this._updateSubtitleOverlay(this._getSubtitleText(this.timeSec));
    this._syncControlUI();
    this._updateScene(this.timeSec, 0);
  }

  async startExport() {
    if (!this.lessonManifest || !this.renderer || this.fsm.state === PLAYER_STATES.EXPORTING) return;
    const preset = EXPORT_PRESETS[this.exportPresetId] || EXPORT_PRESETS.web;

    this.audio.ensureContext();
    this.audio.stopSpeech();
    this.autoCamera = true;
    this.els.autoCamBtn?.classList.add('hidden');
    this.fsm.transitionTo(PLAYER_STATES.EXPORTING, { preset: preset.id });
    this._setHudDisabled(true);

    this.els.exportBox?.classList.remove('error');
    this.els.exportSpinner?.classList.remove('hidden');
    this.els.exportOverlay?.classList.remove('hidden');
    if (this.els.exportTitle) this.els.exportTitle.textContent = `Esportazione ${preset.label}...`;
    if (this.els.exportPhase) this.els.exportPhase.textContent = 'Preparazione encoder video...';
    if (this.els.exportPresetInfo) {
      this.els.exportPresetInfo.textContent = `${preset.fps}fps • ${preset.width}×${preset.height}`;
    }
    if (this.els.exportFill) this.els.exportFill.style.width = '0%';
    if (this.els.exportPercent) this.els.exportPercent.textContent = '0%';
    if (this.els.exportCancelBtn) {
      this.els.exportCancelBtn.textContent = 'Annulla';
      this.els.exportCancelBtn.onclick = () => this.exporter.cancel();
    }

    const sfxAdapter = {
      getAudioStream: () => this.audio.getAudioStream(),
      resetCueState: () => this.audio.resetCueState(),
      syncExportCues: (prev, curr) => this.audio.syncSfxCues(prev, curr, this.lessonManifest?.sfxCues),
      scheduleExportVoice: (subs, preroll) => this.audio.scheduleExportVoice(subs, preroll),
      stopExportScheduledVoice: () => this.audio.stopExportScheduledVoice(),
    };

    try {
      if (this.audio.voiceEnabled && this.audio.hasNeuralVoices) {
        await this.audio.preloadActiveTrack();
      }
      const result = await this.exporter.exportLesson({
        lessonId: this.lessonMeta.id,
        durationSec: this.durationSec,
        preset,
        audioEngine: sfxAdapter,
        includeSubtitles: this.subtitlesEnabled,
        includeSfx: this.audio.sfxEnabled,
        includeVoice: this.audio.voiceEnabled && this.audio.hasNeuralVoices,
        subtitles: this.lessonManifest?.subtitles || [],
        webglCanvas: this.renderer.domElement,
        getSubtitleText: (t) => this._getSubtitleText(t),
        renderFrame: (t) => {
          this.timeSec = t;
          this._updateScene(t, 1 / preset.fps);
        },
        onProgress: ({ phase, percent }) => {
          if (this.els.exportPhase) this.els.exportPhase.textContent = phase;
          if (this.els.exportFill) this.els.exportFill.style.width = `${percent}%`;
          if (this.els.exportPercent) this.els.exportPercent.textContent = `${percent}%`;
        },
      });

      // Trigger automatic browser download
      const dlUrl = URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(dlUrl), 10000);

      // Save to IndexedDB history
      if (typeof this.onExportSaved === 'function') {
        await this.onExportSaved({
          ...result,
          lessonId: this.lessonMeta.id,
          lessonTitle: this.lessonMeta.title,
        });
      }

      this.els.exportOverlay?.classList.add('hidden');
      this.fsm.transitionTo(PLAYER_STATES.PAUSED);
      this._setHudDisabled(false);
      this._updatePlayButton();
      this.onToast?.(`Video esportato e salvato nello storico: ${result.filename}`, 'success');
    } catch (err) {
      if (err && err.cancelled) {
        this.els.exportOverlay?.classList.add('hidden');
        this.fsm.transitionTo(PLAYER_STATES.PAUSED);
        this._setHudDisabled(false);
        this._updatePlayButton();
        this.onToast?.('Esportazione annullata.', 'info');
        return;
      }

      console.error('[Player] Errore export video:', err);
      this.fsm.transitionTo(PLAYER_STATES.EXPORT_ERROR, { error: err.message });
      this.els.exportBox?.classList.add('error');
      this.els.exportSpinner?.classList.add('hidden');
      if (this.els.exportTitle) this.els.exportTitle.textContent = 'Errore Esportazione Video';
      if (this.els.exportPhase) {
        this.els.exportPhase.textContent = err.message || 'Errore sconosciuto durante la codifica video.';
      }
      if (this.els.exportCancelBtn) {
        this.els.exportCancelBtn.textContent = 'Chiudi';
        this.els.exportCancelBtn.onclick = () => {
          this.els.exportOverlay?.classList.add('hidden');
          this.fsm.transitionTo(PLAYER_STATES.PAUSED);
          this._setHudDisabled(false);
          this._updatePlayButton();
        };
      }
    }
  }

  _setHudDisabled(disabled) {
    const controls = [
      this.els.playBtn,
      this.els.restartBtn,
      this.els.exportBtn,
      this.els.presetSelect,
      this.els.scrubber,
      this.els.langBtn,
      this.els.speedSelect,
      this.els.voiceSelect,
      this.els.backBtn,
    ];
    controls.forEach((el) => {
      if (el) el.disabled = disabled;
    });
  }

  _disposeScene() {
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;

    if (this.lessonInstance && typeof this.lessonInstance.dispose === 'function') {
      try {
        this.lessonInstance.dispose();
      } catch (err) {
        console.warn('[Player] Errore dispose lezione:', err);
      }
    }
    this.lessonInstance = null;

    this.controls?.dispose();
    this.controls = null;

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.domElement?.remove();
      this.renderer = null;
    }
    this.scene = null;
    this.camera = null;
  }

  close() {
    if (!this._isOpen) return;
    this._isOpen = false;
    this.exporter.cancel();
    this.audio.stopSpeech();
    this.audio.resetCueState();
    this._disposeScene();
    this.onWakeLockRelease?.();

    this._clearHudTimer();
    this.els.view?.classList.remove('hud-hidden');
    document.body.classList.remove('player-open');
    this.els.view?.classList.add('hidden');
    this.els.exportOverlay?.classList.add('hidden');
    this._setHudDisabled(false);
    this.fsm.transitionTo(PLAYER_STATES.IDLE);
    this.onClose?.();
  }
}
