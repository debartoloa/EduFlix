# AGENTS.md — EduFlix Workspace Rules

> **Per creare una nuova lezione 3D**, leggi **SOLO**:
> 1. `LESSON_SPEC.md` (segui rigorosamente la **Pipeline a 4 Fasi**: Piano e Storyboard `lessons/<slug>_plan.md` → Auto-revisione → Costruzione 3D senza personaggi umani complessi → Polish mirato)
> 2. `PEDAGOGY.md` (base didattica scientifica: Regole Universali, Profili per Età e Profili per Macro-Area, da applicare in Fase 1 e verificare in Fase 2)
> 3. `lessons/_template.js`
> 4. `catalog.json`
>
> **Non esplorare né modificare** `js/app.js`, `css/style.css`, `index.html`, `sw.js` o le altre lezioni esistenti, a meno che non sia esplicitamente richiesto per risolvere un bug.
> **NON incrementare `APP_VERSION` e NON modificare `sw.js`** quando aggiungi o aggiorni solo una lezione: aggiorna solo `catalog.json` (`updatedAt` / `contentVersion`).

## Template Prompt & Direzione Artistica (Nuove Lezioni 3D)

Ogni volta che l'utente chiede di creare una nuova lezione 3D (anche con un comando breve come *"crea una lezione su X per Y anni"*), applica **sempre automaticamente** questo prompt standard e la relativa direzione artistica:

> Crea una nuova lezione 3D su `[argomento]` adatta a `[fascia d'età]`. Leggi solo `LESSON_SPEC.md`, `PEDAGOGY.md`, `lessons/_template.js` e `catalog.json`, poi aggiungi il nuovo file in `lessons/` e registralo nel catalogo.
>
> **Direzione artistica (stile videogioco 3D, non scolastico minimalista):** Non creare un oggetto isolato su uno sfondo piatto o geometrie primitive spoglie. Costruisci un vero ambiente 3D immersivo curato come un gioco o un documentario in CGI:
> - **Ambientazione e atmosfera:** scena viva e contestualizzata (profondità, particelle fluttuanti nell'aria, nebbia leggera o bagliore di sfondo che dia tridimensionalità).
> - **Materiali e dettagli:** texture procedurali, trasparenze, riflessi metallici/vetrosi o superfici organiche credibili, evitando colori piatti da cartone animato.
> - **Luci cinematografiche:** illuminazione a più punti (luce chiave, luce di contorno/rim light per staccare i volumi e luci d'accento colorate sugli elementi attivi) con ombre morbide.
> - **Regia e animazioni:** movimenti di camera fluidi con passaggi ravvicinati sui dettagli spiegati, transizioni morbide e continue micro-animazioni anche sugli elementi secondari per tenere viva la scena.
