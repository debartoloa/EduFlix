# Changelog

All notable changes to **EduFlix** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.8.4] - 2026-12-28

### Fixed
- **Definitive card hover & hero preview fix:** Removed the legacy hardcoded 2D canvas overlay (`card-preview-canvas` / `drawThemePreview` fallback to `'atom'`) from lesson cards in `js/catalog.js` and `css/style.css`. Lesson cards now always display their real thumbnail with a smooth Netflix-style zoom on hover/focus (`scale(1.07)`), and the Hero banner renders the featured lesson's real thumbnail with a slow cinematic Ken Burns zoom so future lessons can never display the wrong subject. Updated `viaggio-nel-cosmo` `previewTheme` to `"cosmos"` in `catalog.json`.

## [0.8.3] - 2026-12-28

### Changed
- **Shortened PWA app name:** Set `manifest.json` `name` and `index.html` `<title>` / `application-name` to `"EduFlix"` so installed shortcuts stay concise.
- **Updated `viaggio-nel-cosmo` thumbnail (`contentVersion: 3`):** Replaced the flat vector placeholder with a photorealistic 16:9 CGI space poster (`640×360`).

### Fixed
- **Voice selector filtered to available voices only:** When a lesson has recorded neural audio tracks (`audioTracks`) for the active language, `#hud-voice-select` now shows only those real tracks (no `"Voce auto"` and no unrecorded browser Web Speech API voices). When falling back to browser TTS (no recorded track for that language), voices are now filtered to match the active language (`it` / `en`) instead of listing every system language.

## [0.8.2] - 2026-12-28

### Fixed
- **Player Topbar auto-hide:** `.player-topbar` now hides and reveals smoothly together with `.studio-hud` after `2.5s` of inactivity (slides upward with opacity fade, stays visible on hover/focus/pause, reappears on pointer or touch movement inside the canvas).

## [0.8.1] - 2026-12-28

### Fixed
- **Guaranteed Audio-Video Sync (Audio-Master Speech Gate):**
  - Added real-time speech state tracking (`isSpeechBusy`, `activeCueIndex`, anti-race `_playToken`), exact offset seeking (`offsetSec`), and true Web Audio pause/resume at `1.0×` in `js/audio-engine.js`.
  - Added `_getNextAudioBarrier()` Speech Gate in `js/player.js`: the player now holds chapter/scene transitions and cue switches until the active narrator clip finishes (`onended`), preventing voice cut-offs or premature scene changes across all voices, speeds, and browser TTS fallback.
  - Fixed `toggleVoice()` re-enabling neural audio instead of falling back to browser TTS.
  - Hardened `tools/sync_timings.py` to guarantee at least `0.25s` clean silence between each subtitle's end and the next chapter's `startSec`, and re-synced all 4 lessons' `timing.json`.

## [0.8.0] - 2026-12-28

### Added
- **Auto-prune & clean replacement in `js/content-sync.js`:**
  - Lessons removed from `catalog.json` on GitHub are now automatically detected (`removedLessonIds`), purged from `eduflix-content-v1` cache and `localStorage`, and removed live from the PWA catalog.
  - Updated lessons purge stale cached assets (old modules, thumbnails, audio clips) before downloading the new version so only the latest revision is visible.
- **Multi-engine expressive voiceover pipeline (`tools/generate_voiceover.py` & `tools/voice_audition.py`):**
  - Supports **Gemini TTS API** (style-directed teacher personas by age group), local CPU **Kokoro-82M ONNX** (Apache 2.0, `im_nicola`, `if_sara`, `am_michael`), and **edge-tts** fallback.
  - Automatic FFmpeg broadcast vocal mastering chain (`80 Hz` high-pass, warmth/presence EQ, soft compression, `-16 LUFS` loudnorm).
  - Side-by-side HTML audition generator in `tools/audition_output/index.html`.
- **Default artistic direction template** saved in `AGENTS.md` for all future 3D lessons (CGI / 3D game quality).

