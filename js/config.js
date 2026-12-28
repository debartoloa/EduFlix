export const APP_VERSION = '0.2.0';
export const APP_NAME = 'EduFlix';
export const CACHE_NAME = `eduflix-v${APP_VERSION}`;

export const EXPORT_PRESETS = Object.freeze({
  low: Object.freeze({
    id: 'low',
    label: 'Bassa (Leggera)',
    width: 1280,
    height: 720,
    fps: 30,
    videoBitsPerSecond: 2_500_000,
    audioBitsPerSecond: 96_000,
  }),
  web: Object.freeze({
    id: 'web',
    label: 'Qualità Web',
    width: 1280,
    height: 720,
    fps: 30,
    videoBitsPerSecond: 5_500_000,
    audioBitsPerSecond: 128_000,
  }),
  high: Object.freeze({
    id: 'high',
    label: 'Alta (Master)',
    width: 1920,
    height: 1080,
    fps: 60,
    videoBitsPerSecond: 15_000_000,
    audioBitsPerSecond: 192_000,
  }),
});

export const SPEED_OPTIONS = Object.freeze([0.8, 1.0, 1.2, 1.5]);

export const STORAGE_KEYS = Object.freeze({
  GITHUB_CONFIG: 'eduflix_github_config',
  PREFS: 'eduflix_prefs',
});

export const DEFAULT_PREFS = Object.freeze({
  sfxEnabled: true,
  voiceEnabled: true,
  subtitlesEnabled: true,
  wakeLockEnabled: true,
  lang: 'it',
  exportPreset: 'web',
  speed: 1.0,
  voiceURI: '',
});

export const DEFAULT_GITHUB_CONFIG = Object.freeze({
  token: '',
  owner: '',
  repo: '',
  releaseTag: 'eduflix-videos',
});
