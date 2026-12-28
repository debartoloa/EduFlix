# PROJECT_HANDOFF.md — EduFlix 3D

## 1. Stato attuale & Versione
- **Versione App:** `v0.8.1` (pre-release, non promossa a `v1.0.0`).
- **Branch / Remote:** `main` → `origin` (`https://debartoloa.github.io/EduFlix/`).
- **Architettura:** Zero-Build-Step PWA in Vanilla HTML/CSS/ES6+ JS e Three.js (`r170`), Service Worker con cache separata App/Contenuti (`eduflix-content-v1`), sincronizzazione automatica lezioni via `catalog.json` (`contentVersion` / `updatedAt`).
- **Catalogo attivo (5 lezioni 3D):**
  1. `i-nomi` — *I Nomi: Comuni, Propri e Analisi Grammaticale* (`Italiano`, `6–10 anni`, `2:19`, featured, `contentVersion: "2"`)
  2. `discorso-diretto-indiretto` — *Discorso Diretto e Discorso Indiretto* (`Italiano`, `6–10 anni`, `1:58`, `contentVersion: "2"`)
  3. `partita-doppia` — *La Partita Doppia in Economia Aziendale* (`Economia Aziendale`, `14–18 anni`, `2:44`)
  4. `eruzione-pompei` — *L'Eruzione del Vesuvio (Pompei, 79 d.C.)* (`Storia e Geologia`, `14–18 anni`, `1:42`)
  5. `struttura-atomo` — *La Struttura dell'Atomo* (`Fisica e Chimica`, `11–13 anni`, `1:19`)

## 2. Completato nell'ultima sessione
- **Nuova lezione 3D `lessons/i-nomi.js` (Scuola Primaria, Nuove Indicazioni Nazionali):**
  - Ambientazione CGI **Grande Atelier delle Parole** al tramonto dorato (cielo GLSL, lanterne in ottone, pavimento intarsiato PBR, rim light, lucciole dorate).
  - 6 capitoli completi: *Cos'è il Nome*, *Comuni e Propri* (regola della Maiuscola + Corona Dorata su Milo + mini-Colosseo di Roma), *Genere e Numero* (concordanza articolo-nome, gatto/gatta, 1 vs 3 libri), *Concreti e Astratti* (+ nomi collettivi con stormo di 7 uccellini in volo), *Forma dei Nomi* (primitivi, alterati *casetta/casona*, derivati, composti *PORTA+PENNE*), *Analisi e Sfida!* (analisi grammaticale guidata su *Milo* + esempio bonus *i libri* + coriandoli).
  - 12 sottotitoli bilingui IT/EN con aggiornamento istantaneo di lavagne e targhette 3D anche in pausa, 16 cue SFX Web Audio e 14 keyframe camera.
- **Audio neurale locale Kokoro + sync esatto:**
  - Generati 36 clip MP3 masterizzati (`-16 LUFS`) per `Sara (Kokoro IT • Maestra)`, `Nicola (Kokoro IT • Maestro)` e `Michael (Kokoro EN)`.
  - Generato `lessons/audio/i-nomi/timing.json` (`138.8s`, `0` overflow audio, `0` sovrapposizioni capitolo/voce).
- **Catalogo, preview & poster:**
  - Aggiornati `catalog.json`, `js/catalog.js` (animazione `nouns` nell'Hero e nelle card), `tools/verify_thumbnails.py` (poster supersampled `assets/thumbnails/i-nomi.png` 640×360) e `README.md`.
- **Nessuna modifica a `APP_VERSION`, `sw.js`, `index.html`, `js/app.js` o `css/style.css`** (nel rispetto di `AGENTS.md`).
- **Verifiche superate:**
  - `node tests/validate.mjs`: **102 passed, 0 failed**.
  - Verifica visiva browser `1280×800`: Hero Banner, card poster, tutti i 6 capitoli 3D, cambio lingua IT/EN in pausa e banner automatico *"Nuove lezioni disponibili!"* — **0 errori console, 0 richieste HTTP fallite**.

## 3. Problemi noti / Attenzioni operative
- Nel player a risoluzione `1280×800` la parte destra della riga 1 (`Esporta Video`) e della 6ª pill capitolo nello Studio HUD risultano leggermente tagliate per larghezza viewport (comportamento preesistente dello Studio HUD, non toccato per rispettare il vincolo `AGENTS.md`).
- Le voci locali Kokoro in `generate_voiceover.py` girano su CPU in modo offline (~5 min per 3 voci × 12 cue); per voci Gemini TTS è necessaria `GEMINI_API_KEY` in `.env.local`.

## 4. Prossimi passi prioritari
1. Proseguire il percorso di grammatica per la scuola primaria (`6–10 anni`) con nuove lezioni 3D (es. **Gli Articoli** oppure **Gli Aggettivi**).
2. Opzionale: ottimizzare la compattezza/scroll orizzontale dello Studio HUD a `1280px` affinché il pulsante `Esporta Video` e l'ultima pill capitolo siano sempre completamente visibili.
3. Solo su conferma esplicita dopo test completi su dispositivi mobili/desktop, valutare il passaggio da `v0.x.x` a `v1.0.0`.
