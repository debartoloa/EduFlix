# Piano e Storyboard — `espressioni` (`lessons/espressioni.js`)

> **Stato:** Fase 1 (Piano e Storyboard) + Fase 2 (Auto-revisione editoriale e pedagogica) completate — **in attesa di approvazione prima della Fase 3 (Costruzione 3D)**.

---

## 0. Profilo Pedagogico (`PEDAGOGY.md`)

- **Titolo IT:** *L'Officina delle Espressioni: Parentesi, Potenze e Frazioni*
- **Titolo EN:** *The Expression Workshop: Brackets, Powers & Fractions*
- **Slug / Materia:** `espressioni` • `matematica` (*Matematica*)
- **Profilo di Età:** **11–13 anni (Scuola Media Inferiore)** — Durata target **2,5–4 minuti** (durata stimata base: **196 s = 3:16**; post-sync Kokoro stimata: **~3:25–3:40**, pienamente nel range).
  - Approccio **"Cosa succede se...?"** con test visivi live di cosa accade violando le precedenze o sommando denominatori.
  - **Sezioni / viste a raggi X (gusci trasparenti):** capsule ottiche annidate come una matrioska (`()`, `[]`, `{}`) e dischi frazionari trasparenti sezionabili.
  - **Confronto diretto regola vs errore comune (*misconception*):**
    1. `2 + 3 × 4` → `14` (corretto) vs `20` (errore da sinistra a destra).
    2. `1/2 + 1/4` → `3/4` (corretto con `m.c.m. = 4`) vs `2/6` (errore somma numeratori/denominatori).
    3. `0,5 × 2³` → `4` (potenza prima del prodotto) vs `1` (errore `(0,5 × 2)³`).
- **Profilo di Macro-Area:** **Matematica / Geometria — Metodo Concreto → Visivo → Simbolico (CPA):**
  - **Concreto:** un **Banco Ottico-Meccanico di Precisione** in ardesia spazzolata e ottone inciso, con blocchi-unità luminosi, gusci di cristallo trasparenti annidati (matrioska meccanica), colonne di amplificazione esponenziale e cilindri-spicchio graduati per le frazioni.
  - **Visivo:** le operazioni accadono fisicamente nel 3D *prima* della formula (griglie di moltiplicazione, apertura a petali dei gusci `()` → `[]` → `{}`, fusione/cancellazione di moduli potenza, suddivisione fisica di uno spicchio `1/2` in `2/4`).
  - **Simbolico *color-coded*:** etichette 3D brevissime (**1–3 parole**) con codice colore fisso e coerente in tutta la lezione:
    - **Ciano (`#38bdf8`)** → parentesi tonde `( )` e nucleo prioritario
    - **Ambra (`#f59e0b`)** → parentesi quadre `[ ]` e precedenza `× ÷`
    - **Smeraldo (`#10b981`)** → parentesi graffe `{ }`, risultato esatto e semaforo verde
    - **Viola elettrico (`#a855f7`)** → potenze, esponenti e notazione scientifica
    - **Corallo (`#f43f5e`)** → errore comune (*misconception*) bloccato dal meccanismo
- **Active Recall (2 sfide con pausa reale di ~3,3 secondi):**
  1. **Sfida #1 (Cap. 1, ~18s–21.5s):** *"Quanto fa 2 più 3 per 4?"* → pausa reale di **3,3 s** con anello countdown 3D e due portali (`20` vs `14`) → rivelazione `14` + smontaggio dell'errore `20`.
  2. **Sfida #2 (Cap. 6, ~170s–173.5s):** *"Quanto fa 0,5 per 2 alla terza?"* → pausa reale di **3,3 s** con anello countdown 3D e moduli `0,5` + `2³` → rivelazione `4` (potenza prima, poi metà) vs trappola `1`.

---

## 1. Verifica Matematica e dei Fatti

Tutti i calcoli, le definizioni e gli esempi usati nello script sono stati verificati passo per passo:

