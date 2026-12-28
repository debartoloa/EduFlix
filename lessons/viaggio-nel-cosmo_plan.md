# Piano & Storyboard — `viaggio-nel-cosmo` (*Viaggio nel Cosmo: Via Lattea, Pianeti e Buchi Neri*)

- **Slug:** `viaggio-nel-cosmo`
- **Titolo IT:** *Viaggio nel Cosmo: Via Lattea, Pianeti e Buchi Neri*
- **Titolo EN:** *Journey Through the Cosmos: Milky Way, Planets & Black Holes*
- **Materia (`catalog.json`):** `astronomia` (*Astronomia*)
- **Fascia d'età:** `11-13` (*11–13 anni — Scuola Secondaria di I grado / Media inferiore*)
- **Durata stimata base:** `124s` (12 cue vocali, 6 capitoli; durata esatta allineata poi da `sync_timings.py`)
- **Motore voci previsto (regola rapida `LESSON_SPEC.md`):** **solo voce Sara (Kokoro IT • Maestra)** (`python tools/generate_voiceover.py --lesson viaggio-nel-cosmo --engine kokoro --voices isabella`).

---

## FASE 1 — PIANO, VERIFICA DEI FATTI E STORYBOARD

### 1.1 Verifica dei Fatti Astronomici (Scuola Media — 11–13 anni)

| Tema | Fatto verificato | Valore / Dettaglio chiave | Note anti-errore |
| --- | --- | --- | --- |
| **Via Lattea** | Galassia a spirale barrata che ospita il nostro Sistema Solare. | Diametro ≈ **100.000 anni luce**; **100–400 miliardi** di stelle; età ≈ **13,6 miliardi di anni**. | Non è una galassia perfettamente circolare: ha una **barra centrale** e bracci a spirale (es. Braccio di Orione). |
| **Posizione del Sole** | Il Sistema Solare orbita in periferia rispetto al nucleo galattico. | Nel **Braccio di Orione**, a circa **26.000 anni luce** dal centro. | Non siamo al centro della galassia! |
| **Sistema Solare** | Sistema gravitazionale legato al Sole. | Nato ≈ **4,6 miliardi di anni fa**. Il Sole contiene il **99,86%** della massa totale. **8 pianeti**. | Plutone è un pianeta nano (non contarlo tra gli 8 pianeti principali). |
| **Pianeti rocciosi (interni)** | Superficie solida, più piccoli e densi, vicini al Sole. | **Mercurio** (più vicino e piccolo), **Venere** (il più caldo, ~465 °C per effetto serra), **Terra** (acqua liquida e vita), **Marte** (ossido di ferro, rosso). | Chiarire che **Venere** è più caldo di Mercurio proprio grazie all'atmosfera densissima di CO₂! |
| **Fascia degli asteroidi** | Regione rocciosa tra i pianeti interni e quelli esterni. | Tra **Marte** e **Giove**. | È resa con `InstancedMesh` leggera (non un muro compatto di rocce!). |
| **Giganti gassosi e ghiacciati** | Grandi pianeti esterni, senza superficie solida rocciosa. | **Giove** (il più grande, Grande Macchia Rossa), **Saturno** (anelli di ghiaccio e roccia), **Urano** (asse inclinato ~98°), **Nettuno** (il più lontano, venti fortissimi). | Urano e Nettuno sono correttamente definiti **giganti di ghiaccio** (non solo "gassosi"). |
| **Buchi neri** | Regioni dello spazio-tempo a gravità estrema da cui neanche la luce sfugge. | Confine = **orizzonte degli eventi**; gas luminoso rotante = **disco di accrescimento**. | Non sono "aspirapolvere spaziali" che risucchiano tutto: a distanza sicura i corpi orbitano normalmente attorno alla loro massa! |
| **Sagittarius A\*** | Buco nero supermassiccio al centro della Via Lattea. | Massa ≈ **4,3 milioni di masse solari**; prima immagine EHT rilasciata nel **2022**. | Collega in modo circolare l'inizio (Via Lattea) e il finale (cuore della Via Lattea). |

