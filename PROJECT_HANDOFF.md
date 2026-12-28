# PROJECT_HANDOFF.md — EduFlix

## Stato attuale & Versione
- **Versione pubblicata:** `v0.6.0` (tag `v0.6.0`, commit `9826b0a` su branch `main`)
- **Repository:** https://github.com/debartoloa/EduFlix (`PUBLIC`)
- **Deploy GitHub Pages:** https://debartoloa.github.io/EduFlix/ (impostato in `homepage` About, branch `main` / `/`, HTTPS attivo)
- **Architettura:** PWA zero-build-step (Vanilla HTML5, CSS3, ES6+ Modules, Three.js via importmap CDN, Service Worker Network-First con cache-busting `?v=0.6.0`, IndexedDB per storico export `.webm`, upload diretto GitHub Releases con PAT locale).
- **Lezioni in catalogo (`catalog.json`):**
  1. `eruzione-pompei` — *L'Eruzione del Vesuvio (Pompei, 79 d.C.)* (`101.2s`, 6 capitoli, `14–18 anni`)
  2. `struttura-atomo` — *La Struttura dell'Atomo* (`78.1s`, 5 capitoli, `11–13 anni`)
  3. `partita-doppia` — *La Partita Doppia in Economia Aziendale* (`163.1s`, 6 capitoli, `14–18 anni`)

## Completato nell'ultima sessione
- Creata da zero la PWA **EduFlix** (`v0.1.0` → `v0.6.0`): catalogo stile Netflix (header fisso, Hero animato, ricerca, filtri Materia/Età, caroselli e hover card), Player 3D a tutto schermo con **Studio HUD a 3 righe**, **Screen Wake Lock**, **Installa App**, export `.webm` in IndexedDB e upload su GitHub Releases.
- Aggiunto **auto-hide fluido della barra Studio HUD** (`2.5s` di inattività, ricomparsa al movimento mouse/touch nel canvas) e discesa cinematografica dei sottotitoli.
- Creata e **ricostruita graficamente in alta qualità** la lezione 3D **`lessons/eruzione-pompei.js`**: ombre `PCFSoftShadowMap`, cielo GLSL, Golfo di Napoli, Vesuvio + Monte Somma `128×110` con cratere lavico GLSL, Foro di Pompei (Tempio di Giove, Arco di Trionfo, portico est, *Thermopolium*, fontana, acquedotto), **26 cittadini romani multi-articolati**, 266 nuvole volumetriche, fulmini ramificati e flusso piroclastico (verificata in browser con 0 errori console e 0 warning WebGL).
- Risolte definitivamente le **tempistiche audio** con `tools/sync_timings.py` (`ffprobe` → `timing.json` con `timeAnchors`, 0 overflow audio verificati in `tests/validate.mjs`).
- Integrate **4 voci neurali italiane selezionabili** (`Giuseppe (Calda IT)`, `Isabella (Donna IT)`, `William (Baritono Multi)`, `Brian (Spot Multi)`) + `Andrew (EN • Neural)` per `struttura-atomo` e `eruzione-pompei`, e aggiornati `tools/generate_voiceover.py` e `lessons/_template.js`.
- Risolte definitivamente le **anteprime card** con poster PNG 16:9 (`640×360`), script `tools/verify_thumbnails.py` e cache-busting `?v=` sugli ES module import.
- Creato il **flusso rapido per nuove lezioni**: `AGENTS.md`, `lessons/_template.js` e regola rapida in cima a `LESSON_SPEC.md`.
- Aggiornata anche la skill globale `pwa/SKILL.md` con la regola di chiedere sempre l'abilitazione di GitHub Pages e compilare `--homepage` nell'About.
- Test CLI: `node tests/validate.mjs` **78/78 passed** (ultima release pushata `v0.6.0`).

## Problemi noti / Attenzioni operative
- Nel working tree risultano **3 file modificati non committati** (da lavorazione parallela su `partita-doppia`):
  - `js/player.js`
  - `lessons/partita-doppia.js`
  - `lessons/audio/partita-doppia/timing.json`
- Per `partita-doppia`, generare/completare le tracce audio `brian` e `william` (se ancora mancanti) e poi eseguire `python tools/sync_timings.py --lesson partita-doppia`.

## Prossimi passi prioritari
1. Verificare, validare (`node tests/validate.mjs`) e committare le modifiche pendenti in `js/player.js`, `lessons/partita-doppia.js` e `lessons/audio/partita-doppia/timing.json`.
2. Completare le 4 voci neurali italiane (`Giuseppe`, `Isabella`, `William`, `Brian`) su `partita-doppia` lanciando `python tools/generate_voiceover.py --lesson partita-doppia` e `python tools/sync_timings.py --lesson partita-doppia`.
3. Per ogni nuova lezione 3D, aprire una chat dedicata e leggere **solo** `LESSON_SPEC.md`, `lessons/_template.js` e `catalog.json` (come indicato in `AGENTS.md`).