### Changed
- Rebuilt `lessons/discorso-diretto-indiretto.js` (`contentVersion: "2"`, `1:57`) with golden-hour GLSL Sky Dome, GLSL brook shader, `96×96` procedural park terrain, PBR props, 20 dynamic camera keyframes, and **Kokoro Sara (Mastered)** as default Italian voice (plus **Kokoro Nicola** and **Kokoro Michael** EN).

## [0.7.0] - 2026-12-28

### Added
- **Lesson Update Checker & On-Demand Downloader (`js/content-sync.js`):**
  - Header **Lezioni** button (with live pending-updates badge & spinning indicator), footer trigger, and dedicated **Aggiornamento Lezioni** modal showing per-lesson status (`Nuova`, `Aggiornata`, `Offline ✓`, `Online`), progress bar, and explicit error diagnostics with **Riprova**.
  - Automatic silent check for new/updated lessons on startup, tab focus (`visibilitychange`), reconnect (`online`), and periodic interval (`10m`), surfacing a non-intrusive floating banner stacked cleanly above PWA app updates.
  - Explicit `CONTENT_SYNC` finite state machine in `js/fsm.js` and persistent sync metadata in `localStorage` (`js/storage.js`).
- **Content Updates Decoupled from `APP_VERSION`:**
  - Two-tier Service Worker caching in `sw.js`: `eduflix-app-v0.7.0` for App Shell and persistent `eduflix-content-v1` for `catalog.json`, `lessons/*`, and `assets/thumbnails/*` (downloaded lessons survive app shell updates).
  - Removed hardcoded lesson modules and thumbnails from `sw.js` `PRECACHE_URLS`.
  - Added deterministic `getLessonRevision(lesson, catalog)` cache-busting (`?rev=`) strictly driven by content metadata (`contentVersion`, `updatedAt`, `durationSec`, `chapterCount`), never `APP_VERSION`.
  - Documented the rule in `LESSON_SPEC.md` and `AGENTS.md`: adding or modifying lessons never bumps `APP_VERSION`.

## [0.6.0] - 2026-12-28

### Added
- 4 selectable modern neural Italian voices for `struttura-atomo` and `eruzione-pompei`:
  - **Giuseppe (Calda IT)** (`it-IT-GiuseppeMultilingualNeural`)
  - **Isabella (Donna IT)** (`it-IT-IsabellaNeural`)
  - **William (Baritono Multi)** (`en-AU-WilliamMultilingualNeural`)
  - **Brian (Spot Multi)** (`en-US-BrianMultilingualNeural`)
  *(plus **Andrew (EN • Neural)** for English mode)*
- Re-synced `timing.json` via `tools/sync_timings.py` across all 5 voices with zero audio overflows.
- Added fast-path lesson authoring workflow: `AGENTS.md`, `lessons/_template.js`, and quick-read rule at the top of `LESSON_SPEC.md`.

## [0.5.0] - 2026-12-28

### Added
- New high-school 3D Economia Aziendale lesson `lessons/partita-doppia.js` (**La Partita Doppia in Economia Aziendale** — 14–18 anni):
  - **The Pacioli Observatory:** reflective marble compass floor, overhead glowing architectural halo rings, drifting golden dust motes, and a monumental animated 3D Golden Balance Scale with deterministic damped-oscillation physics, cyan `DARE` & amber `AVERE` pans, stacking euro coins, and emerald equilibrium lock pulses (`Σ DARE = Σ AVERE`).
  - **6 structured high-school chapters:** Venezia 1494 (3D illuminated *Summa de Arithmetica* book), Il Mastrino a T (debunking the `"Dare = pagare?"` myth), I Due Mondi (Financial `VF+/VF−` vs Economic `VE−/VE+` mirror monoliths), live startup case study **NovaCaffè S.r.l.** (3D specialty coffee bar with steaming espresso machine, bank vault, coffee sacks, articulated founders, 5 dynamic live 3D Mastrini a T, parabolic value flow packets, and live **Libro Giornale** console), Vendita e Permutazione Finanziaria (`Debiti v/fornitori` closing to `€ 0`), and **Bilancio d'Esercizio** grand finale (3D **Conto Economico** bars showing `+€ 1.500` Utile Netto and **Stato Patrimoniale** equal-height crystal columns `€ 11.500 = € 11.500` joined by a golden laser level beam).
  - 15 bilingual IT/EN subtitles with live 3D board translation, 22 synced Web Audio SFX cues, 19 automated camera keyframes, and 45 pre-generated neural voiceover clips (`Isabella`, `Diego` IT & `Andrew` EN) with exact `timing.json` audio sync.