---

### 1.2 Concept Visivo & Direzione Artistica (Stile Documentario CGI / Videogioco 3D)

- **Atmosfera:** Spazio profondo **mai nero piatto** — **Sky Dome GLSL** con nebulosa a bande blu notte, indaco, violetto tenue e fascia lattiginosa di stelle lontane (`Points` multi-scala con scintillio deterministico).
- **Soggetti 3D Protagonisti (zero personaggi umani, 100% meccanismi celesti e shader):**
  1. **La Via Lattea 3D:** spirale barrata di **2.600+ stelle `Points`** con gradiente termico (nucleo giallo-oro denso, bracci azzurro-bianchi, polveri nebulari) + anello luminoso che evidenzia il **Braccio di Orione** (*"Noi siamo qui"*).
  2. **Il Sole GLSL:** sfera animata con shader di plasma/granulazione solare turbolenta + corona radiante additiva (`ShaderMaterial` / sprite radiale) che funge da potente luce chiave calda al centro del Sistema Solare.
  3. **Gli 8 Pianeti PBR + Texture Procedurali (`CanvasTexture`):**
     - **Mercurio:** grigio craterizzato con bump/ombre.
     - **Venere:** coltri dense giallo-ambra vorticose.
     - **Terra:** oceani blu riflettenti, continenti verdi/ocra, nuvole semitrasparenti in contro-rotazione + piccola **Luna**.
     - **Marte:** ruggine ocra-rossastra con calotte polari bianche e crateri.
     - **Fascia di Asteroidi:** **240 asteroidi** irregolari in **1 sola `InstancedMesh`** tra Marte e Giove.
     - **Giove:** bande equatoriali crema/ocra/ruggine + **Grande Macchia Rossa**.
     - **Saturno:** sfera dorata pallida + **anelli a bande concentriche** (`RingGeometry` con `CanvasTexture` trasparente ad alta risoluzione).
     - **Urano:** azzurro ghiaccio ciano con anello sottilissimo e **asse inclinato di 98°**.
     - **Nettuno:** blu cobalto profondo con striature nuvolose chiare.
     - **Orbite sottili luminose** (`TorusGeometry` / `LineLoop` a bassa opacità) e targhette pulite opzionali sui corpi focus.
  4. **Il Buco Nero Cinematografico (stile *Interstellar* / EHT):**
     - **Orizzonte degli eventi:** sfera nero assoluto (`#000000`) circondata da un sottile **anello fotonico** dorato-bianco (`Fresnel` rim glow).
     - **Disco di accrescimento GLSL:** anello orizzontale con plasma turbinoso incandescente (bianco-oro interno → ambra → rosso cupo esterno, effetto Doppler asimmetrico).
     - **Arco di lente gravitazionale:** anello superiore curvo e speculare che simula la luce piegata attorno all'ombra del buco nero!
     - **Griglia dello spazio-tempo (sezione didattica):** piano a reticolo luminoso che si incurva a imbuto attorno al buco nero per mostrare la deformazione della gravità.
     - **Getti relativistici** soffusi blu-violetti lungo i poli.
- **Ottimizzazione:** `Points` per Via Lattea e campo stellare, `InstancedMesh` per la fascia degli asteroidi e frammenti di ghiaccio/polvere, texture procedurali leggere in cache e `dispose()` integrale.

---

### 1.3 Script Completo (Voce Kokoro Sara + Sottotitoli IT / EN)

