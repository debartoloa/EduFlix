# EduFlix — Base Didattica Scientifica (`PEDAGOGY.md`)

> **Uso automatico:** leggi questo file in **Fase 1 (Piano e Storyboard)** prima di progettare `lessons/<slug>_plan.md` e verifica ogni punto nella checklist di **Fase 2 (Auto-revisione)** in `LESSON_SPEC.md` prima di scrivere codice 3D.

Questo documento traduce in regole operative i principi della **Teoria Cognitiva dell'Apprendimento Multimediale** (Mayer), della **Codifica Doppia** (Paivio), del **Retrieval Practice** e del modello **Concreto → Visivo → Simbolico** per tutte le lezioni 3D di EduFlix.

---

## 1. Regole Universali (sempre attive)

Ogni lezione, indipendentemente da età e materia, deve rispettare **tutte** queste regole:

1. **Dual Coding (Codifica Doppia):**
   - La **voce** spiega il ragionamento; il **3D** mostra il fenomeno o il meccanismo in azione (non ripetere a parole ciò che è già ovvio, né usare il 3D come sfondo passivo).
   - Le etichette testuali nella scena 3D devono essere essenziali: **massimo 1–3 parole** (niente paragrafi o muri di testo nel 3D).
2. **Signaling (Segnalazione sincronizzata):**
   - Ogni volta che la voce nomina un elemento chiave, la scena deve evidenziarlo in sincronia (luce d'accento, glow, pulsazione, zoom camera, freccia o cambio colore mirato).
3. **Coerenza (Controllo del Carico Cognitivo):**
   - Ambiente 3D ricco e immersivo, ma **zero elementi decorativi che distraggono dal concetto** spiegato in quel momento. Ogni oggetto visibile deve avere un ruolo contestuale o didattico.
4. **Segmentazione:**
   - Organizza la lezione in **micro-capitoli** chiari e progressivi (un'idea centrale per capitolo), con **durata massima assoluta di 6 minuti** (calibrata sul profilo d'età sotto).
5. **Tono conversazionale:**
   - Parla in **seconda persona singolare (`"tu"`)**, con voce viva, chiara e coinvolgente da docente/divulgatore (es. *"Osserva cosa succede se..."*, *"Prova a indovinare..."*), evitando tono burocratico o da enciclopedia.
6. **Active Recall (Richiamo Attivo):**
   - Inserisci **almeno 1–2 domande o mini-sfide** durante la lezione.
   - Dopo la domanda, lascia una **pausa reale di ~3 secondi** (con attesa visiva/tensione animata nel 3D prima della rivelazione) così lo studente può formulare mentalmente la risposta prima di sentirla e vederla confermata.

---

## 2. Profili per Fascia d'Età

Scegli **un solo profilo** coerente con il target della lezione e dichiaralo in testa a `lessons/<slug>_plan.md`:

| Fascia d'età | Durata target | Approccio didattico e ritmo |
| --- | --- | --- |
| **6–10 anni** *(Primaria)* | **1,5 – 2,5 min** | **Metafore concrete e tangibili** (oggetti fisici, ingranaggi, scatole, percorsi), **un concetto alla volta**, ritmo calmo e rassicurante, **sfida finale gamificata** (es. apri lo scrigno / supera il test finale). |
| **11–13 anni** *(Medie)* | **2,5 – 4 min** | Approccio esplorativo **"Cosa succede se...?"**, **sezioni / viste a raggi X** per guardare dentro i meccanismi, **confronto diretto tra regola ed errore comune** (*misconception*) per fissare il concetto. |
| **14–19 anni** *(Superiori)* | **4 – 6 min** | **Modelli rigorosi** con terminologia disciplinare precisa, **variabili e formule sincronizzate** con ciò che cambia nel 3D, **casi limite** e **applicazioni reali** nel mondo tecnico/scientifico/professionale. |

---

## 3. Profili per Macro-Area Disciplinare

Scegli il profilo corrispondente alla materia e applicalo alla regia 3D e allo script:

### 3.1 Scienze / Fisica / Biologia / Chimica
- **Zoom `macro → micro`** (dal fenomeno osservabile alla struttura interna invisibile).
- **Sezioni trasparenti / esplosi 3D** per mostrare strati, organi, particelle o campi.
- **Simulazioni causa-effetto:** cambia una variabile o una condizione e mostra subito la reazione fisica/chimica/biologica nel modello.

### 3.2 Matematica / Geometria
- **Metodo Concreto → Visivo → Simbolico (CPA):**
  1. Prima un oggetto/situazione 3D concreta e intuitiva.
  2. Poi la **trasformazione geometrica/visiva** in 3D (es. scomposizione di volumi, rotazioni, bilance, vettori).
  3. Infine la **formula simbolica *color-coded***, dove ogni colore della formula corrisponde esattamente alla parte colorata nel 3D.

### 3.3 Italiano / Grammatica / Lingue
- **Metafore meccaniche o fisiche** per rendere visibili concetti astratti (chiavi e serrature, ponti, ingranaggi, binari, capsule).
- **Contrasto visivo netto `Regola vs Eccezione`** (colori, forme o comportamenti opposti in scena per distinguere subito casi standard, trappole ortografiche ed eccezioni).

### 3.4 Storia / Geografia / Civica
- **Mappe 3D, rilievi, rotte e strati temporali** (stratigrafia, evoluzione di confini, flussi commerciali/migratori, architetture nel tempo).
- **Catene `Causa → Conseguenza`** visivamente collegate: **mai liste nude di date** o nozioni isolate senza nesso causale.
