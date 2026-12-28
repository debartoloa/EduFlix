# EduFlix 3D

**EduFlix** is a zero-build-step Progressive Web App (Vanilla HTML, CSS, ES6+ JavaScript, Three.js) designed as a modern streaming catalog and fullscreen 3D educational lesson player. It is fully compatible with GitHub Pages and offline standalone installation.

> **Version:** `v0.8.4` (pre-release)

---

## Features

- **Netflix-inspired Dark UI:** Deep black (`#000000` / `#0E0E10`), matte anthracite (`#1A1A1D`), crimson red (`#E50914` / `#B20710`), pure white (`#FFFFFF`), `Montserrat` 700/800 headings, responsive desktop/tablet/mobile layout, iOS Standalone safe-area handling.
- **Dynamic Catalog & Content Sync (`catalog.json`):** Fixed header with logo, search bar, **Lezioni** update checker/downloader button with badge, quick filters for Subject and Age Group, featured Hero Banner with animated backdrop, horizontal scrollable rows, and Netflix-style hover cards with live micro-previews. New or updated lessons are detected automatically (on boot, tab focus, reconnect, and periodically) and downloaded into a dedicated `eduflix-content-v1` offline cache **without incrementing `APP_VERSION`**.
- **Fullscreen 3D Player (Three.js + OrbitControls):** Opens immediately with smooth automated cinematography (`cameraKeyframes`), pause/play, free mouse/touch orbit & zoom, and a one-click **"Riprendi Regia"** button.
- **3-Row Studio HUD:**
  - Row 1: Play/Pause, Restart, **SFX ON/OFF** (Web Audio API, default ON), **Voice ON/OFF** (modern neural MP3 voiceovers `Isabella` / `Diego` IT & `Andrew` EN with smart TTS fallback, default ON), **Subtitles CC ON/OFF** (default ON), `IT / EN` language switch, voice selector, speed (`0.8×–1.5×`), export quality preset, and **Esporta Video**.
  - Row 2: Active chapter badge, live timecode, frame/FPS telemetry, version badge, and horizontal scrubber.
  - Row 3: Clickable chapter pills.
- **Local Video Export & History (IndexedDB):** Records the full automated lesson into a downloadable `.webm` video (with WebGL warm-up, pre-roll/tail stabilization, burned-in optional subtitles, and captured Web Audio SFX) and stores export history in IndexedDB.
- **GitHub Releases Upload:** Settings panel to save your GitHub Personal Access Token (PAT) locally (`localStorage`), verify repository access, and upload exported videos directly as GitHub Release assets with real-time progress bars and explicit error diagnostics.
- **PWA Ready:** Offline Network-First Service Worker with controlled update banner, PNG-only icons (including maskable and inline Base64 `apple-touch-icon`), in-app **Installa App** flow, and optional **Screen Wake Lock** during lessons/export.
- **Modular Lesson Architecture:** Every 3D lesson lives autonomously inside `lessons/<slug>.js` following [`LESSON_SPEC.md`](./LESSON_SPEC.md).

---

## Project Structure

