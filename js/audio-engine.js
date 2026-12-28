const DEFAULT_NEURAL_VOICE_BY_LANG = {
  it: 'neural-it-william',
};

export class AudioEngine {
  constructor() {
    this._ctx = null;
    this._masterGain = null;
    this._voiceGain = null;
    this._streamDest = null;

    this.sfxEnabled = true;
    this.voiceEnabled = true;
    this.lang = 'it';
    this.speed = 1.0;
    this.voiceURI = '';

    this._lastSubtitleIndex = -1;
    this._firedCueKeys = new Set();
    this._voices = [];
    this._voiceListeners = new Set();

    // Neural audio tracks support
    this._lessonAudioTracks = [];
    this._audioBufferCache = new Map(); // url -> AudioBuffer
    this._htmlAudioCache = new Map(); // url -> HTMLAudioElement
    this._activeBufferSource = null;
    this._activeHtmlAudio = null;
    this._activeTrackId = '';
    this._loadingTrackPromise = null;
    this._exportScheduledNodes = [];

    // Real-time speech sync state (Audio-Master Speech Gate + accurate pause/resume)
    this._activeCueIndex = -1;
    this._speechPlaying = false;
    this._speechLoading = false;
    this._playToken = 0;
    this._bufferStartCtxTime = 0;
    this._bufferStartOffsetSec = 0;
    this._bufferPausedOffsetSec = 0;
    this._pausedCueIndex = -1;
    this._pausedFallbackText = '';

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this._refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => this._refreshVoices());
    }
  }

  get isSpeechBusy() {
    return Boolean(this._speechLoading || this._speechPlaying);
  }

  get activeCueIndex() {
    return this._activeCueIndex;
  }

  get speechSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  get hasNeuralVoices() {
    return this.getNeuralVoicesForLang(this.lang).length > 0;
  }

  _pickDefaultNeuralTrack(tracks) {
    if (!tracks.length) return null;
    const preferredId = DEFAULT_NEURAL_VOICE_BY_LANG[this.lang];
    return (preferredId && tracks.find((t) => t.id === preferredId)) || tracks[0];
  }

  get activeTrack() {
    const matching = this.getNeuralVoicesForLang(this.lang);
    if (!matching.length) return null;
    if (this._activeTrackId) {
      const found = matching.find((t) => t.id === this._activeTrackId);
      if (found) return found;
    }
    if (this.voiceURI) {
      const found = matching.find((t) => t.id === this.voiceURI);
      if (found) return found;
    }
    return this._pickDefaultNeuralTrack(matching);
  }

  getNeuralVoicesForLang(lang = this.lang) {
    return this._lessonAudioTracks.filter((t) => t.lang === lang);
  }

  setLessonAudioTracks(tracks = []) {
    this.stopSpeech();
    this._lessonAudioTracks = Array.isArray(tracks) ? tracks : [];
    const matching = this.getNeuralVoicesForLang(this.lang);
    if (matching.length) {
      const preferred =
        matching.find((t) => t.id === this.voiceURI) || this._pickDefaultNeuralTrack(matching);
      this._activeTrackId = preferred.id;
    } else {
      this._activeTrackId = '';
    }
    this._emitVoices();
  }

  async preloadActiveTrack() {
    const track = this.activeTrack;
    if (!track || !Array.isArray(track.files) || !track.files.length) return false;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    const loads = track.files.map(async (relUrl) => {
      const url = new URL(relUrl, document.baseURI).href;
      if (this._audioBufferCache.has(url)) return;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arrayBuf = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        this._audioBufferCache.set(url, decoded);
      } catch (err) {
        console.warn('[Audio] Pre-decodifica clip neurale fallita:', relUrl, err);
      }
    });

    this._loadingTrackPromise = Promise.all(loads);
    await this._loadingTrackPromise;
    return true;
  }

  _scoreBrowserVoice(voice, targetLang) {
    const name = (voice.name || '').toLowerCase();
    const lang = (voice.lang || '').toLowerCase();
    const exactLang = targetLang === 'en' ? 'en-us' : 'it-it';
    let score = 0;

    if (lang.startsWith(targetLang)) score += 100;
    if (lang === exactLang) score += 25;

    // Heavily favor modern neural/natural voices
    if (name.includes('natural') || name.includes('online')) score += 90;
    if (name.includes('neural') || name.includes('wavenet') || name.includes('studio')) score += 85;
    if (name.includes('google italiano') || name.includes('google us english')) score += 70;
    if (name.includes('premium') || name.includes('enhanced')) score += 65;
    if (name.includes('isabella') || name.includes('diego') || name.includes('andrew') || name.includes('ava')) score += 45;
    if (name.includes('federica') || name.includes('luca') || name.includes('paola')) score += 35;

    // Deprioritize legacy 90s-sounding desktop SAPI voices
    if (name.includes('espeak') || name.includes('festival')) score -= 60;
    if (name.includes('cosimo') || name.includes('elsa desktop')) score -= 20;
    if (voice.localService && !name.includes('enhanced') && !name.includes('premium') && !name.includes('natural')) {
      score -= 10;
    }

    return score;
  }

  _refreshVoices() {
    if (!this.speechSupported) {
      this._voices = [];
      return;
    }
    try {
      this._voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this._voices = [];
    }
    this._emitVoices();
  }

  _emitVoices() {
    for (const cb of this._voiceListeners) {
      try {
        cb(this.getVoicesForLang(this.lang));
      } catch (err) {
        console.warn('[Audio] Errore listener voci:', err);
      }
    }
  }

  onVoicesChange(cb) {
    this._voiceListeners.add(cb);
    return () => this._voiceListeners.delete(cb);
  }

  getVoicesForLang(lang = this.lang) {
    const neural = this.getNeuralVoicesForLang(lang).map((t) => ({
      voiceURI: t.id,
      name: t.label,
      lang: lang === 'en' ? 'en-US' : 'it-IT',
      isNeural: true,
    }));

    // When recorded neural tracks exist for this lesson/language, expose only those.
    if (neural.length > 0) {
      return neural;
    }

    const langPrefix = lang === 'en' ? 'en' : 'it';
    const matchingBrowserVoices = this._voices.filter((v) =>
      String(v.lang || '').toLowerCase().startsWith(langPrefix)
    );
    const pool = matchingBrowserVoices.length > 0 ? matchingBrowserVoices : this._voices;

    return [...pool].sort(
      (a, b) => this._scoreBrowserVoice(b, lang) - this._scoreBrowserVoice(a, lang) || a.name.localeCompare(b.name)
    );
  }

  ensureContext() {
    if (this._ctx) {
      if (this._ctx.state === 'suspended') {
        this._ctx.resume().catch(() => {});
      }
      return this._ctx;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      console.warn('[Audio] Web Audio API non supportata.');
      return null;
    }

    this._ctx = new AudioCtx();

    this._masterGain = this._ctx.createGain();
    this._masterGain.gain.value = this.sfxEnabled ? 0.55 : 0;
    this._masterGain.connect(this._ctx.destination);

    this._voiceGain = this._ctx.createGain();
    this._voiceGain.gain.value = this.voiceEnabled ? 0.96 : 0;
    this._voiceGain.connect(this._ctx.destination);

    if (typeof this._ctx.createMediaStreamDestination === 'function') {
      this._streamDest = this._ctx.createMediaStreamDestination();
      this._masterGain.connect(this._streamDest);
      this._voiceGain.connect(this._streamDest);
    }

    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  }

  getAudioStream() {
    this.ensureContext();
    return this._streamDest ? this._streamDest.stream : null;
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
    if (this._masterGain && this._ctx) {
      const now = this._ctx.currentTime;
      this._masterGain.gain.cancelScheduledValues(now);
      this._masterGain.gain.setTargetAtTime(this.sfxEnabled ? 0.55 : 0, now, 0.02);
    }
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = Boolean(enabled);
    if (this._voiceGain && this._ctx) {
      const now = this._ctx.currentTime;
      this._voiceGain.gain.cancelScheduledValues(now);
      this._voiceGain.gain.setTargetAtTime(this.voiceEnabled ? 0.96 : 0, now, 0.02);
    }
    if (!this.voiceEnabled) {
      this.stopSpeech();
    }
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'it';
    const neural = this.getNeuralVoicesForLang(this.lang);
    const defaultTrack = this._pickDefaultNeuralTrack(neural);
    this._activeTrackId = defaultTrack ? defaultTrack.id : '';
    this.resetCueState();
    this.stopSpeech();
    this._emitVoices();
  }

  setSpeed(speed) {
    const val = Number(speed);
    this.speed = Number.isFinite(val) ? Math.min(2, Math.max(0.5, val)) : 1.0;
    if (this._activeHtmlAudio) {
      this._activeHtmlAudio.playbackRate = this.speed;
      this._activeHtmlAudio.preservesPitch = true;
    }
  }

  setVoiceURI(uri) {
    this.voiceURI = uri || '';
    const foundNeural = this._lessonAudioTracks.find((t) => t.id === this.voiceURI);
    if (foundNeural) {
      this._activeTrackId = foundNeural.id;
      this.preloadActiveTrack();
    } else if (!this.voiceURI) {
      const neural = this.getNeuralVoicesForLang(this.lang);
      const defaultTrack = this._pickDefaultNeuralTrack(neural);
      this._activeTrackId = defaultTrack ? defaultTrack.id : '';
    } else {
      this._activeTrackId = '';
    }
    this.stopSpeech();
    this.resetCueState();
  }

  resetCueState() {
    this._lastSubtitleIndex = -1;
    this._firedCueKeys.clear();
  }

  stopExportScheduledVoice() {
    for (const node of this._exportScheduledNodes) {
      try {
        node.stop();
      } catch {
        // ignore
      }
    }
    this._exportScheduledNodes = [];
  }

  scheduleExportVoice(subtitles, prerollSec = 0.18) {
    this.stopExportScheduledVoice();
    if (!this.voiceEnabled) return false;
    const track = this.activeTrack;
    if (!track || !Array.isArray(track.files)) return false;
    const ctx = this.ensureContext();
    if (!ctx || !this._voiceGain) return false;

    const baseTime = ctx.currentTime + prerollSec;
    subtitles.forEach((cue, idx) => {
      const relUrl = track.files[idx];
      if (!relUrl) return;
      const url = new URL(relUrl, document.baseURI).href;
      const buf = this._audioBufferCache.get(url);
      if (!buf) return;

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const gain = ctx.createGain();
      const startAt = baseTime + cue.startSec;
      const endAt = startAt + buf.duration;

      // Micro fade-in (14ms) and fade-out (20ms) to avoid zero-crossing clicks
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(1.0, startAt + 0.014);
      gain.gain.setValueAtTime(1.0, Math.max(startAt + 0.02, endAt - 0.02));
      gain.gain.linearRampToValueAtTime(0.0001, endAt);

      src.connect(gain);
      gain.connect(this._voiceGain);
      src.start(startAt);
      this._exportScheduledNodes.push(src);
    });
    return this._exportScheduledNodes.length > 0;
  }

  stopSpeech() {
    this._playToken += 1;
    this._speechPlaying = false;
    this._speechLoading = false;
    this._activeCueIndex = -1;
    this._pausedCueIndex = -1;
    this._bufferPausedOffsetSec = 0;
    if (this._activeBufferSource) {
      try {
        this._activeBufferSource.onended = null;
        this._activeBufferSource.stop();
      } catch {
        // ignore
      }
      this._activeBufferSource = null;
    }
    if (this._activeHtmlAudio) {
      try {
        this._activeHtmlAudio.onended = null;
        this._activeHtmlAudio.onerror = null;
        this._activeHtmlAudio.pause();
        this._activeHtmlAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this._activeHtmlAudio = null;
    }
    if (this.speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  pauseSpeech() {
    if (this._activeHtmlAudio && !this._activeHtmlAudio.paused) {
      this._activeHtmlAudio.pause();
      this._speechPlaying = false;
    }
    if (this._activeBufferSource) {
      const ctx = this._ctx;
      const elapsed = ctx ? Math.max(0, ctx.currentTime - this._bufferStartCtxTime) : 0;
      this._bufferPausedOffsetSec = this._bufferStartOffsetSec + elapsed;
      this._pausedCueIndex = this._activeCueIndex;
      this._playToken += 1;
      try {
        this._activeBufferSource.onended = null;
        this._activeBufferSource.stop();
      } catch {
        // ignore
      }
      this._activeBufferSource = null;
      this._speechPlaying = false;
      this._speechLoading = false;
    }
    if (this.speechSupported) {
      try {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
          this._speechPlaying = false;
        }
      } catch {
        // ignore
      }
    }
  }

  resumeSpeech() {
    if (!this.voiceEnabled) return;
    if (this._activeHtmlAudio && this._activeHtmlAudio.paused) {
      this._speechPlaying = true;
      this._activeHtmlAudio.play().catch(() => {
        this._speechPlaying = false;
      });
      return;
    }
    if (this._pausedCueIndex !== -1) {
      const cueIdx = this._pausedCueIndex;
      const offset = this._bufferPausedOffsetSec;
      const fallback = this._pausedFallbackText;
      this._pausedCueIndex = -1;
      this._playNeuralCue(cueIdx, fallback, offset);
      return;
    }
    if (this.speechSupported) {
      try {
        if (window.speechSynthesis.paused) {
          this._speechPlaying = true;
          window.speechSynthesis.resume();
        }
      } catch {
        // ignore
      }
    }
  }

  async _playNeuralCue(idx, fallbackText, offsetSec = 0) {
    const track = this.activeTrack;
    if (!track || !track.files || !track.files[idx]) {
      this.speakText(fallbackText, idx);
      return;
    }
    const url = new URL(track.files[idx], document.baseURI).href;
    const startOffset = Math.max(0, Number(offsetSec) || 0);

    this.stopSpeech();
    const token = ++this._playToken;
    this._activeCueIndex = idx;
    this._pausedFallbackText = fallbackText || '';

    // For speed != 1.0x use HTMLAudioElement with preservesPitch
    if (Math.abs(this.speed - 1.0) > 0.01) {
      let audio = this._htmlAudioCache.get(url);
      if (!audio) {
        audio = new Audio(url);
        audio.preload = 'auto';
        this._htmlAudioCache.set(url, audio);
      }
      audio.playbackRate = this.speed;
      audio.preservesPitch = true;
      audio.onended = () => {
        if (this._playToken === token) {
          this._speechPlaying = false;
          this._activeHtmlAudio = null;
        }
      };
      audio.onerror = () => {
        if (this._playToken === token) {
          this._speechPlaying = false;
          this._activeHtmlAudio = null;
        }
      };
      try {
        audio.currentTime = startOffset;
      } catch {
        // If metadata not loaded yet, start from 0
      }
      this._activeHtmlAudio = audio;
      this._speechPlaying = true;
      audio.play().catch((err) => {
        if (this._playToken !== token) return;
        this._speechPlaying = false;
        this._activeHtmlAudio = null;
        console.warn('[Audio] Riproduzione MP3 neurale bloccata, fallback TTS:', err);
        this.speakText(fallbackText, idx);
      });
      return;
    }

    // At 1.0x use Web Audio AudioBuffer with micro fade-in/out & exact offset support
    const ctx = this.ensureContext();
    if (!ctx || !this._voiceGain) {
      this.speakText(fallbackText, idx);
      return;
    }

    let buf = this._audioBufferCache.get(url);
    if (!buf) {
      this._speechLoading = true;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arrayBuf = await res.arrayBuffer();
        buf = await ctx.decodeAudioData(arrayBuf.slice(0));
        this._audioBufferCache.set(url, buf);
      } catch (err) {
        if (this._playToken !== token) return;
        this._speechLoading = false;
        console.warn('[Audio] Caricamento clip neurale fallito, fallback TTS:', err);
        this.speakText(fallbackText, idx);
        return;
      }
      if (this._playToken !== token) return;
      this._speechLoading = false;
    }

    if (startOffset >= buf.duration - 0.05) {
      this._speechPlaying = false;
      this._speechLoading = false;
      return;
    }

    const remaining = Math.max(0.04, buf.duration - startOffset);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const endAt = now + remaining;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(1.0, now + Math.min(0.014, remaining * 0.25));
    gain.gain.setValueAtTime(1.0, Math.max(now + 0.02, endAt - 0.02));
    gain.gain.linearRampToValueAtTime(0.0001, endAt);

    src.connect(gain);
    gain.connect(this._voiceGain);
    src.onended = () => {
      if (this._activeBufferSource === src) this._activeBufferSource = null;
      if (this._playToken === token) {
        this._speechPlaying = false;
      }
    };
    this._activeBufferSource = src;
    this._bufferStartCtxTime = now;
    this._bufferStartOffsetSec = startOffset;
    this._speechPlaying = true;
    src.start(now, startOffset);
  }

  speakText(text, cueIdx = -1) {
    if (!this.speechSupported || !this.voiceEnabled || !text) return;
    try {
      window.speechSynthesis.cancel();
      const token = ++this._playToken;
      this._activeCueIndex = cueIdx;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.lang === 'en' ? 'en-US' : 'it-IT';
      utterance.rate = this.speed;
      utterance.pitch = 1.0;

      const browserVoices = [...this._voices].sort(
        (a, b) => this._scoreBrowserVoice(b, this.lang) - this._scoreBrowserVoice(a, this.lang)
      );
      const selected =
        (this.voiceURI && this._voices.find((v) => v.voiceURI === this.voiceURI)) ||
        browserVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(this.lang)) ||
        browserVoices[0];

      if (selected) {
        utterance.voice = selected;
        utterance.lang = selected.lang || utterance.lang;
      }

      utterance.onend = () => {
        if (this._playToken === token) this._speechPlaying = false;
      };
      utterance.onerror = () => {
        if (this._playToken === token) this._speechPlaying = false;
      };

      this._speechPlaying = true;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      this._speechPlaying = false;
      console.warn('[Audio] Impossibile avviare sintesi vocale:', err);
    }
  }

  syncSubtitleSpeech(timeSec, subtitles, isPlaying) {
    if (!Array.isArray(subtitles) || !subtitles.length) return -1;
    const idx = subtitles.findIndex((s) => timeSec >= s.startSec && timeSec < s.endSec);

    if (idx !== -1 && idx !== this._lastSubtitleIndex) {
      this._lastSubtitleIndex = idx;
      if (isPlaying && this.voiceEnabled) {
        const text = this.lang === 'en' ? subtitles[idx].en || subtitles[idx].it : subtitles[idx].it;
        const delta = Math.max(0, timeSec - subtitles[idx].startSec);
        const offsetSec = delta > 0.25 ? delta : 0;
        if (this.activeTrack) {
          this._playNeuralCue(idx, text, offsetSec);
        } else {
          this.speakText(text, idx);
        }
      }
    } else if (idx === -1 && !this.isSpeechBusy) {
      this._lastSubtitleIndex = -1;
    }

    return idx;
  }

  syncSfxCues(prevTime, currTime, sfxCues) {
    if (!this.sfxEnabled || !Array.isArray(sfxCues) || !sfxCues.length) return;
    if (currTime < prevTime) {
      this._firedCueKeys.clear();
      return;
    }

    for (let i = 0; i < sfxCues.length; i += 1) {
      const cue = sfxCues[i];
      const key = `${i}_${cue.atSec}`;
      if (this._firedCueKeys.has(key)) continue;
      if (cue.atSec >= prevTime && cue.atSec <= currTime && currTime - cue.atSec < 0.85) {
        this._firedCueKeys.add(key);
        this.playSfx(cue.type, cue);
      }
    }
  }

  playSfx(type = 'chime', params = {}) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this._masterGain) return;

    const now = ctx.currentTime;
    const vol = Math.min(1, Math.max(0.05, Number(params.gain ?? 0.5)));

    switch (type) {
      case 'whoosh':
        this._playWhoosh(ctx, now, params.duration || 0.75, vol * 0.48);
        break;
      case 'pulse':
        this._playTone(ctx, now, 110, 220, params.duration || 0.42, 'sine', vol * 0.5);
        break;
      case 'nuclear_lock':
        this._playTone(ctx, now, 78, 52, 0.35, 'triangle', vol * 0.58);
        this._playTone(ctx, now + 0.05, 196, 261.6, 0.38, 'sine', vol * 0.32);
        break;
      case 'orbit_hum':
        this._playTone(ctx, now, 196, 293.66, 0.9, 'sine', vol * 0.24);
        this._playTone(ctx, now + 0.08, 293.66, 392.0, 0.8, 'triangle', vol * 0.14);
        break;
      case 'photon_emit':
        this._playTone(ctx, now, 420, 1240, 0.52, 'sine', vol * 0.36);
        this._playTone(ctx, now + 0.06, 840, 1760, 0.42, 'triangle', vol * 0.2);
        break;
      case 'transition':
        this._playWhoosh(ctx, now, 0.45, vol * 0.32);
        this._playTone(ctx, now + 0.04, 330, 440, 0.35, 'sine', vol * 0.2);
        break;
      case 'chime':
      default:
        this._playTone(ctx, now, 523.25, 659.25, 0.45, 'sine', vol * 0.3);
        this._playTone(ctx, now + 0.11, 783.99, 1046.5, 0.58, 'sine', vol * 0.22);
        break;
    }
  }

  _playTone(ctx, startTime, freqStart, freqEnd, duration, wave, peakGain) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this._masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  _playWhoosh(ctx, startTime, duration, peakGain) {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(280, startTime);
    filter.frequency.exponentialRampToValueAtTime(1600, startTime + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(340, startTime + duration);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + duration * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this._masterGain);
    noise.start(startTime);
    noise.stop(startTime + duration + 0.03);
  }

  dispose() {
    this.stopSpeech();
    this.stopExportScheduledVoice();
    if (this._ctx) {
      this._ctx.close().catch(() => {});
      this._ctx = null;
      this._masterGain = null;
      this._voiceGain = null;
      this._streamDest = null;
    }
  }
}