- Added `economia-aziendale` subject to `catalog.json`, animated `accounting` preview graphic in `js/catalog.js` (Hero Banner & hover card micro-preview), and 16:9 PNG poster generator in `tools/verify_thumbnails.py` (`assets/thumbnails/partita-doppia.png`).
- Updated `tests/validate.mjs` to validate every lesson registered in `catalog.json` automatically.

## [0.4.0] - 2026-12-28

### Changed
- **Major 3D visual overhaul of `lessons/eruzione-pompei.js` (Pompeii 79 AD):**
  - Enabled real-time `PCFSoftShadowMap` shadows across the player renderer and extended camera far plane (`420`) & orbit zoom range.
  - Added custom GLSL procedural Sky Dome (Rayleigh day sky, solar disk, directional volcanic ash storm front, crater reflection, and lightning cloud scatter) and shimmering Bay of Naples sea shader.
  - Replaced basic cone with high-resolution `128×110` FBM heightmap terrain sculpting Mount Vesuvius, Monte Somma caldera ridge, eroded gullies, animated GLSL molten lava crater pool, flank lava fissures, magma conduit, and expanding seismic shockwaves.
  - Upgraded Pompeii cityscape with polygonal basalt `basoli` road + chariot wheel ruts + stepping stones (`passi pedonali`), fluted Corinthian Temple of Jupiter with twin fire braziers, Triumphal Arch framing Vesuvius, two-story East Forum Colonnade shelter, Pompeian `Thermopolium` street tavern with sunken `dolia`, carved public fountain with animated water jet, Roman aqueduct arcade, wind-swept stone pines/cypresses, and animated bolting birds.
  - Rebuilt crowd with **26 articulated multi-joint Roman citizens** (senators, matronae, merchants, crested guards with spears, children) performing multi-phase storytelling: Forum conversations & strolls → tremor alarm pointing at summit → frantic fleeing glancing back → crouching under the colonnade shielding their heads.
  - Replaced blocky spheres with **266 soft volumetric billboard cloud sprites** (Plinian ash column, pine umbrella canopy, and rolling glowing pyroclastic surge), **6 forked multi-branch volcanic lightning bolts**, 32 glowing lava bombs, and 1,600 dual-layer ash & glowing ember particles.

## [0.3.2] - 2026-12-28

### Added
- Smooth auto-hide for the fullscreen 3D Player bottom Studio HUD after `2.5s` of inactivity (slides gently downward with opacity fade) and instant reveal on pointer movement or touch inside the WebGL canvas.
- Subtitles slide slightly closer to the bottom edge while the Studio HUD is hidden for a clean cinematic viewing experience.

## [0.3.1] - 2026-12-28

### Fixed
- Fixed stale cached `js/catalog.js` causing wrong card preview (atom shown on Pompeii card) by adding explicit `?v=0.3.1` cache-busting on ES module imports across `js/app.js`, `js/player.js`, and `js/catalog.js`.

### Added
- Static 16:9 PNG poster thumbnails (`assets/thumbnails/eruzione-pompei.png`, `assets/thumbnails/struttura-atomo.png`) rendered immediately in catalog cards with smooth hover canvas micro-preview overlay.
- Reusable pre-publish script `tools/verify_thumbnails.py` that verifies and auto-regenerates missing or invalid lesson thumbnails.
- Automated thumbnail integrity checks in `tests/validate.mjs`.

## [0.3.0] - 2026-12-28