| Capitolo | Espressione / Proprietà | Svolgimento verificato | Misconception smontata |
| --- | --- | --- | --- |
| **Cap. 1** — Precedenze | $2 + 3 \times 4$ | Prima $\times$: $3 \times 4 = 12$; poi $+$: $2 + 12 = \mathbf{14}$ | Errore: $(2 + 3) \times 4 = 20$ (eseguire senza priorità) |
| **Cap. 2** — Parentesi a strati | $2 \times \{10 - [3 + (4 + 2)]\}$ | Tonde: $(4+2)=\mathbf{6}$ → Quadre: $[3+6]=\mathbf{9}$ → Graffe: $\{10-9\}=\mathbf{1}$ → Fuori: $2 \times 1 = \mathbf{2}$ | Tutte operazioni chiuse in $\mathbb{N}$ (nessun negativo imprevisto) |
| **Cap. 3** — Proprietà delle potenze | 1) $2^3 \times 2^2$<br>2) $2^5 : 2^3$<br>3) $(2^3)^2 : 2^4$ | 1) $2^{3+2} = 2^5 = \mathbf{32}$ ($8\times 4=32$)<br>2) $2^{5-3} = 2^2 = \mathbf{4}$ ($32:8=4$)<br>3) $2^{3\times 2}:2^4 = 2^6:2^4 = 2^{6-4} = 2^2 = \mathbf{4}$ ($64:16=4$) | Calcolare a forza bruta numeri grandi o sommare invece di moltiplicare gli esponenti in $(a^m)^n$ |
| **Cap. 4** — Notazione scientifica | Distanza Terra–Sole | $\approx 150\,000\,000\text{ km} = \mathbf{1{,}5 \times 10^8\text{ km}}$ (valore medio reale $149{,}6 \times 10^6\text{ km}$, arrotondamento scolastico standard) | — |
| **Cap. 5** — Frazioni, decimali e `m.c.m.` | $\left(0{,}5 + \frac{1}{4}\right) \times \frac{4}{3}$ | $0{,}5 = \frac{5}{10} = \frac{1}{2}$; $\text{m.c.m.}(2,4)=4 \Rightarrow \frac{2}{4}+\frac{1}{4}=\frac{3}{4}$; $\frac{3}{4}\times\frac{4}{3}=\mathbf{1}$ | Errore: $\frac{1}{2}+\frac{1}{4}=\frac{2}{6}=\frac{1}{3}$ (sommare numeratori e denominatori, risultato persino minore di $\frac{1}{2}$!) |
| **Cap. 6** — Sfida finale integrata | $0{,}5 \times 2^3$ | Potenza prima: $2^3 = 8$; $0{,}5 = \frac{1}{2}$; $\frac{1}{2} \times 8 = \mathbf{4}$ | Errore: $(0{,}5 \times 2)^3 = 1^3 = 1$ |

**Ordine canonico delle precedenze (scuola media italiana):**
1. Dentro le parentesi: **tonde `()`** → **quadre `[]`** → **graffe `{}`** (dall'interno verso l'esterno).
2. A parità di parentesi: **potenze ($a^n$)** → **moltiplicazioni e divisioni ($\times, :$)** nell'ordine da sinistra a destra → **addizioni e sottrazioni ($+, -$)** nell'ordine da sinistra a destra.

---

## 2. Script Completo (Voce Narrante + Sottotitoli IT / EN)

*Tono conversazionale in seconda persona (`"tu"`), micro-battute da 8–11s per ritmo scorrevole e 2 pause di silenzio reale da **3,3 s** per l'Active Recall.*

### Capitolo 1 — `precedenze`: Le Regole di Precedenza (`0.0s – 36.0s`)
- **Cue 0 (`0.4s – 8.8s`)**
  - **IT:** Benvenuto nell'Officina delle Espressioni! Un'espressione aritmetica è come un meccanismo di precisione: l'ordine con cui azioni ogni pezzo cambia tutto.
  - **EN:** Welcome to the Expression Workshop! An arithmetic expression is like a precision mechanism: the order in which you trigger each piece changes everything.
- **Cue 1 (`9.4s – 18.0s`) — Active Recall #1 (Domanda)**
  - **IT:** Facciamo subito una prova! Guarda sul banco: due più tre per quattro. Fermati tre secondi e calcola a mente il risultato...
  - **EN:** Let us test this right away! Look at the bench: two plus three times four. Pause for three seconds and compute the answer in your head...