| Cue | Cap. | Finestra base (s) | Testo Italiano (`it`) | Testo Inglese (`en`) |
| --- | --- | --- | --- | --- |
| **00** | 1 | `0.4 – 9.2` | Immagina di allontanarti dalla Terra fino a vedere la nostra casa intera nello spazio: benvenuto nella Via Lattea, la nostra galassia! | Imagine zooming away from Earth until you see our entire cosmic home: welcome to the Milky Way, our galaxy! |
| **01** | 1 | `9.8 – 18.6` | È una gigantesca spirale barrata larga circa centomila anni luce, con oltre cento miliardi di stelle. Noi abitiamo in periferia, nel Braccio di Orione! | It is a giant barred spiral about one hundred thousand light-years wide, with over one hundred billion stars. We live out in the Orion Arm! |
| **02** | 2 | `19.4 – 28.0` | Avviciniamoci al Braccio di Orione per scoprire il nostro Sistema Solare, nato circa quattro virgola sei miliardi di anni fa. | Let us fly into the Orion Arm to explore our Solar System, born around four point six billion years ago. |
| **03** | 2 | `28.6 – 37.8` | Al centro brilla il Sole: da solo concentra quasi tutta la massa del sistema, il novantanove virgola ottantasei percento, e tiene legati otto pianeti con la sua gravità! | At the center shines the Sun: alone it holds ninety-nine point eight six percent of the system's mass, keeping eight planets bound by gravity! |
| **04** | 3 | `38.6 – 47.8` | Vicino al Sole troviamo i quattro pianeti rocciosi: Mercurio è il più piccolo, mentre Venere è il più caldo di tutti a causa di uno spaventoso effetto serra! | Close to the Sun are the four rocky planets: Mercury is the smallest, while Venus is the hottest of all due to an extreme greenhouse effect! |
| **05** | 3 | `48.4 – 57.6` | Poi c'è la nostra Terra, unica con oceani d'acqua liquida e vita, e Marte, il pianeta rosso colorato dalla ruggine del ferro. | Next comes our Earth, unique with liquid oceans and life, and Mars, the red planet tinted by iron oxide rust. |
| **06** | 4 | `58.4 – 68.0` | Oltre la fascia degli asteroidi brillano i giganti: Giove, il più grande con la sua Grande Macchia Rossa, e Saturno con i suoi spettacolari anelli di ghiaccio e roccia! | Beyond the asteroid belt shine the giants: Jupiter, the largest with its Great Red Spot, and Saturn with its stunning rings of ice and rock! |
| **07** | 4 | `68.6 – 78.2` | Ancora più lontano orbitano i giganti di ghiaccio: Urano, che rotola inclinato quasi su un fianco, e Nettuno, spazzato da venti velocissimi. | Even farther out orbit the ice giants: Uranus, tilted nearly onto its side, and Neptune, swept by supersonic winds. |
| **08** | 5 | `79.0 – 88.6` | Ora viaggiamo verso i corpi più estremi del cosmo: i buchi neri! Qui la gravità è così intensa che curva lo spazio-tempo e non lascia fuggire neanche la luce. | Now let us travel to the most extreme objects in the cosmos: black holes! Gravity here is so intense that it bends spacetime and traps even light. |
| **09** | 5 | `89.2 – 98.8` | Il confine senza ritorno si chiama orizzonte degli eventi. Attorno brilla un disco di accrescimento di gas incandescente piegato dalla lente gravitazionale! | The point of no return is called the event horizon. Around it glows a fiery accretion disk warped by gravitational lensing! |
| **10** | 6 | `99.6 – 109.2` | E i buchi neri non sono aspirapolvere: se ti trovi a distanza sicura, puoi orbitare normalmente. Al centro della nostra Via Lattea ce n'è uno gigantesco: Sagittarius A star! | And black holes are not vacuum cleaners: from a safe distance, you orbit normally. At the center of our Milky Way sits a supermassive one: Sagittarius A star! |
| **11** | 6 | `109.8 – 120.2` | Ha oltre quattro milioni di volte la massa del Sole ed è stato fotografato per la prima volta! Ora metti in pausa ed esplora liberamente l'universo in 3D! | It holds over four million times the mass of our Sun and has even been photographed! Now pause and explore the universe freely in 3D! |

---

