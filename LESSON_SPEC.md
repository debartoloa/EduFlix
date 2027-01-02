# EduFlix — Specifica Standard delle Lezioni 3D (`LESSON_SPEC.md`)

> **REGOLA OBBLIGATORIA (FLUSSO RAPIDO):**
> Per creare una nuova lezione, leggi **SOLO** questo file (`LESSON_SPEC.md`), `PEDAGOGY.md`, `lessons/_template.js` e `catalog.json`.
> **Non esplorare né modificare** `app.js`, `style.css`, `index.html` o le altre lezioni esistenti, a meno che non sia esplicitamente richiesto per risolvere un bug.

Ogni lezione EduFlix è un **modulo ES6 autonomo** salvato in `lessons/<slug>.js` (partendo da `lessons/_template.js`), progettato tramite un piano dedicato `lessons/<slug>_plan.md` e registrato nel catalogo centrale `catalog.json`. Questo documento definisce la pipeline operativa e il contratto tecnico obbligatorio da seguire ogni volta che si aggiunge una nuova lezione 3D.

---

## 0. Pipeline Obbligatoria a 4 Fasi

Per ogni nuova lezione 3D segui rigorosamente queste **4 fasi in sequenza** (senza saltare direttamente al codice):

### Fase 1 — Piano e Storyboard (`lessons/<slug>_plan.md`)
**Non scrivere ancora alcun codice 3D in questa fase.** Leggi `PEDAGOGY.md` e crea il file `lessons/<slug>_plan.md` includendo:
1. **Profilo Pedagogico (`PEDAGOGY.md`):** dichiara esplicitamente in testa al piano il **Profilo di Età** (`6–10`, `11–13` o `14–19`), il **Profilo di Macro-Area** (Scienze, Matematica, Italiano/Lingue o Storia/Geografia/Civica), la durata target e i 1–2 momenti di **Active Recall** (domanda/sfida + pausa di ~3 secondi prima della risposta).
2. **Verifica dei fatti:** fonti, dati numerici, date, terminologia corretta e adattamento alla fascia d'età.
3. **Script completo:** divisione in micro-capitoli con testo esatto per voce narrante (tono conversazionale in seconda persona `"tu"`) e sottotitoli (IT + EN).
4. **Storyboard per ogni inquadratura:**
   - Ambiente, profondità, atmosfera (nebbia, particelle, sfondo/shader) nel rispetto del principio di **Coerenza** (zero elementi distraenti).
   - Soggetti 3D, sezioni e meccanismi chiave (**Dual Coding**: etichette in scena max 1–3 parole).
   - **Signaling sincronizzato:** quale elemento si illumina, pulsa o viene inquadrato nel momento esatto in cui la voce lo nomina.
   - Materiali procedurali, trasparenze e dettagli visivi.
   - Luci cinematografiche (luce chiave, rim light, luci d'accento colorate, ombre morbide).
   - Movimenti di camera (`cameraKeyframes` con inquadrature d'insieme e passaggi ravvicinati).
   - Effetti sonori (`sfxCues`) sincronizzati ai momenti visivi chiave.

### Fase 2 — Auto-revisione editoriale e pedagogica
Rileggi criticamente `lessons/<slug>_plan.md` **prima di passare al codice 3D** e verifica ogni voce della checklist (correggendo subito eventuali punti deboli):

**Checklist Pedagogica (`PEDAGOGY.md` — obbligatoria):**
- [ ] **Regole Universali:** Dual Coding rispettato (voce spiega, 3D mostra, etichette 3D max 1–3 parole); Signaling sincronizzato alla voce; Coerenza senza distrazioni; micro-capitoli entro la durata target (max 6 min); tono conversazionale in seconda persona (`"tu"`).
- [ ] **Active Recall:** presenti almeno 1–2 domande/sfide con **pausa di ~3 secondi** (e attesa visiva nel 3D) prima della risposta.
- [ ] **Profilo di Età rispettato:** durata, ritmo e strategia corrispondono esattamente alla fascia scelta (`6–10`, `11–13` o `14–19` in `PEDAGOGY.md`).
- [ ] **Profilo di Macro-Area rispettato:** la messa in scena applica il metodo della materia (Scienze: macro→micro/sezioni/causa-effetto; Matematica: Concreto→Visivo→Simbolico color-coded; Italiano/Lingue: metafore meccaniche + contrasto regola vs eccezione; Storia/Geografia/Civica: mappe 3D/strati/causa→conseguenza, mai liste nude di date).

**Checklist Editoriale e di Regia:**
- [ ] **Correttezza didattica:** chiarezza espositiva, progressione logica, assenza di semplificazioni fuorvianti o errori fattuali.
- [ ] **Ritmo:** durata equilibrata delle battute vocali e pause naturali tra concetti e capitoli.
- [ ] **Varietà visiva delle inquadrature:** evita campi fissi o ripetitivi; alterna totali, movimenti laterali, dettagli ravvicinati e transizioni fluide.

Registra brevemente la spunta della checklist e le eventuali correzioni apportate in fondo a `lessons/<slug>_plan.md` (sezione *Esito auto-revisione*). **Non passare alla Fase 3 finché la checklist non è interamente soddisfatta.**

### Fase 3 — Costruzione 3D (solo dopo il piano approvato/revisionato)
1. Realizza `lessons/<slug>.js` rispettando fedelmente il piano e curando:
   - Atmosfera viva e contestualizzata (profondità, particelle fluttuanti, nebbia leggera o bagliore di sfondo).
   - Shader e materiali procedurali (`CanvasTexture`, trasparenze, riflessi metallici/vetrosi o superfici organiche credibili).
   - Illuminazione cinematografica a più punti (chiave, rim light, luci d'accento colorate) con ombre morbide.
   - Micro-animazioni continue ed elementi secondari per tenere viva la scena.
   - **Divieto di modellazione umana complessa in codice:** *non tentare di modellare personaggi umani complessi tramite primitive JS*; concentrati su meccanismi, ambienti, sezioni, architetture e concetti 3D dove il codice eccelle (eventuali figure secondarie devono restare assenti o puramente schematiche/iconiche se indispensabili).
2. Genera le voci (`python tools/generate_voiceover.py --lesson <slug>`) e sincronizza le tempistiche (`python tools/sync_timings.py --lesson <slug>`).
3. Registra la lezione in `catalog.json` (`updatedAt` / `contentVersion`, **senza** toccare `APP_VERSION` né `sw.js`).

### Fase 4 — Polish mirato
Quando l'utente segnala un difetto visivo, tecnico o di regia:
- Intervieni **esclusivamente su quell'aspetto** (singolo shader, luce, camera keyframe, materiale, ritmo o cue).
- **Lascia intatto tutto il resto** della scena, dello script e del catalogo per evitare regressioni.

---

## 1. Struttura & Naming

- Percorso file: `lessons/<slug>.js` (lowercase, trattini, senza spazi — es. `lessons/sistema-solare.js`).
- Nessuna dipendenza di build (solo JavaScript ES6+ nativo eseguito dal browser).
- Usa l'istanza `THREE` passata nel contesto `createLesson(ctx)` (evita import diretti duplicati dal CDN).
- Tutti gli asset e le texture dovrebbero preferibilmente essere procedurali (`CanvasTexture`, geometrie Three.js) per garantire caricamento istantaneo, compatibilità GitHub Pages e supporto offline.

---

## 2. Registrazione in `catalog.json`

Aggiungi una nuova voce all'array `lessons` di `catalog.json`:

```json
{
  "id": "slug-univoco",
  "title": "Titolo in Italiano",
  "titleEn": "English Title",
  "subject": "fisica-chimica",
  "subjectLabel": "Fisica e Chimica",
  "ageGroup": "11-13",
  "ageLabel": "11–13 anni",
  "durationSec": 60,
  "durationLabel": "1:00",
  "featured": false,
  "level": "Base",
  "previewTheme": "atom",
  "accentColor": "#E50914",
  "module": "./lessons/slug-univoco.js",
  "shortDescription": "Breve descrizione (max ~140 caratteri) mostrata nella card.",
  "shortDescriptionEn": "Short description shown on the card.",
  "description": "Descrizione completa mostrata nel Hero e nella Scheda Lezione.",
  "descriptionEn": "Full lesson description.",
  "tags": ["tag1", "tag2"],
  "chapterCount": 5
}
```

---

## 3. Contratto del Modulo ES6 (`lessons/<slug>.js`)

Ogni file deve esportare esattamente due membri nominali:

1. `export const manifest` — metadati temporali sincronizzati (capitoli, sottotitoli, effetti sonori, regia camera).
2. `export function createLesson(ctx)` — factory che restituisce `{ init, update, dispose }`.

### 3.1 `manifest`

```js
export const manifest = {
  id: 'slug-univoco',
  title: 'Titolo Lezione',
  titleEn: 'Lesson Title',
  durationSec: 60,
  chapters: [
    { id: 'intro', startSec: 0, title: 'Introduzione', titleEn: 'Introduction' },
    // ...
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 6.0,
      it: 'Testo narrato e mostrato nei sottotitoli in italiano.',
      en: 'Narrated and displayed English subtitle text.',
    },
  ],
  sfxCues: [
    { atSec: 0.2, type: 'chime', gain: 0.45 },
    { atSec: 12.0, type: 'transition', gain: 0.5 },
  ],
  cameraKeyframes: [
    { atSec: 0, position: [0, 5, 16], target: [0, 0, 0] },
    { atSec: 12, position: [6, 3, 10], target: [0, 0, 0] },
  ],
  audioTracks: [
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (IT • Neural)',
      files: ['./lessons/audio/slug-univoco/it/isabella/cue-00.mp3'],
    },
  ],
};
```

> **Voci neurali & sincronizzazione definitiva:** dopo aver scritto `manifest.subtitles`, esegui in sequenza:
> 1. `python tools/generate_voiceover.py --lesson <slug> --engine kokoro --voices isabella` (di default genera **solo la voce Sara (Kokoro IT • Maestra)** per velocizzare il flusso; opzionalmente aggiungi `william` per Nicola o `andrew` per Michael EN se richiesto esplicitamente).
> 2. `python tools/sync_timings.py --lesson <slug>` (misura la durata reale di ogni MP3 con `ffprobe` e genera `lessons/audio/<slug>/timing.json` con `timeAnchors`, capitoli, sottotitoli, SFX e camera sincronizzati al millisecondo).
> Il player carica automaticamente `timing.json`, garantendo che **nessuna scena o sottotitolo cambi prima che la voce abbia finito di leggere**.

#### Effetti sonori Web Audio (`sfxCues[].type`) supportati di serie
| `type` | Carattere sonoro | Uso consigliato |
| --- | --- | --- |
| `chime` | Accordo armonico pulito | Apertura / chiusura lezione |
| `transition` | Whoosh filtrato + nota morbida | Cambio capitolo |
| `whoosh` | Passaggio d'aria band-pass | Zoom o movimento rapido |
| `pulse` | Impulso sinusoidale ascendente | Assorbimento energia / attivazione |
| `nuclear_lock` | Colpo basso triangolare + armonica | Aggancio / zoom su dettagli chiave |
| `orbit_hum` | Pad morbido bitonale | Presentazione orbite / flussi continui |
| `photon_emit` | Sweep brillante acuto | Emissione luce / particelle / scoperte |

### 3.2 `createLesson({ THREE, scene, camera, controls, renderer, manifest, playSfx })`

- **`init()`**: crea luci, geometrie, materiali, gruppi, etichette sprite e li aggiunge a `scene`.
- **`update(timeSec, dt, state)`**: **deve essere deterministica in funzione di `timeSec`!**
  - Non accumulare rotazioni con `mesh.rotation.y += dt` per elementi che devono sincronizzarsi con i capitoli.
  - Calcola sempre posizioni, opacità e fasi direttamente da `timeSec` (es. `mesh.rotation.y = timeSec * 0.24`), così **scrubber**, **salto capitolo**, **Restart** ed **Export Video** funzionano con precisione assoluta.
  - `state` contiene `{ lang, chapterIndex, isPlaying }`.
- **`dispose()`**: rimuove il gruppo radice da `scene` e chiama `.dispose()` su **tutte** le geometrie, i materiali e le texture create dalla lezione (prevenzione memory leak GPU).

---

## 4. Checklist Pre-Consegna di una Nuova Lezione

1. `lessons/<slug>_plan.md` è completo (verifica fatti, script, storyboard inquadrature) e contiene la sezione *Esito auto-revisione* (Fasi 1 e 2 completate prima del codice).
2. `node --check lessons/<slug>.js` passa senza errori (**verifica rapida:** quando crei una nuova lezione, salta la suite di validazione completa e controlla solo sintassi del modulo JS e validità JSON di `catalog.json` e `timing.json`).
3. La scena rispetta la qualità CGI (atmosfera, materiali/shader procedurali, luci a più punti con ombre morbide, micro-animazioni) senza personaggi umani complessi modellati in codice.
4. Tutte le geometrie, materiali e `CanvasTexture` sono tracciati e liberati in `dispose()`.
5. `cameraKeyframes` coprono da `0` a `durationSec` senza tagli bruschi e con buona varietà di inquadrature.
6. `subtitles` sono presenti in italiano (e idealmente inglese) senza sovrapposizioni temporali.
7. `sfxCues` sono allineati ai momenti visivi chiave della lezione.
8. La voce corrispondente è registrata in `catalog.json` con `durationSec`, `chapterCount` e `updatedAt` (e opzionalmente `contentVersion` quando aggiorni una lezione esistente).
9. **NON incrementare `APP_VERSION` e NON modificare `sw.js`** quando aggiungi o aggiorni solo una lezione: EduFlix rileva automaticamente le modifiche in `catalog.json` e scarica i nuovi contenuti nella cache dedicata `eduflix-content-v1`.
