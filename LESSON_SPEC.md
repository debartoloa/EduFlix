# EduFlix — Specifica Standard delle Lezioni 3D (`LESSON_SPEC.md`)

> **REGOLA OBBLIGATORIA (FLUSSO RAPIDO):**
> Per creare una nuova lezione, leggi **SOLO** questo file (`LESSON_SPEC.md`), `lessons/_template.js` e `catalog.json`.
> **Non esplorare né modificare** `app.js`, `style.css`, `index.html` o le altre lezioni esistenti, a meno che non sia esplicitamente richiesto per risolvere un bug.

Ogni lezione EduFlix è un **modulo ES6 autonomo** salvato in `lessons/<slug>.js` (partendo da `lessons/_template.js`) e registrato nel catalogo centrale `catalog.json`. Questo documento definisce il contratto tecnico obbligatorio da seguire ogni volta che si aggiunge una nuova lezione 3D.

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
> 1. `python tools/generate_voiceover.py --lesson <slug>` (genera le 4 voci neurali italiane — default **William (Baritono Multi)**, più Giuseppe, Isabella, Brian — e **Andrew** EN).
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

1. `node --check lessons/<slug>.js` passa senza errori.
2. Tutte le geometrie, materiali e `CanvasTexture` sono tracciati e liberati in `dispose()`.
3. `cameraKeyframes` coprono da `0` a `durationSec` senza tagli bruschi.
4. `subtitles` sono presenti in italiano (e idealmente inglese) senza sovrapposizioni temporali.
5. `sfxCues` sono allineati ai momenti visivi chiave della lezione.
6. La voce corrispondente è registrata in `catalog.json` con `durationSec`, `chapterCount` e `updatedAt` (e opzionalmente `contentVersion` quando aggiorni una lezione esistente).
7. **NON incrementare `APP_VERSION` e NON modificare `sw.js`** quando aggiungi o aggiorni solo una lezione: EduFlix rileva automaticamente le modifiche in `catalog.json` e scarica i nuovi contenuti nella cache dedicata `eduflix-content-v1`.
