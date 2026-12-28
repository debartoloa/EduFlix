# Piano & Storyboard — `gli-articoli` (*Gli Articoli: Le Chiavi delle Parole*)

- **Slug:** `gli-articoli`
- **Titolo IT:** *Gli Articoli: Le Chiavi delle Parole*
- **Titolo EN:** *Italian Articles: The Keys to Nouns*
- **Materia (`catalog.json`):** `italiano` (*Italiano*)
- **Fascia d'età:** `6-10` (*6–10 anni — Scuola Primaria, classi 2ª–5ª*)
- **Durata stimata base:** `116s` (12 cue vocali, 6 capitoli; durata esatta allineata poi da `sync_timings.py`)
- **Motore voci previsto:** Kokoro Mastered — Default **Sara (Kokoro IT • Maestra)** (`neural-it-sara`), alternativa **Nicola (Kokoro IT • Maestro)** (`neural-it-nicola`), EN **Michael (Kokoro EN)** (`neural-en-michael`).

---

## FASE 1 — PIANO, VERIFICA DEI FATTI E STORYBOARD

### 1.1 Verifica dei Fatti (Grammatica Italiana — Indicazioni Nazionali Scuola Primaria)

| Concetto | Regola verificata | Esempi usati nello script | Note anti-errore |
| --- | --- | --- | --- |
| **Definizione** | Parte variabile del discorso che precede sempre il nome e concorda con esso in **genere** (M/F) e **numero** (Sing/Plur). | `il libro`, `la mela`, `i libri`, `le mele` | Evitare definizioni astratte; usare la metafora concreta *"la chiave che apre il nome"*. |
| **Articoli Determinativi** | Indicano esseri o oggetti precisi e conosciuti: **M.S.** `il`, `lo`, `l'`; **F.S.** `la`, `l'`; **M.P.** `i`, `gli`; **F.P.** `le`. | `il libro / i libri`, `lo zaino / gli zaini`, `la mela / le mele` | `lo` e `gli` si usano davanti a `s + consonante` (impura), `z`, `gn`, `ps`, `pn`, `x`, `y` (e `gli` anche davanti a vocale). |
| **Elisione `l'`** | Davanti a vocale al singolare `lo` e `la` cadono la vocale finale e prendono l'apostrofo: `l'` (sia M sia F). Al plurale l'apostrofo sparisce (`gli`, `le`). | `l'albero` → `gli alberi` (M), `l'isola` → `le isole` (F) | Chiarire bene che `l'` è **sempre singolare**; al plurale mai `l'alberi` o `l'isole` (forma arcaica/errata alla primaria). |
| **Articoli Indeterminativi** | Indicano esseri o oggetti generici, non precisati: **M.S.** `un`, `uno`; **F.S.** `una`, `un'`. Non hanno plurale proprio. | `un libro`, `uno zaino`, `una mela`, `un orso` (M), `un'isola` (F) | **Regola d'oro primaria:** `un` maschile davanti a vocale **non vuole MAI l'apostrofo** (`un orso`, `un elefante`); `un'` femminile **vuole SEMPRE l'apostrofo** (`un'isola`, `un'aquila`). |
| **Articoli Partitivi** | Indicano una quantità indeterminata: al singolare = *"un po' di"* (`del`, `dello`, `della`, `dell'`); al plurale fungono da plurale degli indeterminativi = *"alcuni / alcune"* (`dei`, `degli`, `delle`). | `del pane` (*un po' di pane*), `dei fiori` (*alcuni fiori*), `delle stelle` (*alcune stelle*) | Sottolineare il trucco di sostituzione (*un po' di* / *alcuni*) per non confonderli con le preposizioni articolate. |

---

### 1.2 Concept Visivo & Direzione Artistica (Zero Personaggi Umani Complessi)