### 1.4 Storyboard Inquadrature, Luci Cinematografiche, Camera & SFX

| Cap. | Tempo base | Inquadratura & Regia (`cameraKeyframes`) | Luci & Atmosfera | Azione 3D & Micro-Animazioni | SFX (`sfxCues`) |
| --- | --- | --- | --- | --- | --- |
| **1. La Via Lattea** | `0–19s` | `0s`: `[0, 14, 24]` → `[0, 0, 0]` (totale dall'alto sulla spirale barrata)<br>`9.5s`: `[11, 5.5, 16]` → `[4.2, 0, 3.8]` (planata verso il **Braccio di Orione**)<br>`18.2s`: `[5.8, 3.2, 7.6]` → `[4.0, 0, 3.5]` | Glow caldo dorato dal nucleo galattico + stelle azzurre ai bracci + nebulosa GLSL indaco. | La spirale galattica di 2.600 stelle ruota lentamente; il marker luminoso **Braccio di Orione** pulsa prima della transizione fluida. | `0.3s chime`<br>`11.0s orbit_hum` |
| **2. Il Sistema Solare** | `19–38s` | `20.2s`: `[0, 12.5, 22]` → `[0, 0, 0]` (rivelazione eliocentrica completa)<br>`29.0s`: `[6.5, 4.2, 11.2]` → `[0, 0, 0]` (glide ravvicinato sul **Sole GLSL**)<br>`37.2s`: `[-5.5, 5.2, 13.5]` → `[0, 0, 0]` | Potente `PointLight` calda dal Sole (`#ffd27d`) che illumina realisticamente il lato diurno dei pianeti + rim light cosmica azzurra (`#38bdf8`). | La galassia sfuma in background mentre il Sistema Solare prende scala; il plasma solare ribolle; tutti gli 8 pianeti orbitano con velocità differenziali deterministiche. | `19.2s transition`<br>`29.0s pulse` |
| **3. Pianeti Rocciosi** | `38–58s` | `39.6s`: `[-4.2, 2.8, 9.2]` → `[0, 0, 0]` (Mercurio + Venere)<br>`46.0s`: `[3.4, 2.4, 7.8]` → `[0, 0, 0]` (dettaglio atmosferico **Venere**)<br>`52.0s`: `[7.2, 3.0, 10.6]` → `[3.2, 0, 2.0]` (focus **Terra + Luna** e **Marte**) | Contrasto termico caldo su Venere/Mercurio, riflessi oceanici azzurri sulla Terra, luce radente ocra su Marte. | I pianeti interni ruotano su sé stessi; le nuvole della Terra scorrono sopra i continenti; la Luna orbita la Terra; badge informativi essenziali (es. `465 °C`, `Acqua liquida`). | `38.4s transition`<br>`45.8s whoosh`<br>`51.6s photon_emit` |
| **4. Giganti & Asteroidi** | `58–79s` | `59.8s`: `[14.5, 6.2, 17.5]` → `[4.5, 0, 0]` (attraversamento **Fascia Asteroidi** verso **Giove**)<br>`66.2s`: `[11.0, 4.0, 14.0]` → `[0, 0, 0]` (focus **Saturno e anelli**)<br>`74.0s`: `[-16.0, 6.8, 19.5]` → `[-2.0, 0, 0]` (carrellata su **Urano 98°** e **Nettuno**) | Luce solare attenuata + rim light ciano-argento sui giganti di ghiaccio e sui bordi degli anelli di Saturno. | **240 asteroidi `InstancedMesh`** orbitano tra Marte e Giove; Giove mostra la Grande Macchia Rossa; Saturno mostra anelli semitrasparenti; Urano ruota con asse inclinato di `98°`. | `58.2s transition`<br>`62.5s nuclear_lock`<br>`69.5s orbit_hum` |
| **5. I Buchi Neri** | `79–99s` | `80.6s`: `[0, 4.6, 15.8]` → `[0, 0, 0]` (reveal frontale del **Buco Nero** e griglia spazio-tempo)<br>`89.5s`: `[8.2, 2.4, 11.4]` → `[0, 0, 0]` (passaggio radente sul **disco di accrescimento**)<br>`97.5s`: `[-6.8, 5.2, 12.2]` → `[0, 0, 0]` (vista obliqua sull'arco di **lente gravitazionale**) | Luce arancio-oro pulsante dal disco di accrescimento (`#ff9e44`) contro il nero assoluto dell'orizzonte degli eventi + getti polari blu-violetti. | La **griglia spazio-tempo** si deforma ad imbuto sotto l'orizzonte degli eventi; il plasma GLSL del disco gira rapidamente; l'arco gravitazionale riflette il retro del disco. | `78.8s transition`<br>`84.0s whoosh`<br>`90.5s nuclear_lock` |
| **6. Sagittarius A\*** | `99–124s` | `101.2s`: `[4.5, 4.2, 15.5]` → `[0, 0, 0]` (stella in orbita sicura attorno al buco nero!)<br>`111.5s`: `[0, 12.5, 22.0]` → `[0, 0, 0]` (pull-back epico: il buco nero torna al **cuore della Via Lattea**!)<br>`124.0s`: `[-12.0, 15.0, 26.0]` → `[0, 0, 0]` | Bagliore cinematografico dorato-indaco che collega la Via Lattea e il nucleo attivo **Sagittarius A\***. | Una **stella luminosa** traccia un'orbita ellittica sicura dimostrando che il buco nero non "risucchia" tutto; nel finale la spirale galattica avvolge il nucleo con grande profondità. | `99.4s transition`<br>`109.5s photon_emit`<br>`119.5s chime` |

---

## FASE 2 — ESITO AUTO-REVISIONE EDITORIALE

Ho revisionato criticamente il piano rispetto a correttezza didattica, ritmo e varietà visiva:

1. **Correttezza didattica & pronuncia vocale:**
   - Verificati tutti i valori chiave: `100.000` anni luce, `100–400` miliardi di stelle, Braccio di Orione, `4,6` miliardi di anni, `99,86%` massa nel Sole, `8` pianeti, effetto serra di Venere, asse inclinato di Urano (`98°`), mito dei "buchi neri aspirapolvere", **Sagittarius A\*** (`>4 milioni` masse solari).
   - **Correzione applicata allo script parlato:** sostituiti simboli e sigle che la voce potrebbe leggere male (`99,86%` → *"novantanove virgola ottantasei percento"*, `Sgr A*` → *"Sagittarius A star"*, `4,6` → *"quattro virgola sei"*) per una dizione cristallina su **Kokoro Sara**.
2. **Ritmo:**
   - Ogni cue è compreso tra ~18 e ~26 parole (~7.5–9.5s di parlato) con chiusura narrativa circolare: si parte dalla **Via Lattea**, si entra nel **Sistema Solare**, si incontrano **pianeti rocciosi e giganti**, si scoprono i **buchi neri** e si torna al cuore della **Via Lattea** con **Sagittarius A\***.
3. **Varietà visiva e prestazioni:**
   - **18 camera keyframes** distinti che alternano totali galattici, sorvoli interni al Sistema Solare, close-up su pianeti/anelli, orbite oblique sul disco di accrescimento e pull-back epico finale.
   - Transizione pulita tra i 3 macro-ambienti (`Via Lattea` → `Sistema Solare` → `Buco Nero` → `Nucleo Galattico`) con dissolvenze di scala morbide (`smoothWindow`) per non sovrapporre mai gli elementi e mantenere la scena leggerissima (`Points` + `InstancedMesh` per la fascia asteroidi).
   - **Zero personaggi umani in codice.**

**Stato del Piano:** ✅ Fasi 1 e 2 completate e revisionate. Pronto per la **Fase 3 (Costruzione 3D + Audio solo Kokoro Sara + Sync + `catalog.json`)** previa conferma.