```text
AGY-EDUFLIX/
├── index.html
├── manifest.json
├── sw.js
├── catalog.json
├── LESSON_SPEC.md
├── README.md
├── CHANGELOG.md
├── THIRD_PARTY_LICENSES.md
├── start.bat / start.sh
├── .well-known/assetlinks.json
├── assets/
│   ├── icons/          # PNG icons (192, 512, maskable, apple-touch-icon)
│   ├── img/            # EduFlix logo
│   ├── thumbnails/     # 16:9 PNG lesson poster thumbnails (640x360)
│   └── screenshots/    # Wide & narrow PWA manifest screenshots
├── css/style.css
├── js/
│   ├── config.js       # Version, export presets, defaults
│   ├── fsm.js          # Explicit finite state machines (App & Player)
│   ├── storage.js      # IndexedDB export history + localStorage prefs
│   ├── audio-engine.js # Web Audio procedural SFX + Web Speech narration
│   ├── exporter.js     # MediaRecorder WebM capture + subtitle compositing
│   ├── github-api.js   # GitHub Releases API + XHR progress upload
│   ├── catalog.js      # Catalog loader, Hero canvas, carousels, hover previews
│   ├── content-sync.js # Automatic lesson update checker & offline downloader
│   ├── player.js       # Three.js player, OrbitControls, auto-cam, Studio HUD
│   ├── pwa.js          # Service Worker updates, install flow, Wake Lock
│   └── app.js          # App orchestrator & modals
├── lessons/
│   ├── struttura-atomo.js            # Pilot 3D lesson: Carbon-12 Atom (11–13 anni)
│   ├── eruzione-pompei.js            # High-school 3D documentary: Vesuvius & Pompeii 79 AD (14–18 anni)
│   ├── partita-doppia.js             # High-school 3D lesson: Double-Entry Bookkeeping (Economia Aziendale, 14–18 anni)
│   ├── discorso-diretto-indiretto.js # Primary-school 3D lesson: Direct & Indirect Speech (Italiano, 6–10 anni)
│   └── i-nomi.js                     # Primary-school 3D CGI lesson: Nouns & Grammar Analysis (Italiano, 6–10 anni)
├── tools/
│   ├── generate_voiceover.py # Multi-engine voiceover generator (Gemini TTS / Kokoro ONNX / edge-tts + FFmpeg mastering)
│   ├── voice_audition.py     # Side-by-side teacher voice comparison + HTML player
│   ├── sync_timings.py       # Exact ffprobe audio-timeline sync (zero overflow)
│   └── verify_thumbnails.py  # 16:9 PNG lesson poster verifier & generator
└── tests/
    ├── README.md
    ├── validate.mjs
    └── run_all.sh
```

---

## Quick Start

### Local Preview (Zero Build Step)

- **Windows:** double-click or run `start.bat`
- **Linux / macOS:** run `./start.sh`

Both scripts start a local HTTP server at `http://localhost:8765` and prompt whether to open it in your default browser.

### Deploy on GitHub Pages

1. Push the repository to GitHub (branch `main`).
2. Enable **Settings → Pages → Deploy from a branch (`main` / root)**.
3. All asset, manifest, Service Worker, and module paths are relative (`./`), so GitHub Pages subpath hosting works out of the box.

### GitHub Releases Upload Setup

1. Create a GitHub Personal Access Token (PAT) with `repo` (or fine-grained `Contents: Read and write`) permission.
2. Open **Impostazioni** in EduFlix and enter Token, Owner, Repository, and Release Tag (default: `eduflix-videos`).
3. Click **Verifica connessione**, then upload any exported video from **Storico Export**.

---

## Adding New 3D Lessons

Read [`LESSON_SPEC.md`](./LESSON_SPEC.md) for the full contract (`manifest` + `createLesson(ctx)`), deterministic `update(timeSec, dt, state)` rules, available SFX types, and `catalog.json` registration format.

### Expressive Teacher Voiceovers (`tools/generate_voiceover.py`)

`tools/generate_voiceover.py` supports 3 engines with automatic FFmpeg broadcast vocal mastering (`80 Hz` high-pass, warmth/presence EQ, soft compression, `-16 LUFS` normalization):

- **`gemini` (Google AI Studio Gemini TTS API — recommended for teacher tone):** style-directed Italian speech tailored by `ageGroup` (`primaria`, `medie`, `superiori`, `documentario`). Add `GEMINI_API_KEY=...` in `.env.local` or pass `--gemini-key`.
- **`kokoro` (Local CPU Kokoro-82M ONNX, Apache 2.0):** 100% offline, free, runs locally on CPU (`im_nicola`, `if_sara`, `am_michael`).
- **`edge` (`edge-tts` fallback):** existing neural voices with optional FFmpeg mastering.

```bash
# Compare voices side-by-side in an HTML page (tools/audition_output/index.html)
python tools/voice_audition.py --lesson eruzione-pompei --cue 0

# Regenerate a lesson with Gemini TTS (or --engine kokoro / --engine edge)
python tools/generate_voiceover.py --lesson eruzione-pompei --engine gemini --persona documentario --force
python tools/sync_timings.py --lesson eruzione-pompei
```

---

## CLI Tests

```bash
node tests/validate.mjs
# or on bash / Git Bash / Linux / macOS:
bash tests/run_all.sh
```

---

## Licenses

See [`THIRD_PARTY_LICENSES.md`](./THIRD_PARTY_LICENSES.md) for third-party attributions (Three.js, Montserrat, Inter).