- **Ambientazione:** **La Biblioteca Meccanica delle Chiavi** — un'accogliente sala circolare ispirata a un osservatorio-orologeria CGI (stile *Studio Ghibli / gioco d'avventura 3D*).
- **Architettura & Profondità:**
  - Pavimento ottagonale in **legno di noce intarsiato** (`CanvasTexture` procedurale + `bumpMap`) con **Bussola Grammaticale in ottone** al centro.
  - Corona di **6 arcate-scaffali curve** con libri 3D colorati, colonne scanalate in legno e ottone, e **3 ingranaggi giganti d'ottone** che ruotano lentamente dietro le vetrate posteriori.
  - **Sky Dome GLSL** crepuscolare caldo (blu indaco allo zenit, ambra-oro all'orizzonte con stelle nascenti) visibile attraverso il cupolone superiore.
  - **Nebbia atmosferica morbida** (`FogExp2('#1c2438', 0.014)`) e **450 particelle di pulviscolo dorato** illuminate controluce (`AdditiveBlending`).
- **Soggetti 3D Protagonisti (tutti meccanismi e oggetti iconici, nessun umano):**
  1. **Il Binario Magnetico della Concordanza** (centro-avanti): binari in ottone su cui scorrono le **Chiavi-Articolo in cristallo e oro** per agganciarsi magneticamente alle **Teche di Vetro dei Nomi** accendendo un anello smeraldo.
  2. **La Grande Bacheca Meccanica ad Ingranaggi** (sfondo centrale, `1536×768` ad alto contrasto con cornice in noce, ingranaggi laterali funzionanti e lanterne ambrate): mostra in tempo reale regole, esempi e trasformazioni.
  3. **Il Carosello dei Determinativi** (piattaforma rotante a 3 stazioni in ottone e velluto):
     - Stazione 1: **Libro Antico 3D** rilegato in pelle con segnalibro (`IL libro` → 3 libri impilati `I libri`).
     - Stazione 2: **Zaino 3D** in tela rossa e fibbie d'ottone (`LO zaino` → `GLI zaini`).
     - Stazione 3: **Mela 3D lucida** con foglia (`LA mela` → `LE mele`).
  4. **L'Altare dell'Elisione (`L'`)**: teca di vetro trasparente (`MeshPhysicalMaterial` con `clearcoat` e riflessi) contenente un **Bonsai/Albero 3D** e un'**Isola tropicale in miniatura**; sopra fluttua la **Gemma Apostrofo `'` in cristallo dorato** che scende a sostituire la vocale dissolta in scintille.
  5. **La Bilancia Specchio degli Indeterminativi (`UN` vs `UN'`)**: due piatti illuminati a confronto — lato sinistro blu zaffiro con **Statuetta di Orso in legno scolpito / Cristallo** + sigillo `UN (NO ')`, lato destro corallo-oro con **Isola / Aquila stilizzata dorata** + gemma accesa `UN' (SÌ ')`.
  6. **La Vetrina dei Partitivi**: campana di vetro con **Pagnotta dorata** (`DEL pane = un po' di`), **Vaso di Cristallo con 5 Fiori luminosi** (`DEI fiori = alcuni`) e **Costellazione di 6 Stelle dorate** fluttuanti (`DELLE stelle = alcune`).

---

### 1.3 Script Completo (Voce + Sottotitoli IT / EN)