### Added
- New flagship 3D high-school lesson `lessons/eruzione-pompei.js` (**L'Eruzione del Vesuvio — Pompei, 79 d.C.**):
  - Sculpted stratovolcano Vesuvius with lava pool, subterranean magma chamber glow, and tremor animations.
  - Ancient Pompeii Forum with Temple of Jupiter, fluted columns, terracotta-roofed Roman domus houses, stone pines, and cobblestone plaza.
  - 16 articulated **animated Roman citizens** (senators, merchants carrying amphorae, guards with crests, townsfolk) transitioning from calm stroll → alarmed gaze → frantic fleeing with arms shielding their heads!
  - Plinian pine-tree ash column, volcanic lightning bolts, arcing lava bombs, 950 falling lapilli/pumice particles, ash ground blanket, and rolling glowing pyroclastic surge.
  - 6 chapters, 12 bilingual IT/EN subtitles, 13 synced Web Audio SFX cues, 12 automated camera keyframes, and 36 neural voiceover clips (`Isabella`, `Diego`, `Andrew`).
- Added `storia-geologia` subject and procedural `volcano` preview graphic in `js/catalog.js` (Hero banner and lesson cards).

## [0.2.0] - 2026-12-28

### Added
- Pre-generated **modern neural voiceovers** (`edge-tts` MP3 clips) for `lessons/struttura-atomo.js`: **Isabella (IT • Neural)**, **Diego (IT • Neural)**, and **Andrew (EN • Neural)**.
- Reusable voiceover generator script `tools/generate_voiceover.py`.
- `AudioEngine` Web Audio `AudioBuffer` decoding & sample-accurate playback/export with micro fade-in (`14ms`) / fade-out (`20ms`), plus `HTMLAudioElement` `preservesPitch = true` for non-`1.0×` speeds.
- Neural voiceover track muxing directly into exported `.webm` videos alongside Web Audio SFX.
- Smart voice ranking for `speechSynthesis` fallback (prioritizes Natural/Online/Neural/Google voices over legacy desktop SAPI voices).

### Fixed
- Upgraded `lessons/struttura-atomo.js` `manifest` to include `audioTracks` for instant neural playback on desktop and mobile browsers.

## [0.1.0] - 2026-12-28

### Added
- Zero-build-step Vanilla HTML/CSS/ES6+ PWA architecture compatible with GitHub Pages and offline standalone installation.
- Netflix-inspired dark UI palette (`#000000`, `#0E0E10`, `#1A1A1D`, `#E50914`, `#B20710`, `#FFFFFF`) with `Montserrat` 700/800 display headings and iOS Standalone safe-area handling.
- Dynamic catalog powered by `catalog.json` with fixed header, live search, Subject & Age Group filters, animated Hero Banner, horizontal scrollable carousels, and hover zoom cards with animated micro-previews.
- Fullscreen Three.js 3D Player (`OrbitControls`, automated `cameraKeyframes` cinematography, free orbit/zoom with **Riprendi Regia** button, keyboard shortcuts).
- 3-row Studio HUD with Play/Pause, Restart, **SFX ON/OFF** (Web Audio API), **Voice ON/OFF** (Web Speech API), **Subtitles CC ON/OFF**, `IT / EN` toggle, voice/speed/preset selectors, live timecode/FPS telemetry, scrubber, and clickable chapter pills.
- Local `.webm` video export pipeline (`MediaRecorder` + offscreen 2D compositing + WebGL warm-up + pre-roll/tail stabilization) with IndexedDB export history modal.
- GitHub Releases upload integration (`localStorage` PAT, connection check, automatic release creation, XHR upload progress bar, explicit HTTP error diagnostics).
- Screen Wake Lock support (user-configurable toggle in Settings, auto re-acquire on `visibilitychange`).
- PWA Service Worker with Network-First strategy, controlled update banner (version comparison), PNG-only icons (including maskable & inline Base64 `apple-touch-icon`), and **Installa App** flow.
- Pilot 3D lesson `lessons/struttura-atomo.js` (Carbon-12 atom with 6 protons, 6 neutrons, K/L shells, quantum jump, emitted photon, synced IT/EN subtitles, SFX cues, and camera keyframes).
- Modular lesson standard documented in `LESSON_SPEC.md`.
- Cross-platform local server launchers (`start.bat`, `start.sh`) and CLI validation suite (`tests/validate.mjs`, `tests/run_all.sh`).