- **[PAUSA ACTIVE RECALL #1: `18.0s – 21.4s` (3,4 s di silenzio vocale + countdown ottico 3D + tick sonoro)]**
- **Cue 2 (`21.4s – 29.2s`) — Confronto "Cosa succede se...?" (Errore vs Regola)**
  - **IT:** Hai pensato venti? Ecco cosa succede se sommi subito due più tre: il meccanismo va in blocco! Moltiplicazioni e divisioni hanno sempre la precedenza su somme e sottrazioni.
  - **EN:** Did you think twenty? Watch what happens if you add two plus three first: the mechanism jams! Multiplication and division always come before addition and subtraction.
- **Cue 3 (`29.8s – 35.4s`) — Rivelazione CPA**
  - **IT:** Quindi risolvi prima tre per quattro, che fa dodici, e solo dopo aggiungi due: il risultato esatto è quattordici!
  - **EN:** So you solve three times four first, giving twelve, and only then add two: the exact answer is fourteen!

### Capitolo 2 — `parentesi`: Parentesi a Matrioska `() [] {}` (`36.0s – 78.0s`)
- **Cue 4 (`36.6s – 45.2s`)**
  - **IT:** Ma cosa succede se vuoi cambiare l'ordine delle operazioni? Entrano in gioco le parentesi: tre gusci trasparenti annidati come una matrioska, uno dentro l'altro!
  - **EN:** But what if you want to change the order of operations? Enter brackets: three transparent shells nested like a Russian doll, one inside another!
- **Cue 5 (`45.8s – 54.6s`)**
  - **IT:** Guardiamo dentro con i raggi X questa espressione. Si parte sempre dal cuore più interno: le parentesi tonde ciano! Quattro più due fa sei, e il guscio si apre rilasciando il valore.
  - **EN:** Let us X-ray this expression. Always start from the innermost core: the cyan round brackets! Four plus two makes six, and the shell opens to release the value.
- **Cue 6 (`55.2s – 64.2s`)**
  - **IT:** Ora il sei entra nello strato successivo: le parentesi quadre ambra. Tre più sei fa nove! Anche la gabbia quadra si schiude e lascia passare il nuovo numero.
  - **EN:** Now six enters the next layer: the amber square brackets. Three plus six makes nine! The square cage opens too and passes the new number forward.
- **Cue 7 (`64.8s – 77.2s`)**
  - **IT:** Infine risolvi le parentesi graffe smeraldo: dieci meno nove fa uno! Liberato l'ultimo guscio, completi l'operazione rimasta fuori: due per uno, uguale a due. Ordinato, no?
  - **EN:** Finally solve the emerald curly braces: ten minus nine equals one! Once the last shell opens, finish what is outside: two times one equals two. Neat, right?

### Capitolo 3 — `potenze`: Potenze e Proprietà (`78.0s – 118.0s`)
- **Cue 8 (`78.6s – 87.6s`)**
  - **IT:** Ora aggiungiamo le potenze, come due alla terza! Nelle espressioni le potenze hanno una priorità ancora più alta: si risolvono subito prima di moltiplicazioni e divisioni.
  - **EN:** Now let us add powers, like two cubed! In expressions, powers have even higher priority: you evaluate them right before multiplication and division.
- **Cue 9 (`88.2s – 97.6s`)**
  - **IT:** Il trucco da veri matematici è usare le loro proprietà per evitare conti enormi! Nel prodotto con la stessa base sommi gli esponenti: due alla terza per due alla seconda diventa due alla quinta!
  - **EN:** The real math trick is using their rules to avoid huge calculations! When multiplying with the same base, add the exponents: two cubed times two squared becomes two to the fifth!
- **Cue 10 (`98.2s – 107.4s`)**
  - **IT:** Nel quoziente con la stessa base invece gli esponenti si sottraggono: due alla quinta diviso due alla terza elimina tre piani e lascia due alla seconda, cioè quattro!
  - **EN:** In division with the same base, exponents subtract instead: two to the fifth divided by two cubed cancels three layers, leaving two squared, which is four!
- **Cue 11 (`108.0s – 117.2s`)**
  - **IT:** E con la potenza di potenza moltiplichi gli esponenti: due alla terza, tutto alla seconda, fa due alla sesta! Diviso per due alla quarta, si semplifica in un lampo a due alla seconda: quattro!
  - **EN:** And for a power of a power you multiply the exponents: two cubed, all squared, makes two to the sixth! Divided by two to the fourth, it simplifies in a flash to two squared: four!

### Capitolo 4 — `notazione-scientifica`: Verso la Notazione Scientifica (`118.0s – 134.0s`)
- **Cue 12 (`118.6s – 133.2s`)**
  - **IT:** A cosa serve padroneggiare queste regole? Immagina la distanza tra la Terra e il Sole: centocinquanta milioni di chilometri! Con le potenze di dieci diventa uno virgola cinque per dieci all'ottava: è la notazione scientifica usata da fisici e astronomi!
  - **EN:** Why master these rules? Imagine the distance from Earth to the Sun: one hundred fifty million kilometers! With powers of ten it becomes one point five times ten to the eighth: that is the scientific notation used by physicists and astronomers!

### Capitolo 5 — `frazioni-decimali`: Frazioni, Decimali e `m.c.m.` (`134.0s – 166.0s`)
- **Cue 13 (`134.6s – 143.6s`)**
  - **IT:** E quando in una parentesi trovi insieme numeri decimali finiti e frazioni, come zero virgola cinque più un quarto? Prima parla la stessa lingua: trasforma zero virgola cinque in cinque decimi, cioè un mezzo!
  - **EN:** What when a bracket mixes terminating decimals and fractions, like zero point five plus one fourth? First speak the same language: convert zero point five into five tenths, or one half!
- **Cue 14 (`144.2s – 154.0s`) — Confronto "Cosa succede se...?" (Misconception)**
  - **IT:** Attenzione all'errore più frequente! Cosa succede se sommi uno più uno sopra e due più quattro sotto? Ottieni due sesti, che è più piccolo di un mezzo: fisicamente impossibile!
  - **EN:** Watch out for the most common mistake! What happens if you add one plus one on top and two plus four below? You get two sixths, which is smaller than one half: physically impossible!
- **Cue 15 (`154.6s – 165.4s`) — Regola `m.c.m.` + Semplificazione**
  - **IT:** Per sommare frazioni serve lo stesso denominatore con il minimo comune multiplo: qui è quattro! Un mezzo si divide in due quarti, più un quarto fa tre quarti. Moltiplicato per quattro terzi si semplifica a croce e dà uno!
  - **EN:** To add fractions you need a common denominator using the least common multiple: here it is four! One half splits into two fourths, plus one fourth makes three fourths. Times four thirds, it cross-cancels to one!

### Capitolo 6 — `sfida-finale`: Sfida Finale & Riepilogo (`166.0s – 196.0s`)
- **Cue 16 (`166.6s – 174.4s`) — Active Recall #2 (Domanda)**
  - **IT:** Ultima sfida per te, unendo tutto! Quanto fa zero virgola cinque per due alla terza? Hai tre secondi per applicare l'ordine giusto...
  - **EN:** One last challenge for you, combining everything! What is zero point five times two cubed? You have three seconds to apply the right order...
- **[PAUSA ACTIVE RECALL #2: `174.4s – 177.8s` (3,4 s di silenzio vocale + countdown ottico 3D + tick sonoro)]**
- **Cue 17 (`177.8s – 187.4s`) — Rivelazione + Misconception**
  - **IT:** Tempo scaduto! Prima la potenza: due alla terza fa otto; poi zero virgola cinque è un mezzo, e la metà di otto è quattro! Se moltiplicavi prima ottenevi uno, sbagliando priorità.
  - **EN:** Time is up! Power first: two cubed is eight; then zero point five is one half, and half of eight is four! Multiplying first would give one, breaking priority.
- **Cue 18 (`188.0s – 195.4s`) — Chiusura**
  - **IT:** Ricorda sempre la scaletta: parentesi dall'interno all'esterno, potenze, per e diviso, più e meno. Ora metti in pausa ed esplora l'Officina in 3D!
  - **EN:** Always remember the ladder: brackets from inside out, powers, times and divide, plus and minus. Now pause and explore the 3D Workshop!

---

## 3. Storyboard 3D, Direzione Artistica CGI e Regia

### Ambiente, Atmosfera e Luci Cinematografiche (stile videogioco/documentario CGI)
- **Ambientazione:** **L'Officina Ottica delle Espressioni** — un tavolo di laboratorio circolare/rettangolare (`18 × 10`) in **ardesia scura procedurale** (`CanvasTexture` con micro-griglia millimetrica incisa, venature sottili e `roughnessMap`) bordato da cornici e binari in **ottone satinato metallico** (`metalness: 0.78, roughness: 0.28`), immerso in uno sfondo profondo blu-petrolio (`#070d1c`) con cupola shader a sfumatura radiale + nebbia morbida `FogExp2('#070d1c', 0.022)` + **180 particelle di pulviscolo luminoso** (`Points`, moto browniano lento) e 4 pilastri ottici sullo sfondo sfocato per profondità tridimensionale.
- **Illuminazione a più punti:**
  - `HemisphereLight('#7dd3fc', '#1e1b4b', 0.55)` per morbidezza d'ambiente.
  - **Key Light calda** `DirectionalLight('#fff3db', 2.2)` da `[8, 12, 9]` per scolpire volumi e rilievi metallici.
  - **Rim Light fredda ciano** `DirectionalLight('#38bdf8', 1.1)` da `[-10, 7, -8]` per staccare nettamente i bordi dei gusci trasparenti e delle sfere-valore.
  - **Accent PointLight dinamica** che cambia colore e posizione seguendo lo stadio attivo (ambra per `×`, ciano per `()`, viola per potenze, smeraldo per frazioni/risultati, corallo pulsante durante il blocco errore).
- **Ottimizzazione GPU:** uso di geometrie condivise e `InstancedMesh` per i blocchi-unità e i cubi-potenza, più `dispose()` completo di ogni texture/materiale/geometria.
- **Divieto modellazione umana:** zero personaggi umani — 100% meccanismi ottici, cristalli, binari, dischi graduati e formule *color-coded*.

### Inquadrature e Meccanismi per Capitolo

| Cap. | Tempo | Stazione 3D attiva & Trasformazione CPA | Etichette 3D (max 1–3 parole) | Camera Keyframes (`position → target`) | SFX (`sfxCues`) |
| --- | --- | --- | --- | --- | --- |
| **1. Precedenze** | `0–36s` | **Binario delle Precedenze** (centro banco): blocchi-unità luminosi disposti come `2` (blu) + griglia `3 × 4` (ambra) che si assembla fisicamente in 3 file da 4 = `12` cubetti! Durante Active Recall #1 appare un **anello countdown ottico 3D** che si riempie in `3,3s` tra due portali (`20` vs `14`). Al `21.4s` il portale `20` (corallo) scatta e vibra bloccato da due barre a X; poi i `12` blocchi ambra scivolano a unirsi ai `2` blocchi accendendo la sfera smeraldo **`14`**. | `2 + 3 × 4`<br>`ERRORE: 20`<br>`Prima × e ÷`<br>`CORRETTO: 14` | `0s`: `[0, 6.2, 14.5] → [0, 0.8, 0]` (totale officina)<br>`9.5s`: `[0.5, 3.6, 8.8] → [0, 1.0, 0]` (focus sfida `2+3×4`)<br>`21.6s`: `[-3.2, 3.2, 7.6] → [-1.4, 1.0, 0]` (closeup blocco errore `20`)<br>`30.0s`: `[2.8, 3.0, 7.4] → [1.1, 1.0, 0]` (closeup griglia `3×4=12 → 14`) | `0.3s chime`<br>`18.1s pulse` (start 3s)<br>`19.2s pulse`<br>`20.3s pulse`<br>`21.5s nuclear_lock` (blocco errore)<br>`30.5s photon_emit` (risposta `14`) |
| **2. Matrioska `() [] {}`** | `36–78s` | **Torre Matrioska Trasparente**: tre gusci semi-trasparenti concentrici (`MeshPhysicalMaterial` / `transparent` con bordi luminosi wireframe): esterno ottagonale smeraldo `{ 10 - [ ... ] }`, intermedio cubico ambra `[ 3 + ( ... ) ]`, nucleo sferico ciano `( 4 + 2 )`.<br>• `46–54s`: zoom a raggi X sul nucleo ciano → i 4+2 cristalli si fondono in **`6`**, le due semisfere ciano si schiudono a petali!<br>• `55–64s`: il `6` scivola nella gabbia ambra, si fonde con `3` → **`9`**, i pannelli ambra si aprono!<br>• `65–77s`: il `9` si sottrae a `10` nella cupola smeraldo → **`1`**, le pareti smeraldo si aprono e l'ingranaggio esterno `2 ×` raddoppia il nucleo in **`2`**! | `Tonde ( )`<br>`4 + 2 = 6`<br>`Quadre [ ]`<br>`3 + 6 = 9`<br>`Graffe { }`<br>`10 - 9 = 1`<br>`2 × 1 = 2` | `36.5s`: `[0, 4.8, 12.2] → [0, 1.8, 0]` (reveal matrioska)<br>`46.5s`: `[1.8, 2.3, 5.2] → [0, 1.8, 0]` (raggi X nucleo ciano)<br>`56.0s`: `[-3.6, 3.0, 6.8] → [0, 1.8, 0]` (orbita apertura quadre)<br>`66.0s`: `[4.2, 3.6, 8.6] → [0, 1.8, 0]` (apertura graffe + `2×1=2`) | `36.2s transition`<br>`49.0s photon_emit` (apre tonde)<br>`59.5s photon_emit` (apre quadre)<br>`70.0s nuclear_lock` (apre graffe)<br>`74.5s chime` |
| **3. Potenze** | `78–118s` | **Piattaforma Esponenziale Viola**: colonne verticali di moduli cubici luminosi (ogni piano = fattore `× 2`).<br>• `88–97s` (**Prodotto**): torre `2³` (3 piani) + torre `2²` (2 piani) scivolano insieme impilandosi in una torre a **5 piani** (`2⁵ = 32`).<br>• `98–107s` (**Quoziente**): dalla torre `2⁵` un anello laser elimina 3 piani superiori (`: 2³`), lasciando **`2² = 4`**!<br>• `108–117s` (**Potenza di potenza**): il blocco `2³` si duplica in 2 colonne (`(2³)² = 2⁶`, 6 piani), poi l'anello laser taglia 4 piani (`: 2⁴`), lasciando in un lampo **`2² = 4`**! | `Potenze prima`<br>`2³ × 2² = 2⁵`<br>`2⁵ : 2³ = 2²`<br>`(2³)² = 2⁶`<br>`2⁶ : 2⁴ = 4` | `78.6s`: `[0, 4.4, 11.4] → [0, 2.0, 0]` (reveal torri)<br>`89.0s`: `[-4.4, 3.4, 7.6] → [0, 2.2, 0]` (fusione `2³×2²`)<br>`99.0s`: `[4.2, 3.8, 7.8] → [0, 2.0, 0]` (taglio laser `2⁵:2³`)<br>`109.0s`: `[0, 3.2, 8.6] → [0, 2.2, 0]` (griglia `(2³)²:2⁴`) | `78.2s transition`<br>`92.0s nuclear_lock`<br>`102.0s whoosh`<br>`111.5s photon_emit` |
| **4. Notazione Scientifica** | `118–134s` | **Ponte Astronomico olografico sopra il banco**: le potenze di 10 diventano 8 anelli-scala logaritmici luminosi (`10¹ ... 10⁸`) che si accendono in sequenza collegando una mini-Terra ciano e un mini-Sole dorato al centro del banco ottico, con badge pulito **`1,5 × 10⁸ km`**. | `150.000.000 km`<br>`1,5 × 10⁸ km`<br>`Notazione scient.` | `118.6s`: `[-5.5, 4.2, 10.5] → [0, 2.4, 0]` (arco Terra–Sole)<br>`127.0s`: `[3.2, 2.8, 8.2] → [0, 2.4, 0]` (zoom anelli `10⁸`) | `118.2s orbit_hum`<br>`126.0s photon_emit` |
| **5. Frazioni, Decimali e `m.c.m.`** | `134–166s` | **Tavolo Frazionario a Dischi di Cristallo**:<br>• `135–143s`: un blocco-etichetta `0,5` ruota e si trasforma fisicamente in un **semidisco di cristallo ciano (`1/2`)** accanto a uno **spicchio ambra (`1/4`)**.<br>• `144–153s` (**Misconception**): a sinistra compare un disco fantasma corallo `2/6` (`1/3`): sovrapposto al semidisco `1/2`, si vede a colpo d'occhio che `2/6` è **più piccolo** del solo `1/2`! Scatta il segnale rosso `ERRORE: 2/6`.<br>• `154–165s` (**`m.c.m. = 4`**): una lama luminosa taglia a metà il semidisco `1/2` trasformandolo in **due quarti (`2/4`)** della stessa identica misura di `1/4`! I tre spicchi si agganciano in un disco **`3/4`**, poi i fattori `4` e `3` si semplificano a croce con un lampo smeraldo → disco intero **`1`**! | `0,5 = 1/2`<br>`ERRORE: 2/6`<br>`m.c.m. = 4`<br>`2/4 + 1/4 = 3/4`<br>`3/4 × 4/3 = 1` | `134.8s`: `[0, 5.4, 9.6] → [0, 1.0, 0]` (dall'alto sui dischi)<br>`145.0s`: `[-3.8, 4.6, 6.8] → [-1.6, 1.0, 0]` (confronto `2/6 < 1/2`)<br>`155.5s`: `[2.6, 4.8, 7.2] → [0.4, 1.0, 0]` (taglio `1/2 → 2/4` e `3/4×4/3=1`) | `134.2s transition`<br>`147.0s nuclear_lock` (errore `2/6`)<br>`157.5s whoosh` (taglio `2/4`)<br>`162.8s photon_emit` (risultato `1`) |
| **6. Sfida Finale** | `166–196s` | **Pedana Sfida Finale**: al centro ruota `0,5 × 2³`.<br>• `174.4–177.8s`: **anello countdown 3D (3,4 s)** che si carica di luce ciano-viola.<br>• `177.8–187.4s`: la torre `2³` esplode in `8` sfere luminose; la lama `0,5 = 1/2` le divide esattamente in due metà evidenziando **`4`** in smeraldo (mentre la trappola corallo `1` si spegne di lato).<br>• `188–196s`: panoramica finale elegante su tutta l'Officina con la scala delle 4 priorità accesa in ordine verticale (`( ) [ ] { }` → `aⁿ` → `× ÷` → `+ -`). | `0,5 × 2³ = ?`<br>`2³ = 8`<br>`1/2 × 8 = 4`<br>`ERRORE: 1` | `166.8s`: `[0, 3.8, 9.8] → [0, 1.5, 0]` (sfida finale)<br>`178.0s`: `[3.0, 3.2, 7.4] → [0, 1.5, 0]` (scomposizione `8 → 4`)<br>`188.5s`: `[-6.5, 5.8, 14.0] → [0, 1.6, 0]` (totale finale officina) | `166.2s transition`<br>`174.5s pulse`<br>`175.6s pulse`<br>`176.7s pulse`<br>`178.0s photon_emit`<br>`193.5s chime` |

---

## 4. Esito Auto-Revisione Editoriale e Pedagogica (Fase 2)

### Checklist Pedagogica (`PEDAGOGY.md` — obbligatoria)
- [x] **Regole Universali:**
  - *Dual Coding:* la voce guida il ragionamento mentre il 3D esegue ogni trasformazione concreta (griglia `3×4`, apertura a petali `() [] {}`, torri `2³×2²`, taglio `1/2 → 2/4`). Tutte le etichette 3D in scena rispettano il limite **1–3 parole** (corretta una prima bozza dell'etichetta *"Notazione scientifica"* in `Notazione scient.` e ridotti tutti i cartelli a pure espressioni o 2–3 parole secche).
  - *Signaling sincronizzato:* ogni singolo elemento nominato ha una propria luce d'accento / glow emissivo e camera dedicata (es. `20` corallo bloccato al secondo `21.5s`, nucleo ciano aperto al `49.0s`, taglio laser `2⁵:2³` al `102.0s`, taglio `1/2 → 2/4` al `157.5s`).
  - *Coerenza:* zero distrazioni o personaggi umani; anche il ponte della notazione scientifica (Cap. 4) resta integrato nello stesso Banco Ottico tramite anelli-scala logaritmici e due mini-sfere olografiche, senza cambiare bruscamente universo visivo.
  - *Segmentazione & Durata:* 6 micro-capitoli ben distinti, durata base **3 min 16 sec** (ampiamente entro il limite assoluto di 6 min e al centro della fascia 11–13 anni `2,5–4 min`).
  - *Tono conversazionale:* seconda persona singolare (`"tu"`) coerente in tutte le 19 battute (*"Facciamo subito una prova!"*, *"Hai pensato venti?"*, *"Ultima sfida per te..."*).
- [x] **Active Recall:** inserite **2 sfide di richiamo attivo** (Cap. 1 `2 + 3 × 4` e Cap. 6 `0,5 × 2³`), ciascuna seguita da una **pausa reale di 3,4 secondi** con countdown visivo 3D e 3 impulsi sonori soft prima della soluzione.
  - *Nota tecnica rilevata in auto-revisione:* in Fase 3 verificheremo che `tools/sync_timings.py` rispetti integralmente il gap intenzionale di `3.4s` tra `cue 1 → cue 2` e `cue 16 → cue 17` (eventualmente preservando `base_gap` nel timing), così lo studente abbia davvero 3 secondi pieni per pensare prima che parta la risposta vocale!
- [x] **Profilo di Età (11–13 anni) rispettato:** durata `~3:16`, approccio *"Cosa succede se...?"* esplicito in Cap. 1, Cap. 2 e Cap. 5, vista a raggi X sui gusci trasparenti `() [] {}`, 3 confronti diretti regola vs errore comune (`20` vs `14`, `2/6` vs `3/4`, `1` vs `4`).
- [x] **Profilo di Macro-Area (Matematica — CPA) rispettato:** ogni concetto segue rigorosamente **Concreto → Visivo → Simbolico color-coded** con palette fissa (`Ciano = ()`, `Ambra = [] / ×÷`, `Smeraldo = {} / corretto`, `Viola = potenze`, `Corallo = errore`).

### Checklist Editoriale e di Regia
- [x] **Correttezza didattica:** tutti i calcoli ricontrollati e chiusi nei numeri naturali/razionali positivi (nessun risultato negativo inatteso in Cap. 2); corretta inoltre l'espressione del Cap. 3 (`(2³)² : 2⁴ = 2⁶ : 2⁴ = 2² = 4`) affinché mostri in un solo colpo potenza di potenza + quoziente dentro una vera espressione.
- [x] **Ritmo:** ogni cue ha ~18–27 parole in italiano (~8–11s di lettura naturale con Kokoro), evitando battute troppo lunghe o pause morte involontarie.
- [x] **Varietà visiva delle inquadrature:** 19 `cameraKeyframes` variati tra campi totali, orbite laterali, zoom a raggi X sul nucleo della matrioska, riprese dall'alto (plongée) sui dischi frazionari e closeup sui blocchi errore/soluzione.

---

### Prossimo passo (Fase 3 — in attesa di conferma utente)
Dopo la tua approvazione di questo piano:
1. Costruirò `lessons/espressioni.js` con l'Officina Ottica 3D, shader/materiali procedurali, matrioska a gusci trasparenti animati, torri potenza, dischi frazionari sezionabili e anelli countdown da 3 secondi.
2. Genererò la voce narrante (di default **Sara (Kokoro IT • Maestra)** come da `LESSON_SPEC.md`, oppure anche Nicola se preferisci!) e sincronizzerò `lessons/audio/espressioni/timing.json` preservando le 2 pause reali di 3,4 secondi.
3. Genererò la copertina CGI `640×360` (`assets/thumbnails/espressioni.png`) e registrerò la lezione in `catalog.json` (senza incrementare `APP_VERSION` né toccare `sw.js`).