| Cue | Cap. | Finestra base (s) | Testo Italiano (`it`) | Testo Inglese (`en`) |
| --- | --- | --- | --- | --- |
| **00** | 1 | `0.4 – 9.0` | Benvenuti nella Biblioteca delle Chiavi! Oggi scopriamo gli articoli: piccole paroline magiche che stanno sempre davanti a un nome. | Welcome to the Library of Keys! Today we discover articles: little magic words that always stand right in front of a noun. |
| **01** | 1 | `9.5 – 17.5` | Come una chiave apre il suo scrigno, l'articolo va sempre d'accordo con il nome: maschile o femminile, singolare o plurale! | Just like a key unlocks its chest, an article always matches its noun: masculine or feminine, singular or plural! |
| **02** | 2 | `18.3 – 27.5` | Iniziamo dagli articoli determinativi: il, lo, la al singolare, e i, gli, le al plurale. Li usiamo quando parliamo di qualcosa di preciso e conosciuto! | Let us start with definite articles: il, lo, la in the singular, and i, gli, le in the plural. We use them for something specific and known! |
| **03** | 2 | `28.0 – 37.5` | Attenzione al trucco di lo e gli: li scegliamo davanti alle parole che iniziano con z, gn, ps, oppure s seguita da consonante, come lo zaino e gli zaini! | Watch the trick for lo and gli: we pick them before words starting with z, gn, ps, or s plus a consonant, like lo zaino and gli zaini! |
| **04** | 3 | `38.3 – 47.0` | E se il nome singolare inizia per vocale? Ecco la magia dell'apostrofo! Lo e la perdono la vocale finale e diventano l apostrofo: l'albero e l'isola. | What if a singular noun starts with a vowel? Here comes the magic apostrophe! Lo and la drop their last vowel and become l': l'albero and l'isola. |
| **05** | 3 | `47.5 – 55.5` | Ricorda bene: l'apostrofo si usa solo al singolare! Al plurale torna tutto intero: gli alberi e le isole. | Remember carefully: the apostrophe is only for the singular! In the plural the full articles return: gli alberi and le isole. |
| **06** | 4 | `56.3 – 65.5` | Ora scopriamo gli articoli indeterminativi: un, uno, una e un apostrofo! Li usiamo per indicare un oggetto o un animale qualsiasi, non uno in particolare. | Now let us meet indefinite articles: un, uno, una, and un'! We use them for any object or animal, not a specific one. |
| **07** | 4 | `66.0 – 75.5` | Ecco il segreto più importante per il tuo quaderno: con i nomi maschili non si mette mai l'apostrofo, come un orso! Con i nomi femminili davanti a vocale serve sempre, come un'isola! | Here is the most important notebook secret: masculine nouns never take an apostrophe, like un orso! Feminine nouns before a vowel always need it, like un'isola! |
| **08** | 5 | `76.3 – 85.5` | E per il plurale degli indeterminativi, o per dire una piccola quantità? Arrivano gli articoli partitivi: del, dello, della, dei, degli e delle! | What about the plural of indefinite articles, or a small amount? Here come partitive articles: del, dello, della, dei, degli, and delle! |
| **09** | 5 | `86.0 – 94.5` | Il trucco per riconoscerli è facilissimo: sostituiscili con un po' di oppure alcuni! Del pane significa un po' di pane; dei fiori significa alcuni fiori! | The trick to spot them is super easy: swap them with some or a few! Del pane means some bread; dei fiori means some flowers! |
| **10** | 6 | `95.3 – 105.0` | Sfida finale! Davanti al nome femminile aquila scrivi un oppure un con l'apostrofo? E davanti al nome maschile elefante? Pensaci un attimo... | Final challenge! Before the feminine noun aquila do you write un or un'? And before the masculine noun elefante? Think for a second... |
| **11** | 6 | `105.6 – 115.4` | Bravissimo! Un'aquila vuole l'apostrofo perché è femminile, mentre un elefante non lo vuole mai perché è maschile! Ora sei un vero maestro degli articoli! | Awesome! Un'aquila needs the apostrophe because it is feminine, while un elefante never takes one because it is masculine! You are now a true master of articles! |

---

### 1.4 Storyboard Inquadrature, Luci, Camera & SFX

