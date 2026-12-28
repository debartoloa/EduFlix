export class AudioEngine {
  constructor() {
    this._ctx = null;
    this._masterGain = null;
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

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this._refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => this._refreshVoices());
    }
  }

  get speechSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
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
    const prefix = lang === 'en' ? 'en' : 'it';
    const matching = this._voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    const others = this._voices.filter((v) => !matching.includes(v));
    // Prefer local / natural Italian/English voices first
    matching.sort((a, b) => {
      const aExact = a.lang.toLowerCase() === (lang === 'en' ? 'en-us' : 'it-it') ? 1 : 0;
      const bExact = b.lang.toLowerCase() === (lang === 'en' ? 'en-us' : 'it-it') ? 1 : 0;
      return bExact - aExact || a.name.localeCompare(b.name);
    });
    return [...matching, ...others];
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

    if (typeof this._ctx.createMediaStreamDestination === 'function') {
      this._streamDest = this._ctx.createMediaStreamDestination();
      this._masterGain.connect(this._streamDest);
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
    if (!this.voiceEnabled) {
      this.stopSpeech();
    }
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'it';
    this.resetCueState();
    this.stopSpeech();
  }

  setSpeed(speed) {
    const val = Number(speed);
    this.speed = Number.isFinite(val) ? Math.min(2, Math.max(0.5, val)) : 1.0;
  }

  setVoiceURI(uri) {
    this.voiceURI = uri || '';
  }

  resetCueState() {
    this._lastSubtitleIndex = -1;
    this._firedCueKeys.clear();
  }

  stopSpeech() {
    if (!this.speechSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  pauseSpeech() {
    if (!this.speechSupported) return;
    try {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      }
    } catch {
      // ignore
    }
  }

  resumeSpeech() {
    if (!this.speechSupported || !this.voiceEnabled) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      // ignore
    }
  }

  speakText(text) {
    if (!this.speechSupported || !this.voiceEnabled || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.lang === 'en' ? 'en-US' : 'it-IT';
      utterance.rate = this.speed;
      utterance.pitch = 1.0;

      const available = this.getVoicesForLang(this.lang);
      const selected =
        (this.voiceURI && this._voices.find((v) => v.voiceURI === this.voiceURI)) ||
        available.find((v) => v.lang && v.lang.toLowerCase().startsWith(this.lang)) ||
        available[0];

      if (selected) {
        utterance.voice = selected;
        utterance.lang = selected.lang || utterance.lang;
      }

      window.speechSynthesis.speak(utterance);
    } catch (err) {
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
        this.speakText(text);
      }
    } else if (idx === -1) {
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

    // Anti-click 15ms fade-in & smooth exponential decay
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
    if (this._ctx) {
      this._ctx.close().catch(() => {});
      this._ctx = null;
      this._masterGain = null;
      this._streamDest = null;
    }
  }
}