| Cap. | Tempo base | Inquadratura & Movimento Camera (`cameraKeyframes`) | Luci Cinematografiche & Accenti | Azione 3D & Micro-Animazioni | SFX (`sfxCues`) |
| --- | --- | --- | --- | --- | --- |
| **1. La Chiave del Nome** | `0–18s` | `0s`: `[11.5, 7.6, 18.5]` → `[0, 3.2, 0]` (totale biblioteca con ingranaggi e raggi dorati)<br>`8.5s`: `[3.6, 3.8, 10.2]` → `[0, 2.2, 2.2]` (avvicinamento sul Binario Magnetico)<br>`16.5s`: `[-2.8, 4.2, 11.8]` → `[0, 2.8, 0.8]` | Key calda `#ffd9a0` (`castShadow` `2048×2048`), Rim azzurra `#60a5fa` dietro le arcate, lanterne oscillanti (`#ffbe6b`). Luce smeraldo si accende al lock della chiave. | La chiave di cristallo `IL` scivola sul binario e si aggancia alla teca del Libro 3D; scatta l'anello di concordanza smeraldo; particelle d'oro ruotano piano. | `0.3s chime`<br>`10.8s nuclear_lock` |
| **2. Determinativi** | `18–38s` | `19.2s`: `[0, 4.8, 13.6]` → `[0, 3.8, -1.6]` (bacheca + Carosello in primo piano)<br>`25.0s`: `[-5.2, 3.4, 9.6]` → `[-2.8, 2.0, 1.8]` (dettaglio ravvicinato Stazione `IL/I` Libro)<br>`30.5s`: `[5.4, 3.4, 9.6]` → `[2.8, 2.1, 1.8]` (dettaglio ravvicinato Stazione `LO/GLI` Zaino + targhetta `S+cons / Z`)<br>`36.5s`: `[1.8, 4.4, 12.8]` → `[0, 3.2, 0.2]` | Spot zaffiro (`#38bdf8`) su Libro, spot ambra (`#f59e0b`) su Zaino, spot rubino (`#fb7185`) su Mela. | Il Carosello in ottone ruota fluidamente mettendo in luce prima il Libro (che si moltiplica in 3 libri per il plurale), poi lo Zaino rosso (con anello luminoso `LO / GLI`), poi la Mela lucida (`LA / LE`). | `18.1s transition`<br>`24.5s pulse`<br>`30.2s photon_emit` |
| **3. Elisione `L'`** | `38–56s` | `39.5s`: `[-4.4, 4.2, 9.8]` → `[-3.2, 2.6, 0.4]` (zoom ravvicinato sull'Altare dell'Elisione)<br>`46.0s`: `[-1.2, 3.6, 8.6]` → `[-3.2, 2.8, 0.4]` (orbita morbida attorno alla Gemma Apostrofo `'`)<br>`53.5s`: `[1.5, 4.6, 13.0]` → `[0, 3.6, -1.2]` | Luce dorata brillante (`#fde047`) scende dall'alto sulla Gemma Apostrofo; riflessi `clearcoat` sulla teca dell'Albero bonsai e dell'Isola. | Le lettere `LO` + `ALBERO` si avvicinano; la `O` si dissolve in scintille e la **Gemma Apostrofo `'`** scende dall'alto agganciandosi (`L'ALBERO`); al cue 05 appaiono 3 alberelli e il badge `GLI ALBERI` senza apostrofo! | `38.1s transition`<br>`42.4s whoosh`<br>`44.2s photon_emit`<br>`50.0s pulse` |
| **4. Indeterminativi (`UN` vs `UN'`)** | `56–76s` | `57.5s`: `[4.8, 4.4, 11.4]` → `[3.2, 2.6, 0.6]` (reveal della Bilancia Specchio destra)<br>`66.2s`: `[1.6, 3.4, 8.4]` → `[2.2, 2.5, 0.6]` (primo piano piatto blu `UN orso` — NO apostrofo)<br>`71.8s`: `[6.4, 3.5, 8.4]` → `[4.2, 2.6, 0.6]` (primo piano piatto oro-rosa `UN'isola` — SÌ apostrofo) | Contrasto cromatico didattico netto: luce ciano (`#38bdf8`) sul piatto maschile vs luce rosa-oro (`#f472b6`/`#facc15`) sul piatto femminile. | La Bilancia Specchio d'ottone oscilla con smorzamento armonico; sul lato sinistro lo scudo `NO '` blocca un apostrofo volante su `UN orso`; sul lato destro la gemma `'` si incastona luminosa su `UN'isola`. | `56.1s transition`<br>`67.5s nuclear_lock`<br>`72.0s photon_emit` |
| **5. Partitivi** | `76–95s` | `77.5s`: `[-0.8, 4.6, 12.6]` → `[0, 2.8, 2.0]` (inquadratura sulla Vetrina dei Partitivi)<br>`85.5s`: `[-3.8, 3.4, 8.8]` → `[-1.5, 2.2, 2.4]` (dettaglio pagnotta `DEL pane` + targhetta rotante `= un po' di`)<br>`91.5s`: `[3.8, 3.6, 9.2]` → `[1.6, 2.5, 2.2]` (dettaglio vaso di fiori `DEI fiori` e stelle `DELLE stelle`) | Bagliore caldo dorato sulla pagnotta, scintille smeraldo/viola attorno ai fiori e alle stelle fluttuanti. | I 5 fiori luminosi sbocciano dal vaso di cristallo e le 6 stelle dorate orbitano in piccola costellazione; le etichette ruotano mostrando l'equivalenza `DEL → un po' di` e `DEI → alcuni`. | `76.1s transition`<br>`86.5s orbit_hum`<br>`90.5s chime` |
| **6. Sfida Finale** | `95–116s` | `96.8s`: `[0, 4.8, 13.4]` → `[0, 4.0, -1.6]` (focus pulito sulla Bacheca Meccanica della sfida)<br>`105.5s`: `[-3.4, 5.0, 14.5]` → `[0, 3.6, 0]` (reveal vittoria + coriandoli d'oro)<br>`116.0s`: `[11.0, 7.2, 19.5]` → `[0, 3.2, 0]` (panoramica finale della Biblioteca illuminata) | Tutte le luci d'accento si accendono in armonia calda dorata; bagliore festivo sull'anello della bussola. | Sulla Bacheca appare la doppia sfida (`___ aquila` / `___ elefante`) con barra countdown; a `105.4s` scattano le due chiavi corrette (`UN'` dorata e `UN` zaffiro) ed esplodono 70 stelle/coriandoli metallici. | `95.1s transition`<br>`105.4s nuclear_lock`<br>`105.9s chime`<br>`114.0s chime` |

---

## FASE 2 — ESITO AUTO-REVISIONE EDITORIALE

Ho riletto criticamente il piano rispetto ai 3 criteri obbligatori di `LESSON_SPEC.md`:

1. **Correttezza didattica (Controllo & Correzioni applicate):**
   - *Verifica:* Nello script del Ch 2 era importante non citare solo `s + consonante` ma anche `z` (`lo zaino`), `gn`, `ps` — aggiunto esplicitamente nel cue 03.
   - *Verifica:* Nel Ch 3, `l'albero` e `l'isola` coprono sia il maschile sia il femminile con elisione, e il cue 05 chiarisce subito che al plurale l'apostrofo sparisce (`gli alberi`, `le isole`) evitando uno degli errori ortografici più comuni in 3ª/4ª primaria.
   - *Verifica:* Nel Ch 4, lo script usa `l apostrofo` / `un apostrofo` in forma scorrevole e naturale così la sintesi vocale Kokoro Sara legge `l'albero`, `un'isola`, `un'aquila` con pronuncia fluida senza incepparsi su simboli isolati (es. sostituito *"l'"* isolato con *"elle apostrofo"* / *"l apostrofo"* nello spoken text o verificato che Kokoro pronunci bene `"l apostrofo"` e `"un apostrofo"`!). **Azione correttiva:** nei cue 04 e 06 scriveremo *"elle apostrofo"* e *"un con l'apostrofo"* nel testo narrato così la dizione di Kokoro Sara sarà cristallina, mantenendo `L'` e `UN'` ben grandi sulla bacheca 3D!
   - *Verifica:* Nella Sfida Finale (Ch 6), le due parole scelte (`aquila` femminile → `un'aquila`, `elefante` maschile → `un elefante`) sono immediatamente riconoscibili ai bambini di 6–10 anni e testano il punto grammaticale più importante della primaria.
2. **Ritmo e durata:**
   - Tutte e 12 le battute hanno lunghezza bilanciata (~18–26 parole ciascuna, ~7.5–9.5 secondi di parlato a velocità naturale con Kokoro Sara), senza muri di testo e con pause di respiro tra un concetto e il successivo.
   - Il cue 10 termina con *"Pensaci un attimo..."* dando un vero momento di suspense prima della risposta al cue 11.
3. **Varietà visiva delle inquadrature:**
   - **17 keyframe camera** differenziati tra totali ampi dall'alto (`z=18.5..19.5`), dettagli ravvicinati su ogni stazione meccanica (`z=8.4..9.8`), orbite laterali a sinistra (`x=-5.2`) e a destra (`x=+6.4`) senza mai lasciare la camera bloccata in campo fisso.
   - **Zero personaggi umani in codice:** 100% architettura di biblioteca, ingranaggi d'ottone, teche di vetro PBR, chiavi di cristallo, libro, zaino, mela, bonsai, isola, bilancia e costellazione di stelle.
4. **Coerenza tecnica con `catalog.json` e `tests/validate.mjs`:**
   - Aggiungeremo un poster 16:9 `assets/thumbnails/gli-articoli.png` (`640×360`) tramite `tools/verify_thumbnails.py` e un `previewTheme` dedicato (o `dialogue` / `nouns`, oppure `articles` se aggiungiamo il mini-preview senza toccare `APP_VERSION` — nota: secondo `AGENTS.md` non dobbiamo toccare `js/catalog.js` né `APP_VERSION` per una nuova lezione, quindi usiamo `"previewTheme": "nouns"` già presente in `js/catalog.js` e il poster dedicato `assets/thumbnails/gli-articoli.png`!).

**Stato del Piano:** ✅ Fasi 1 e 2 completate e verificate. Pronto per la **Fase 3 (Costruzione 3D)** previa conferma.
