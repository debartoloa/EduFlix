/**
 * EduFlix 3D Lesson: L'Officina delle Espressioni — Parentesi, Potenze e Frazioni
 * Target: Scuola Media Inferiore (11–13 anni) • Matematica
 * Pedagogy: PEDAGOGY.md (CPA Concreto->Visivo->Simbolico color-coded, Dual Coding,
 *           Signaling, X-Ray Matrioska, Misconceptions, 2x Active Recall 3.4s pauses)
 */

export const manifest = {
  id: 'espressioni',
  title: "L'Officina delle Espressioni: Parentesi, Potenze e Frazioni",
  titleEn: 'The Expression Workshop: Brackets, Powers & Fractions',
  durationSec: 196,
  chapters: [
    { id: 'precedenze', startSec: 0, title: 'Precedenze', titleEn: 'Order of Operations' },
    { id: 'parentesi', startSec: 36, title: 'Parentesi () [] {}', titleEn: 'Nested Brackets' },
    { id: 'potenze', startSec: 78, title: 'Potenze e Proprietà', titleEn: 'Powers & Rules' },
    { id: 'notazione-scientifica', startSec: 118, title: 'Notazione Scientifica', titleEn: 'Scientific Notation' },
    { id: 'frazioni-decimali', startSec: 134, title: 'Frazioni e Decimali', titleEn: 'Fractions & Decimals' },
    { id: 'sfida-finale', startSec: 166, title: 'Sfida Finale', titleEn: 'Final Challenge' },
  ],
  subtitles: [
    // Ch 1: Precedenze + Active Recall #1
    {
      startSec: 0.4,
      endSec: 8.8,
      it: "Benvenuto nell'Officina delle Espressioni! Un'espressione aritmetica è come un meccanismo di precisione: l'ordine con cui azioni ogni pezzo cambia tutto.",
      en: 'Welcome to the Expression Workshop! An arithmetic expression is like a precision mechanism: the order in which you trigger each piece changes everything.',
    },
    {
      startSec: 9.4,
      endSec: 18.0,
      pauseAfterSec: 3.4,
      it: 'Facciamo subito una prova! Guarda sul banco: due più tre per quattro. Fermati tre secondi e calcola a mente il risultato...',
      en: 'Let us test this right away! Look at the bench: two plus three times four. Pause for three seconds and compute the answer in your head...',
    },
    {
      startSec: 21.4,
      endSec: 29.2,
      it: 'Hai pensato venti? Ecco cosa succede se sommi subito due più tre: il meccanismo va in blocco! Moltiplicazioni e divisioni hanno sempre la precedenza su somme e sottrazioni.',
      en: 'Did you think twenty? Watch what happens if you add two plus three first: the mechanism jams! Multiplication and division always come before addition and subtraction.',
    },
    {
      startSec: 29.8,
      endSec: 35.4,
      it: 'Quindi risolvi prima tre per quattro, che fa dodici, e solo dopo aggiungi due: il risultato esatto è quattordici!',
      en: 'So you solve three times four first, giving twelve, and only then add two: the exact answer is fourteen!',
    },
    // Ch 2: Parentesi a Matrioska
    {
      startSec: 36.6,
      endSec: 45.2,
      it: "Ma cosa succede se vuoi cambiare l'ordine delle operazioni? Entrano in gioco le parentesi: tre gusci trasparenti annidati come una matrioska, uno dentro l'altro!",
      en: 'But what if you want to change the order of operations? Enter brackets: three transparent shells nested like a Russian doll, one inside another!',
    },
    {
      startSec: 45.8,
      endSec: 54.6,
      it: 'Guardiamo dentro con i raggi X questa espressione. Si parte sempre dal cuore più interno: le parentesi tonde ciano! Quattro più due fa sei, e il guscio si apre rilasciando il valore.',
      en: 'Let us X-ray this expression. Always start from the innermost core: the cyan round brackets! Four plus two makes six, and the shell opens to release the value.',
    },
    {
      startSec: 55.2,
      endSec: 64.2,
      it: 'Ora il sei entra nello strato successivo: le parentesi quadre ambra. Tre più sei fa nove! Anche la gabbia quadra si schiude e lascia passare il nuovo numero.',
      en: 'Now six enters the next layer: the amber square brackets. Three plus six makes nine! The square cage opens too and passes the new number forward.',
    },
    {
      startSec: 64.8,
      endSec: 77.2,
      it: "Infine risolvi le parentesi graffe smeraldo: dieci meno nove fa uno! Liberato l'ultimo guscio, completi l'operazione rimasta fuori: due per uno, uguale a due. Ordinato, no?",
      en: 'Finally solve the emerald curly braces: ten minus nine equals one! Once the last shell opens, finish what is outside: two times one equals two. Neat, right?',
    },
    // Ch 3: Potenze e Proprietà
    {
      startSec: 78.6,
      endSec: 87.6,
      it: 'Ora aggiungiamo le potenze, come due alla terza! Nelle espressioni le potenze hanno una priorità ancora più alta: si risolvono subito prima di moltiplicazioni e divisioni.',
      en: 'Now let us add powers, like two cubed! In expressions, powers have even higher priority: you evaluate them right before multiplication and division.',
    },
    {
      startSec: 88.2,
      endSec: 97.6,
      it: 'Il trucco da veri matematici è usare le loro proprietà per evitare conti enormi! Nel prodotto con la stessa base sommi gli esponenti: due alla terza per due alla seconda diventa due alla quinta!',
      en: 'The real math trick is using their rules to avoid huge calculations! When multiplying with the same base, add the exponents: two cubed times two squared becomes two to the fifth!',
    },
    {
      startSec: 98.2,
      endSec: 107.4,
      it: 'Nel quoziente con la stessa base invece gli esponenti si sottraggono: due alla quinta diviso due alla terza elimina tre piani e lascia due alla seconda, cioè quattro!',
      en: 'In division with the same base, exponents subtract instead: two to the fifth divided by two cubed cancels three layers, leaving two squared, which is four!',
    },
    {
      startSec: 108.0,
      endSec: 117.2,
      it: 'E con la potenza di potenza moltiplichi gli esponenti: due alla terza, tutto alla seconda, fa due alla sesta! Diviso per due alla quarta, si semplifica in un lampo a due alla seconda: quattro!',
      en: 'And for a power of a power you multiply the exponents: two cubed, all squared, makes two to the sixth! Divided by two to the fourth, it simplifies in a flash to two squared: four!',
    },
    // Ch 4: Notazione Scientifica
    {
      startSec: 118.6,
      endSec: 133.2,
      it: "A cosa serve padroneggiare queste regole? Immagina la distanza tra la Terra e il Sole: centocinquanta milioni di chilometri! Con le potenze di dieci diventa uno virgola cinque per dieci all'ottava: è la notazione scientifica usata da fisici e astronomi!",
      en: 'Why master these rules? Imagine the distance from Earth to the Sun: one hundred fifty million kilometers! With powers of ten it becomes one point five times ten to the eighth: that is the scientific notation used by physicists and astronomers!',
    },
    // Ch 5: Frazioni, Decimali e m.c.m.
    {
      startSec: 134.6,
      endSec: 143.6,
      it: 'E quando in una parentesi trovi insieme numeri decimali finiti e frazioni, come zero virgola cinque più un quarto? Prima parla la stessa lingua: trasforma zero virgola cinque in cinque decimi, cioè un mezzo!',
      en: 'What when a bracket mixes terminating decimals and fractions, like zero point five plus one fourth? First speak the same language: convert zero point five into five tenths, or one half!',
    },
    {
      startSec: 144.2,
      endSec: 154.0,
      it: "Attenzione all'errore più frequente! Cosa succede se sommi uno più uno sopra e due più quattro sotto? Ottieni due sesti, che è più piccolo di un mezzo: fisicamente impossibile!",
      en: 'Watch out for the most common mistake! What happens if you add one plus one on top and two plus four below? You get two sixths, which is smaller than one half: physically impossible!',
    },
    {
      startSec: 154.6,
      endSec: 165.4,
      it: 'Per sommare frazioni serve lo stesso denominatore con il minimo comune multiplo: qui è quattro! Un mezzo si divide in due quarti, più un quarto fa tre quarti. Moltiplicato per quattro terzi si semplifica a croce e dà uno!',
      en: 'To add fractions you need a common denominator using the least common multiple: here it is four! One half splits into two fourths, plus one fourth makes three fourths. Times four thirds, it cross-cancels to one!',
    },
    // Ch 6: Sfida Finale Active Recall #2 + Riepilogo
    {
      startSec: 166.6,
      endSec: 174.4,
      pauseAfterSec: 3.4,
      it: "Ultima sfida per te, unendo tutto! Quanto fa zero virgola cinque per due alla terza? Hai tre secondi per applicare l'ordine giusto...",
      en: 'One last challenge for you, combining everything! What is zero point five times two cubed? You have three seconds to apply the right order...',
    },
    {
      startSec: 177.8,
      endSec: 187.4,
      it: 'Tempo scaduto! Prima la potenza: due alla terza fa otto; poi zero virgola cinque è un mezzo, e la metà di otto è quattro! Se moltiplicavi prima ottenevi uno, sbagliando priorità.',
      en: 'Time is up! Power first: two cubed is eight; then zero point five is one half, and half of eight is four! Multiplying first would give one, breaking priority.',
    },
    {
      startSec: 188.0,
      endSec: 195.4,
      it: "Ricorda sempre la scaletta: parentesi dall'interno all'esterno, potenze, per e diviso, più e meno. Ora metti in pausa ed esplora l'Officina in 3D!",
      en: 'Always remember the ladder: brackets from inside out, powers, times and divide, plus and minus. Now pause and explore the 3D Workshop!',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.42 },
    { atSec: 18.1, type: 'pulse', gain: 0.32 },
    { atSec: 19.2, type: 'pulse', gain: 0.35 },
    { atSec: 20.3, type: 'pulse', gain: 0.38 },
    { atSec: 21.5, type: 'nuclear_lock', gain: 0.46 },
    { atSec: 30.5, type: 'photon_emit', gain: 0.48 },
    { atSec: 36.2, type: 'transition', gain: 0.46 },
    { atSec: 49.0, type: 'photon_emit', gain: 0.44 },
    { atSec: 59.5, type: 'photon_emit', gain: 0.44 },
    { atSec: 70.0, type: 'nuclear_lock', gain: 0.45 },
    { atSec: 74.5, type: 'chime', gain: 0.42 },
    { atSec: 78.2, type: 'transition', gain: 0.46 },
    { atSec: 92.0, type: 'nuclear_lock', gain: 0.45 },
    { atSec: 102.0, type: 'whoosh', duration: 0.85, gain: 0.44 },
    { atSec: 111.5, type: 'photon_emit', gain: 0.46 },
    { atSec: 118.2, type: 'orbit_hum', gain: 0.42 },
    { atSec: 126.0, type: 'photon_emit', gain: 0.45 },
    { atSec: 134.2, type: 'transition', gain: 0.46 },
    { atSec: 147.0, type: 'nuclear_lock', gain: 0.48 },
    { atSec: 157.5, type: 'whoosh', duration: 0.8, gain: 0.44 },
    { atSec: 162.8, type: 'photon_emit', gain: 0.48 },
    { atSec: 166.2, type: 'transition', gain: 0.46 },
    { atSec: 174.5, type: 'pulse', gain: 0.32 },
    { atSec: 175.6, type: 'pulse', gain: 0.35 },
    { atSec: 176.7, type: 'pulse', gain: 0.38 },
    { atSec: 178.0, type: 'photon_emit', gain: 0.5 },
    { atSec: 193.5, type: 'chime', gain: 0.44 },
  ],
  cameraKeyframes: [
    // Ch 1: Precedenze
    { atSec: 0.0, position: [0, 6.2, 14.5], target: [0, 1.0, 0] },
    { atSec: 9.5, position: [0.4, 3.6, 8.8], target: [0, 1.2, 0] },
    { atSec: 21.6, position: [-3.2, 3.2, 7.6], target: [-1.5, 1.2, 0] },
    { atSec: 30.0, position: [2.8, 3.0, 7.4], target: [1.1, 1.2, 0] },
    // Ch 2: Parentesi a Matrioska
    { atSec: 36.5, position: [0, 4.8, 12.2], target: [0, 2.0, 0] },
    { atSec: 46.5, position: [1.8, 2.6, 5.6], target: [0, 2.0, 0] },
    { atSec: 56.0, position: [-3.6, 3.2, 7.0], target: [0, 2.0, 0] },
    { atSec: 66.0, position: [4.2, 3.6, 8.8], target: [0, 2.0, 0] },
    // Ch 3: Potenze e Proprietà
    { atSec: 78.6, position: [0, 4.4, 11.4], target: [0, 2.1, 0] },
    { atSec: 89.0, position: [-4.2, 3.5, 7.8], target: [0, 2.2, 0] },
    { atSec: 99.0, position: [4.2, 3.8, 7.8], target: [0, 2.0, 0] },
    { atSec: 109.0, position: [0, 3.4, 8.8], target: [0, 2.2, 0] },
    // Ch 4: Notazione Scientifica
    { atSec: 118.6, position: [-5.2, 4.2, 10.6], target: [0, 2.4, 0] },
    { atSec: 127.0, position: [3.2, 2.9, 8.4], target: [0, 2.4, 0] },
    // Ch 5: Frazioni, Decimali e m.c.m.
    { atSec: 134.8, position: [0, 5.4, 9.6], target: [0, 1.1, 0] },
    { atSec: 145.0, position: [-3.6, 4.6, 6.8], target: [-1.4, 1.1, 0] },
    { atSec: 155.5, position: [2.6, 4.8, 7.2], target: [0.3, 1.1, 0] },
    // Ch 6: Sfida Finale + Scaletta
    { atSec: 166.8, position: [0, 3.8, 9.8], target: [0, 1.6, 0] },
    { atSec: 178.0, position: [3.0, 3.2, 7.4], target: [0, 1.6, 0] },
    { atSec: 188.5, position: [-5.8, 5.4, 13.4], target: [0, 1.8, 0] },
    { atSec: 196.0, position: [0, 5.2, 13.6], target: [0, 1.8, 0] },
  ],
  audioTracks: [
    {
      id: 'neural-it-sara',
      lang: 'it',
      label: 'Sara (Kokoro IT • Maestra)',
      files: Array.from(
        { length: 19 },
        (_, i) => `./lessons/audio/espressioni/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-nicola',
      lang: 'it',
      label: 'Nicola (Kokoro IT • Maestro)',
      files: Array.from(
        { length: 19 },
        (_, i) => `./lessons/audio/espressioni/it/william/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
  ],
};

// ===========================================================================
// Deterministic Math & Easing Helpers
// ===========================================================================
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function smoothWindow(t, a, b, c, d) {
  if (t <= a || t >= d) return 0;
  if (t < b) return easeOutCubic((t - a) / Math.max(0.001, b - a));
  if (t > c) return 1 - easeOutCubic((t - c) / Math.max(0.001, d - c));
  return 1;
}

// ===========================================================================
// Procedural Textures (Brushed Slate Optical Bench, Glow, Crisp 1-3 Word Badges)
// ===========================================================================
function makeOpticalBenchTextures(THREE) {
  const size = 512;
  const colC = document.createElement('canvas');
  colC.width = size;
  colC.height = size;
  const ctx = colC.getContext('2d');

  // Deep dark slate base
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, size, size);

  // Brushed horizontal slate grain
  for (let i = 0; i < 900; i += 1) {
    const x = hash(i * 2.7) * size;
    const y = hash(i * 5.3) * size;
    const w = 18 + hash(i * 9.1) * 70;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(148,163,184,0.035)' : 'rgba(2,6,23,0.06)';
    ctx.fillRect(x, y, w, 1.5);
  }

  // Precision millimeter grid lines (subtle cyan-brass)
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.11)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let p = 0; p <= size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Major brass calibration lines
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.24)';
  ctx.lineWidth = 2;
  for (let p = 0; p <= size; p += 128) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Crosshair ticks at major intersections
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 2;
  for (let x = 128; x < size; x += 128) {
    for (let y = 128; y < size; y += 128) {
      ctx.beginPath();
      ctx.moveTo(x - 10, y);
      ctx.lineTo(x + 10, y);
      ctx.moveTo(x, y - 10);
      ctx.lineTo(x, y + 10);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);

  // Matching roughness map (matte slate, shinier brass lines)
  const roughC = document.createElement('canvas');
  roughC.width = 256;
  roughC.height = 256;
  const rctx = roughC.getContext('2d');
  rctx.fillStyle = '#c8c8c8';
  rctx.fillRect(0, 0, 256, 256);
  rctx.strokeStyle = '#555555';
  rctx.lineWidth = 2;
  for (let p = 0; p <= 256; p += 64) {
    rctx.beginPath();
    rctx.moveTo(p, 0);
    rctx.lineTo(p, 256);
    rctx.stroke();
    rctx.beginPath();
    rctx.moveTo(0, p);
    rctx.lineTo(256, p);
    rctx.stroke();
  }
  const roughnessMap = new THREE.CanvasTexture(roughC);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 2);

  return { map, roughnessMap };
}

function makeGlowTex(THREE, inner, mid, outer) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, inner);
  g.addColorStop(0.4, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBadgeTex(THREE, text, border = '#38bdf8', bg = 'rgba(10, 16, 34, 0.9)') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  ctx.beginPath();
  ctx.roundRect(14, 14, c.width - 28, c.height - 28, 28);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  const fontSize = text.length > 14 ? 44 : text.length > 10 ? 52 : 60;
  ctx.font = `800 ${fontSize}px Montserrat, "Segoe UI", sans-serif`;
  ctx.fillText(text, c.width / 2, c.height / 2 + 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeValueOrbTex(THREE, label, coreCol = '#38bdf8') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 118);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.32, coreCol);
  g.addColorStop(0.75, 'rgba(15, 23, 42, 0.85)');
  g.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8, 14, 30, 0.82)';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = coreCol;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 108px Montserrat, "Segoe UI", sans-serif';
  ctx.fillText(label, 128, 134);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMiniEarthTex(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0c4a8a';
  ctx.fillRect(0, 0, 256, 128);
  const blobs = [
    [60, 48, 32, 18, '#228b4d'],
    [135, 58, 38, 22, '#2ea15a'],
    [195, 76, 28, 16, '#c29b58'],
    [95, 92, 22, 14, '#2d9354'],
  ];
  blobs.forEach(([x, y, rx, ry, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = 'rgba(240,249,255,0.85)';
  ctx.fillRect(0, 0, 256, 9);
  ctx.fillRect(0, 119, 256, 9);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ===========================================================================
// 3D Lesson Factory — L'Officina delle Espressioni
// ===========================================================================
export function createLesson({ THREE, scene }) {
  const root = new THREE.Group();
  const geos = [];
  const mats = [];
  const texs = [];

  const trackGeo = (g) => {
    geos.push(g);
    return g;
  };
  const trackMat = (m) => {
    mats.push(m);
    return m;
  };
  const trackTex = (tx) => {
    texs.push(tx);
    return tx;
  };

  const makeSprite = (text, border, scaleW = 3.2, bg) => {
    const sp = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: trackTex(makeBadgeTex(THREE, text, border, bg)), transparent: true }))
    );
    sp.scale.set(scaleW, scaleW * 0.25, 1);
    return sp;
  };

  const makeOrbBadge = (label, color, scale = 1.15) => {
    const sp = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: trackTex(makeValueOrbTex(THREE, label, color)), transparent: true }))
    );
    sp.scale.set(scale, scale, 1);
    return sp;
  };

  const makeCountdownRing = (radius = 1.18, segments = 24) => {
    const grp = new THREE.Group();
    const segs = [];
    const segGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.28, 0.08));
    for (let i = 0; i < segments; i += 1) {
      const ang = Math.PI * 0.5 - (i / segments) * Math.PI * 2;
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#1e293b',
          emissive: '#38bdf8',
          emissiveIntensity: 0.1,
          roughness: 0.3,
          metalness: 0.4,
        })
      );
      const m = new THREE.Mesh(segGeo, mat);
      m.position.set(Math.cos(ang) * radius, Math.sin(ang) * radius, 0);
      m.rotation.z = ang - Math.PI * 0.5;
      grp.add(m);
      segs.push(mat);
    }
    const lbl = makeSprite('3 s • Pensa!', '#38bdf8', 2.4);
    lbl.position.set(0, 0, 0.1);
    grp.add(lbl);
    return { grp, segs };
  };

  let prevBackground = null;
  let prevFog = null;

  // Environment handles
  let skyMat = null;
  let dustPoints = null;
  let accentLight = null;
  let glowTex = null;

  // Ch 1: Precedence Rail (2 + 3 x 4)
  let ch1Group = null;
  let ch1BlueCubes = [];
  let ch1AmberCubes = [];
  let ch1Countdown = null;
  let ch1ErrGroup = null;
  let ch1ErrBars = null;
  let ch1OkOrb = null;
  let ch1LblExpr = null;
  let ch1LblRule = null;
  let ch1LblOk = null;

  // Ch 2: X-Ray Matrioska Tower 2 x { 10 - [ 3 + (4 + 2) ] }
  let ch2Group = null;
  let matrioskaRig = null;
  let innerHemiTop = null;
  let innerHemiBot = null;
  let innerWire = null;
  let midPanels = [];
  let midWire = null;
  let outerStaves = [];
  let outerRings = [];
  let gearRing = null;
  let coreBadges = {};
  let ch2StepLabels = {};

  // Ch 3: Violet Exponential Towers
  let ch3Group = null;
  let powTowerA = [];
  let powTowerB = [];
  let powLaserRing = null;
  let powLabels = {};

  // Ch 4: Scientific Notation Holographic Bridge
  let ch4Group = null;
  let sciRings = [];
  let sciSun = null;
  let sciEarth = null;
  let sciLblShort = null;

  // Ch 5: Crystal Fraction Disc Table (0,5 + 1/4) x 4/3 = 1
  let ch5Group = null;
  let fracDecimalCard = null;
  let fracHalfLeft = null;
  let fracHalfRight = null;
  let fracQuarter = null;
  let fracWrong26 = null;
  let fracWrongBars = null;
  let fracCutterBeam = null;
  let fracFullUnit = null;
  let fracLabels = {};

  // Ch 6: Final Active Recall #2 (0,5 x 2^3) + Priority Ladder
  let ch6Group = null;
  let ch6ChallengeGroup = null;
  let ch6Tower = [];
  let ch6EightOrbs = [];
  let ch6HalfBlade = null;
  let ch6Countdown = null;
  let ch6ErrOne = null;
  let ch6OkFour = null;
  let ch6LblPower = null;
  let ch6LblResult = null;
  let ladderGroup = null;
  let ladderTiers = [];

  // Color constants (matching PEDAGOGY.md color-coded CPA system)
  const COL = {
    cyan: new THREE.Color('#38bdf8'),
    amber: new THREE.Color('#f59e0b'),
    emerald: new THREE.Color('#10b981'),
    violet: new THREE.Color('#a855f7'),
    coral: new THREE.Color('#f43f5e'),
  };

  function init() {
    prevBackground = scene.background;
    prevFog = scene.fog;

    scene.background = new THREE.Color('#070d1c');
    scene.fog = new THREE.FogExp2('#070d1c', 0.02);

    // -----------------------------------------------------------------------
    // 0. Studio Sky Dome + Floating Luminous Dust + Multi-Point Lighting
    // -----------------------------------------------------------------------
    skyMat = trackMat(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vDir;
          void main() {
            float y = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
            vec3 low = vec3(0.025, 0.045, 0.11);
            vec3 mid = vec3(0.055, 0.095, 0.21);
            vec3 zenith = vec3(0.02, 0.03, 0.085);
            vec3 col = mix(low, mid, smoothstep(0.18, 0.58, y));
            col = mix(col, zenith, smoothstep(0.58, 0.96, y));
            float wave = sin(vDir.x * 3.0 + uTime * 0.15) * cos(vDir.z * 2.5 - uTime * 0.12);
            col += vec3(0.04, 0.09, 0.16) * max(0.0, wave) * (1.0 - abs(vDir.y));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    root.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(72, 28, 20)), skyMat));

    glowTex = trackTex(makeGlowTex(THREE, 'rgba(255,255,255,0.95)', 'rgba(125,211,252,0.45)', 'rgba(56,189,248,0)'));

    const dustCount = 180;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (hash(i * 3.7) - 0.5) * 28;
      dustPos[i * 3 + 1] = 0.6 + hash(i * 5.9) * 11;
      dustPos[i * 3 + 2] = (hash(i * 8.3) - 0.5) * 22;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustPoints = new THREE.Points(
      dustGeo,
      trackMat(
        new THREE.PointsMaterial({
          map: glowTex,
          size: 0.24,
          color: '#bae6fd',
          transparent: true,
          opacity: 0.58,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    root.add(dustPoints);

    // Multi-point CGI lighting
    root.add(new THREE.HemisphereLight('#93c5fd', '#1e1b4b', 0.65));
    const keyLight = new THREE.DirectionalLight('#fff5e0', 2.2);
    keyLight.position.set(8, 13, 9);
    root.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 1.15);
    rimLight.position.set(-10, 7, -9);
    root.add(rimLight);

    accentLight = new THREE.PointLight('#38bdf8', 2.8, 18, 1.3);
    accentLight.position.set(0, 3.6, 2.5);
    root.add(accentLight);

    // -----------------------------------------------------------------------
    // 1. Optical Precision Workshop Bench (Slate + Engraved Grid + Brass Rails)
    // -----------------------------------------------------------------------
    const benchTex = makeOpticalBenchTextures(THREE);
    trackTex(benchTex.map);
    trackTex(benchTex.roughnessMap);

    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: '#d4a34a', metalness: 0.82, roughness: 0.26 }));
    const darkSteelMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.38 }));

    const benchTop = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(18.5, 0.48, 10.6)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: benchTex.map,
          roughnessMap: benchTex.roughnessMap,
          roughness: 0.68,
          metalness: 0.22,
        })
      )
    );
    benchTop.position.y = -0.24;
    root.add(benchTop);

    // Brass border strips & precision calibration rails
    const frontRim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(18.7, 0.14, 0.18)), brassMat);
    frontRim.position.set(0, 0.02, 5.34);
    const backRim = frontRim.clone();
    backRim.position.z = -5.34;
    root.add(frontRim, backRim);

    const railGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 16.4, 16));
    railGeo.rotateZ(Math.PI * 0.5);
    const railF = new THREE.Mesh(railGeo, brassMat);
    railF.position.set(0, 0.07, 2.2);
    const railB = new THREE.Mesh(railGeo, brassMat);
    railB.position.set(0, 0.07, -2.2);
    root.add(railF, railB);

    // 4 architectural workshop light columns in the background for CGI depth
    const pillarGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.38, 11, 16));
    const stripGeo = trackGeo(new THREE.BoxGeometry(0.08, 7.5, 0.08));
    const stripMat = trackMat(new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.42 }));
    [
      [-9.5, -7.2],
      [-3.5, -8.5],
      [3.5, -8.5],
      [9.5, -7.2],
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(pillarGeo, darkSteelMat);
      p.position.set(px, 4.5, pz);
      const s = new THREE.Mesh(stripGeo, stripMat);
      s.position.set(px, 4.5, pz + 0.36);
      root.add(p, s);
    });

    // Central brass optical pedestal ring
    const pedestal = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.65, 2.9, 0.16, 48)), darkSteelMat);
    pedestal.position.y = 0.08;
    const pedRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.68, 0.05, 12, 64)), brassMat);
    pedRing.rotation.x = Math.PI * 0.5;
    pedRing.position.y = 0.16;
    root.add(pedestal, pedRing);

    // -----------------------------------------------------------------------
    // 2. CHAPTER 1: Precedenze (2 + 3 x 4) + Active Recall #1
    // -----------------------------------------------------------------------
    ch1Group = new THREE.Group();

    const unitCubeGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.42));
    const blueCubeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.2,
      })
    );
    const amberCubeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        emissive: '#b45309',
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.2,
      })
    );

    // 2 blue unit cubes on the left
    for (let i = 0; i < 2; i += 1) {
      const m = new THREE.Mesh(unitCubeGeo, blueCubeMat);
      m.position.set(-3.1 + i * 0.56, 0.45, 0);
      ch1Group.add(m);
      ch1BlueCubes.push(m);
    }

    // 12 amber unit cubes (3 rows x 4 cols) on the right
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const m = new THREE.Mesh(unitCubeGeo, amberCubeMat);
        m.position.set(0.4 + col * 0.54, 0.45 + row * 0.54, 0);
        ch1Group.add(m);
        ch1AmberCubes.push({ mesh: m, row, col });
      }
    }

    // Active Recall #1 Countdown Ring
    ch1Countdown = makeCountdownRing(1.05, 24);
    ch1Countdown.grp.position.set(0, 2.75, 0.6);
    ch1Countdown.grp.visible = false;
    ch1Group.add(ch1Countdown.grp);

    // Misconception coral portal (ERRORE: 20) with slamming X bars
    ch1ErrGroup = new THREE.Group();
    ch1ErrGroup.position.set(-2.6, 2.15, 0);
    const errLbl = makeSprite('ERRORE: 20', '#f43f5e', 2.8, 'rgba(56, 12, 24, 0.92)');
    ch1ErrGroup.add(errLbl);
    ch1ErrBars = new THREE.Group();
    const xBarMat = trackMat(new THREE.MeshStandardMaterial({ color: '#f43f5e', emissive: '#e11d48', emissiveIntensity: 0.85 }));
    const xBarGeo = trackGeo(new THREE.BoxGeometry(2.3, 0.14, 0.12));
    const xb1 = new THREE.Mesh(xBarGeo, xBarMat);
    xb1.rotation.z = 0.36;
    const xb2 = new THREE.Mesh(xBarGeo, xBarMat);
    xb2.rotation.z = -0.36;
    ch1ErrBars.add(xb1, xb2);
    ch1ErrBars.position.z = 0.25;
    ch1ErrGroup.add(ch1ErrBars);
    ch1ErrGroup.visible = false;
    ch1Group.add(ch1ErrGroup);

    // Correct emerald sphere (14)
    ch1OkOrb = new THREE.Group();
    ch1OkOrb.position.set(1.4, 2.25, 0);
    const okSphere = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.62, 28, 22)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.65, roughness: 0.2 }))
    );
    const okBadge = makeOrbBadge('14', '#10b981', 1.55);
    okBadge.position.z = 0.68;
    ch1OkOrb.add(okSphere, okBadge);
    ch1OkOrb.visible = false;
    ch1Group.add(ch1OkOrb);

    ch1LblExpr = makeSprite('2 + 3 × 4', '#38bdf8', 3.3);
    ch1LblExpr.position.set(0, 3.45, -0.3);
    ch1LblRule = makeSprite('Prima × e ÷', '#f59e0b', 3.0);
    ch1LblRule.position.set(1.3, 3.35, 0.2);
    ch1LblRule.visible = false;
    ch1LblOk = makeSprite('CORRETTO: 14', '#10b981', 3.2);
    ch1LblOk.position.set(1.4, 3.5, 0.2);
    ch1LblOk.visible = false;
    ch1Group.add(ch1LblExpr, ch1LblRule, ch1LblOk);

    root.add(ch1Group);

    // -----------------------------------------------------------------------
    // 3. CHAPTER 2: X-Ray Matrioska Tower — 2 x { 10 - [ 3 + (4 + 2) ] }
    // -----------------------------------------------------------------------
    ch2Group = new THREE.Group();
    matrioskaRig = new THREE.Group();
    matrioskaRig.position.set(0, 2.35, 0);
    ch2Group.add(matrioskaRig);

    // Innermost Cyan Sphere ( ) split into 2 opening hemispheres
    const cyanShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#38bdf8',
        emissive: '#0369a1',
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.36,
        roughness: 0.12,
        metalness: 0.1,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const hemiGeo = trackGeo(new THREE.SphereGeometry(0.95, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5));
    innerHemiTop = new THREE.Mesh(hemiGeo, cyanShellMat);
    innerHemiBot = new THREE.Mesh(hemiGeo, cyanShellMat);
    innerHemiBot.rotation.x = Math.PI;
    innerWire = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.96, 0.028, 10, 48)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.9 }))
    );
    innerWire.rotation.x = Math.PI * 0.5;
    matrioskaRig.add(innerHemiTop, innerHemiBot, innerWire);

    // Middle Amber Glass Cube [ ] built from 6 opening face panels + wireframe edges
    const amberShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#f59e0b',
        emissive: '#b45309',
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.24,
        roughness: 0.14,
        metalness: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const panelGeo = trackGeo(new THREE.PlaneGeometry(2.7, 2.7));
    const faceDirs = [
      [0, 0, 1, 0, 0],
      [0, 0, -1, 0, Math.PI],
      [1, 0, 0, 0, Math.PI * 0.5],
      [-1, 0, 0, 0, -Math.PI * 0.5],
      [0, 1, 0, -Math.PI * 0.5, 0],
      [0, -1, 0, Math.PI * 0.5, 0],
    ];
    faceDirs.forEach(([dx, dy, dz, rx, ry]) => {
      const m = new THREE.Mesh(panelGeo, amberShellMat);
      m.position.set(dx * 1.35, dy * 1.35, dz * 1.35);
      m.rotation.set(rx, ry, 0);
      matrioskaRig.add(m);
      midPanels.push({ mesh: m, dir: new THREE.Vector3(dx, dy, dz) });
    });
    midWire = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.72, 2.72, 2.72))),
      trackMat(new THREE.LineBasicMaterial({ color: '#fbbf24', transparent: true, opacity: 0.85 }))
    );
    matrioskaRig.add(midWire);

    // Outer Emerald Octagonal Dome { } made of 6 curved vertical crystal staves that blossom outward
    const emeraldShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#10b981',
        emissive: '#047857',
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.2,
        roughness: 0.14,
        metalness: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const staveGeo = trackGeo(new THREE.CylinderGeometry(2.15, 2.15, 3.6, 8, 1, true, -0.45, 0.9));
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.rotation.y = ang;
      const stave = new THREE.Mesh(staveGeo, emeraldShellMat);
      pivot.add(stave);
      matrioskaRig.add(pivot);
      outerStaves.push({ pivot, stave, ang });
    }
    const emRingGeo = trackGeo(new THREE.TorusGeometry(2.18, 0.04, 10, 48));
    const emRingTop = new THREE.Mesh(emRingGeo, trackMat(new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.8 })));
    emRingTop.rotation.x = Math.PI * 0.5;
    emRingTop.position.y = 1.8;
    const emRingBot = emRingTop.clone();
    emRingBot.position.y = -1.8;
    matrioskaRig.add(emRingTop, emRingBot);
    outerRings.push(emRingTop, emRingBot);

    // External Brass Gear Ring representing outer "2 x" multiplier
    gearRing = new THREE.Group();
    const outerGearTorus = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.85, 0.08, 10, 48)), brassMat);
    outerGearTorus.rotation.x = Math.PI * 0.5;
    gearRing.add(outerGearTorus);
    const toothGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.16, 0.34));
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2;
      const tMesh = new THREE.Mesh(toothGeo, brassMat);
      tMesh.position.set(Math.cos(a) * 2.98, 0, Math.sin(a) * 2.98);
      tMesh.rotation.y = -a;
      gearRing.add(tMesh);
    }
    matrioskaRig.add(gearRing);

    // Glowing value badges at core: 4+2 -> 6 -> 9 -> 1 -> 2
    coreBadges = {
      b6: makeOrbBadge('6', '#38bdf8', 1.35),
      b9: makeOrbBadge('9', '#f59e0b', 1.48),
      b1: makeOrbBadge('1', '#10b981', 1.55),
      b2: makeOrbBadge('2', '#10b981', 1.82),
    };
    Object.values(coreBadges).forEach((b) => {
      b.visible = false;
      matrioskaRig.add(b);
    });

    // Crisp 1-3 word floating step labels above the Matrioska
    ch2StepLabels = {
      intro: makeSprite('()  []  {}', '#38bdf8', 3.4),
      tonde: makeSprite('Tonde: 4 + 2 = 6', '#38bdf8', 3.6),
      quadre: makeSprite('Quadre: 3 + 6 = 9', '#f59e0b', 3.7),
      graffe: makeSprite('Graffe: 10 - 9 = 1', '#10b981', 3.8),
      finale: makeSprite('2 × 1 = 2', '#10b981', 3.2),
    };
    Object.values(ch2StepLabels).forEach((sp) => {
      sp.position.set(0, 4.7, 0);
      sp.visible = false;
      ch2Group.add(sp);
    });

    ch2Group.visible = false;
    root.add(ch2Group);

    // -----------------------------------------------------------------------
    // 4. CHAPTER 3: Violet Exponential Towers (2^3 x 2^2, 2^5 : 2^3, (2^3)^2 : 2^4)
    // -----------------------------------------------------------------------
    ch3Group = new THREE.Group();
    const powBlockGeo = trackGeo(new THREE.BoxGeometry(1.15, 0.56, 1.15));
    const makePowBlock = (idx, isPrimary) => {
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: isPrimary ? '#a855f7' : '#c084fc',
          emissive: isPrimary ? '#7e22ce' : '#9333ea',
          emissiveIntensity: 0.5,
          roughness: 0.22,
          metalness: 0.28,
          transparent: true,
          opacity: 0.94,
        })
      );
      const mesh = new THREE.Mesh(powBlockGeo, mat);
      const edges = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(powBlockGeo)),
        trackMat(new THREE.LineBasicMaterial({ color: '#f3e8ff', transparent: true, opacity: 0.75 }))
      );
      mesh.add(edges);
      return { mesh, mat, idx };
    };

    // Tower A: 6 possible stories (used for 2^3, 2^5, 2^6)
    for (let i = 0; i < 6; i += 1) {
      const blk = makePowBlock(i, i < 3);
      ch3Group.add(blk.mesh);
      powTowerA.push(blk);
    }
    // Tower B: 3 auxiliary stories (slides in to stack for product or duplicates for power-of-power)
    for (let i = 0; i < 3; i += 1) {
      const blk = makePowBlock(i, false);
      ch3Group.add(blk.mesh);
      powTowerB.push(blk);
    }

    // Glowing Laser Ring for Quotient Cancellation
    powLaserRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.25, 0.06, 12, 48)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.92 }))
    );
    powLaserRing.rotation.x = Math.PI * 0.5;
    powLaserRing.visible = false;
    ch3Group.add(powLaserRing);

    powLabels = {
      intro: makeSprite('Potenze prima', '#a855f7', 3.4),
      prod: makeSprite('2³ × 2² = 2⁵', '#a855f7', 3.5),
      quot: makeSprite('2⁵ : 2³ = 2²', '#38bdf8', 3.5),
      powpow: makeSprite('(2³)² : 2⁴ = 4', '#10b981', 3.7),
    };
    Object.values(powLabels).forEach((sp) => {
      sp.position.set(0, 4.65, 0);
      sp.visible = false;
      ch3Group.add(sp);
    });

    ch3Group.visible = false;
    root.add(ch3Group);

    // -----------------------------------------------------------------------
    // 5. CHAPTER 4: Holographic Scientific Notation Bridge (1,5 x 10^8 km)
    // -----------------------------------------------------------------------
    ch4Group = new THREE.Group();
    sciEarth = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.68, 28, 22)),
      trackMat(new THREE.MeshStandardMaterial({ map: trackTex(makeMiniEarthTex(THREE)), roughness: 0.6 }))
    );
    sciEarth.position.set(-4.6, 2.35, 0);
    ch4Group.add(sciEarth);

    sciSun = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.18, 28, 22)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#fde047' }))
    );
    sciSun.position.set(4.8, 2.35, 0);
    const sunHalo = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#fb923c', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }))
    );
    sunHalo.scale.set(4.4, 4.4, 1);
    sciSun.add(sunHalo);
    ch4Group.add(sciSun);

    // 8 Logarithmic Scale Rings (10^1 ... 10^8)
    for (let i = 0; i < 8; i += 1) {
      const u = (i + 0.5) / 8;
      const rx = lerp(-3.3, 3.1, u);
      const rad = 0.42 + u * 0.68;
      const mat = trackMat(
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? '#a855f7' : '#38bdf8',
          transparent: true,
          opacity: 0.2,
        })
      );
      const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(rad, 0.04, 10, 40)), mat);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, 2.35, 0);
      ch4Group.add(ring);
      sciRings.push({ ring, mat });
    }

    const sciLblLong = makeSprite('150.000.000 km', '#94a3b8', 3.6);
    sciLblLong.position.set(0, 4.3, 0);
    sciLblShort = makeSprite('1,5 × 10⁸ km', '#a855f7', 3.8);
    sciLblShort.position.set(0, 3.45, 0.2);
    const sciLblTag = makeSprite('Notazione scient.', '#38bdf8', 3.2);
    sciLblTag.position.set(0, 0.85, 0.3);
    ch4Group.add(sciLblLong, sciLblShort, sciLblTag);

    ch4Group.visible = false;
    root.add(ch4Group);

    // -----------------------------------------------------------------------
    // 6. CHAPTER 5: Crystal Fraction Disc Table — (0,5 + 1/4) x 4/3 = 1
    // -----------------------------------------------------------------------
    ch5Group = new THREE.Group();
    const discY = 0.95;

    const makeWedge = (startAng, sweepAng, colorHex, emissiveHex, opacity = 0.88) => {
      const geo = trackGeo(new THREE.CylinderGeometry(1.75, 1.75, 0.34, 36, 1, false, startAng, sweepAng));
      const mat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: colorHex,
          emissive: emissiveHex,
          emissiveIntensity: 0.35,
          roughness: 0.16,
          metalness: 0.1,
          transparent: true,
          opacity,
        })
      );
      return new THREE.Mesh(geo, mat);
    };

    // Decimal 0,5 brass-cyan tablet that flips into 1/2
    fracDecimalCard = makeSprite('0,5 = 1/2', '#38bdf8', 2.9);
    fracDecimalCard.position.set(-2.2, 2.35, 0);
    ch5Group.add(fracDecimalCard);

    // Two congruent cyan quarter-wedges that start joined as 1/2 (0..pi), then split cleanly at m.c.m. = 4!
    fracHalfLeft = makeWedge(0, Math.PI * 0.5, '#38bdf8', '#0284c7');
    fracHalfRight = makeWedge(Math.PI * 0.5, Math.PI * 0.5, '#38bdf8', '#0284c7');
    fracHalfLeft.position.set(-0.6, discY, 0);
    fracHalfRight.position.set(-0.6, discY, 0);
    ch5Group.add(fracHalfLeft, fracHalfRight);

    // Amber 1/4 wedge (pi .. 1.5*pi)
    fracQuarter = makeWedge(Math.PI, Math.PI * 0.5, '#f59e0b', '#b45309');
    fracQuarter.position.set(2.4, discY, 0);
    ch5Group.add(fracQuarter);

    // Misconception Coral Ghost Wedge 2/6 (= 1/3 = 120 deg = 2*pi/3) hovering over 1/2 to prove 2/6 < 1/2!
    fracWrong26 = makeWedge(0, (Math.PI * 2) / 3, '#f43f5e', '#be123c', 0.72);
    fracWrong26.position.set(-0.6, discY + 0.42, 0);
    fracWrong26.visible = false;
    ch5Group.add(fracWrong26);

    fracWrongBars = new THREE.Group();
    const fxBarGeo = trackGeo(new THREE.BoxGeometry(2.2, 0.12, 0.12));
    const fxb1 = new THREE.Mesh(fxBarGeo, xBarMat);
    fxb1.rotation.z = 0.4;
    const fxb2 = new THREE.Mesh(fxBarGeo, xBarMat);
    fxb2.rotation.z = -0.4;
    fracWrongBars.add(fxb1, fxb2);
    fracWrongBars.position.set(-0.6, 2.35, 0.4);
    fracWrongBars.visible = false;
    ch5Group.add(fracWrongBars);

    // Optical Laser Cutter Beam slicing 1/2 into 2/4
    fracCutterBeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 0.72, 2.1)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.92 }))
    );
    fracCutterBeam.position.set(-0.6, discY + 0.15, 0);
    fracCutterBeam.visible = false;
    ch5Group.add(fracCutterBeam);

    // Final Emerald Full Disc (= 1)
    fracFullUnit = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.82, 1.82, 0.38, 48)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: '#10b981',
          emissive: '#059669',
          emissiveIntensity: 0.55,
          roughness: 0.16,
          metalness: 0.15,
        })
      )
    );
    fracFullUnit.position.set(0, discY, 0);
    fracFullUnit.visible = false;
    ch5Group.add(fracFullUnit);

    fracLabels = {
      err26: makeSprite('ERRORE: 2/6', '#f43f5e', 3.0, 'rgba(56, 12, 24, 0.92)'),
      mcm: makeSprite('m.c.m. = 4', '#38bdf8', 2.9),
      sum: makeSprite('2/4 + 1/4 = 3/4', '#f59e0b', 3.4),
      unit: makeSprite('3/4 × 4/3 = 1', '#10b981', 3.5),
    };
    fracLabels.err26.position.set(-1.3, 3.2, 0);
    fracLabels.mcm.position.set(0, 3.25, 0);
    fracLabels.sum.position.set(0.3, 2.55, 0);
    fracLabels.unit.position.set(0, 2.85, 0);
    Object.values(fracLabels).forEach((sp) => {
      sp.visible = false;
      ch5Group.add(sp);
    });

    ch5Group.visible = false;
    root.add(ch5Group);

    // -----------------------------------------------------------------------
    // 7. CHAPTER 6: Active Recall #2 (0,5 x 2^3 = 4) + Priority Ladder
    // -----------------------------------------------------------------------
    ch6Group = new THREE.Group();
    ch6ChallengeGroup = new THREE.Group();
    ch6Group.add(ch6ChallengeGroup);

    const ch6LblExpr = makeSprite('0,5 × 2³ = ?', '#a855f7', 3.4);
    ch6LblExpr.position.set(0, 3.75, 0);
    ch6ChallengeGroup.add(ch6LblExpr);

    // 3-story 2^3 tower that transforms into 8 spheres
    for (let i = 0; i < 3; i += 1) {
      const b = makePowBlock(i, true);
      b.mesh.position.set(0.9, 0.55 + i * 0.64, 0);
      ch6ChallengeGroup.add(b.mesh);
      ch6Tower.push(b.mesh);
    }

    // 8 spheres (4 emerald top-half kept + 4 dimmed violet bottom-half cut by 0,5 = 1/2)
    const orbGeo = trackGeo(new THREE.SphereGeometry(0.32, 22, 18));
    for (let i = 0; i < 8; i += 1) {
      const kept = i < 4;
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: kept ? '#10b981' : '#7c3aed',
          emissive: kept ? '#059669' : '#4c1d95',
          emissiveIntensity: kept ? 0.6 : 0.2,
          roughness: 0.22,
          transparent: true,
          opacity: 0.95,
        })
      );
      const m = new THREE.Mesh(orbGeo, mat);
      const col = i % 4;
      const row = Math.floor(i / 4);
      m.position.set(-1.35 + col * 0.9, 1.05 + row * 1.05, 0);
      m.visible = false;
      ch6ChallengeGroup.add(m);
      ch6EightOrbs.push({ mesh: m, mat, kept });
    }

    // Horizontal cyan optical blade representing "0,5 = 1/2" splitting 8 -> 4
    ch6HalfBlade = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.4, 0.06, 1.5)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85 }))
    );
    ch6HalfBlade.position.set(0, 1.58, 0);
    ch6HalfBlade.visible = false;
    ch6ChallengeGroup.add(ch6HalfBlade);

    ch6Countdown = makeCountdownRing(1.08, 24);
    ch6Countdown.grp.position.set(0, 2.05, 1.1);
    ch6Countdown.grp.visible = false;
    ch6ChallengeGroup.add(ch6Countdown.grp);

    ch6ErrOne = makeSprite('ERRORE: 1', '#f43f5e', 2.7, 'rgba(56, 12, 24, 0.92)');
    ch6ErrOne.position.set(-3.2, 1.85, 0);
    ch6ErrOne.visible = false;
    ch6OkFour = makeOrbBadge('4', '#10b981', 1.65);
    ch6OkFour.position.set(3.0, 1.85, 0);
    ch6OkFour.visible = false;
    ch6LblPower = makeSprite('2³ = 8', '#a855f7', 2.6);
    ch6LblPower.position.set(0, 2.95, 0.2);
    ch6LblPower.visible = false;
    ch6LblResult = makeSprite('1/2 × 8 = 4', '#10b981', 3.4);
    ch6LblResult.position.set(0, 2.95, 0.2);
    ch6LblResult.visible = false;
    ch6ChallengeGroup.add(ch6ErrOne, ch6OkFour, ch6LblPower, ch6LblResult);

    // Final 4-Tier Holographic Priority Ladder (188..196s)
    ladderGroup = new THREE.Group();
    const tiers = [
      { label: '1.  ( )   [ ]   { }', col: '#38bdf8', y: 3.75 },
      { label: '2.  Potenze  aⁿ', col: '#a855f7', y: 2.75 },
      { label: '3.  ×   ÷', col: '#f59e0b', y: 1.75 },
      { label: '4.  +   −', col: '#10b981', y: 0.75 },
    ];
    tiers.forEach((tr) => {
      const sp = makeSprite(tr.label, tr.col, 4.4);
      sp.position.set(0, tr.y, 0);
      ladderGroup.add(sp);
      ladderTiers.push(sp);
    });
    ladderGroup.visible = false;
    ch6Group.add(ladderGroup);

    ch6Group.visible = false;
    root.add(ch6Group);

    scene.add(root);
  }

  function updateCountdown(cd, timeSec, startS, endS) {
    const active = timeSec >= startS && timeSec <= endS;
    cd.grp.visible = active;
    if (!active) return;
    const progress = clamp01((timeSec - startS) / Math.max(0.01, endS - startS));
    const litCount = Math.floor(progress * cd.segs.length);
    cd.segs.forEach((mat, i) => {
      const on = i <= litCount;
      mat.emissiveIntensity = on ? 1.15 : 0.08;
      mat.color.set(on ? '#38bdf8' : '#1e293b');
    });
  }

  function update(timeSec /*, dt, state */) {
    if (skyMat) skyMat.uniforms.uTime.value = timeSec;
    if (dustPoints) {
      dustPoints.rotation.y = timeSec * 0.018;
      dustPoints.position.y = Math.sin(timeSec * 0.45) * 0.18;
    }

    // Dynamic accent light color synchronized with CPA chapters
    if (accentLight) {
      if (timeSec < 36) {
        accentLight.color.copy(timeSec >= 21.4 && timeSec < 29.6 ? COL.coral : timeSec >= 29.6 ? COL.emerald : COL.amber);
      } else if (timeSec < 78) {
        accentLight.color.copy(timeSec < 55 ? COL.cyan : timeSec < 64.5 ? COL.amber : COL.emerald);
      } else if (timeSec < 134) {
        accentLight.color.copy(COL.violet);
      } else if (timeSec < 166) {
        accentLight.color.copy(timeSec >= 144 && timeSec < 154.4 ? COL.coral : timeSec >= 161 ? COL.emerald : COL.cyan);
      } else {
        accentLight.color.copy(timeSec >= 177.8 ? COL.emerald : COL.violet);
      }
      accentLight.intensity = 2.6 + Math.sin(timeSec * 2.4) * 0.35;
    }

    // -----------------------------------------------------------------------
    // CHAPTER 1 (0..36s): 2 + 3 x 4 + Active Recall #1
    // -----------------------------------------------------------------------
    const vis1 = smoothWindow(timeSec, -0.5, 0.7, 35.0, 36.2);
    ch1Group.visible = vis1 > 0.01;
    if (ch1Group.visible) {
      ch1Group.scale.setScalar(Math.max(0.01, vis1));
      updateCountdown(ch1Countdown, timeSec, 18.0, 21.4);

      const errActive = timeSec >= 21.4 && timeSec < 29.6;
      ch1ErrGroup.visible = errActive;
      if (errActive) {
        const shake = Math.sin(timeSec * 42) * 0.08 * Math.max(0, 1 - (timeSec - 21.4) * 0.8);
        ch1ErrGroup.position.x = -2.6 + shake;
        ch1ErrBars.scale.setScalar(easeOutCubic((timeSec - 21.4) / 0.45));
      }

      const mergeT = easeInOutCubic((timeSec - 29.8) / 2.2);
      ch1BlueCubes.forEach((m, i) => {
        m.position.x = lerp(-3.1 + i * 0.56, -1.2 + i * 0.52, mergeT);
        m.position.y = 0.45 + Math.sin(timeSec * 2.6 + i) * 0.05;
      });
      ch1AmberCubes.forEach(({ mesh, row, col }, idx) => {
        mesh.position.x = lerp(0.4 + col * 0.54, 0.0 + col * 0.52, mergeT);
        mesh.position.y = 0.45 + row * 0.54 + Math.sin(timeSec * 2.4 + idx * 0.25) * 0.04;
      });

      ch1LblExpr.visible = timeSec < 29.6;
      ch1LblRule.visible = timeSec >= 24.0 && timeSec < 31.2;
      ch1OkOrb.visible = timeSec >= 31.0;
      ch1LblOk.visible = timeSec >= 31.2;
      if (ch1OkOrb.visible) {
        const pop = easeOutCubic((timeSec - 31.0) / 0.65);
        ch1OkOrb.scale.setScalar(Math.max(0.01, pop));
        ch1OkOrb.position.y = 2.25 + Math.sin(timeSec * 3.0) * 0.08;
      }
    }

    // -----------------------------------------------------------------------
    // CHAPTER 2 (36..78s): X-Ray Matrioska Tower () [] {}
    // -----------------------------------------------------------------------
    const vis2 = smoothWindow(timeSec, 35.8, 37.2, 76.8, 78.2);
    ch2Group.visible = vis2 > 0.01;
    if (ch2Group.visible) {
      ch2Group.scale.setScalar(Math.max(0.01, vis2));
      matrioskaRig.rotation.y = (timeSec - 36) * 0.16;
      gearRing.rotation.y = -(timeSec - 36) * 0.42;

      // Shell 1: Cyan Round Brackets (4 + 2 = 6) open at 49..53s
      const open1 = easeInOutCubic((timeSec - 49.0) / 3.2);
      innerHemiTop.position.y = open1 * 1.15;
      innerHemiBot.position.y = -open1 * 1.15;
      innerHemiTop.material.opacity = lerp(0.38, 0.0, clamp01((open1 - 0.55) / 0.45));
      innerWire.scale.setScalar(1 + open1 * 0.65);
      innerWire.material.opacity = lerp(0.9, 0.0, open1);

      // Shell 2: Amber Square Brackets [3 + 6 = 9] open at 59..63s
      const open2 = easeInOutCubic((timeSec - 59.0) / 3.2);
      midPanels.forEach(({ mesh, dir }) => {
        mesh.position.copy(dir).multiplyScalar(1.35 + open2 * 1.55);
      });
      midPanels[0].mesh.material.opacity = lerp(0.24, 0.0, clamp01((open2 - 0.45) / 0.55));
      midWire.scale.setScalar(1 + open2 * 0.45);
      midWire.material.opacity = lerp(0.85, 0.0, open2);

      // Shell 3: Emerald Curly Braces {10 - 9 = 1} blossom outward at 69..73s
      const open3 = easeInOutCubic((timeSec - 69.0) / 3.2);
      outerStaves.forEach(({ stave }) => {
        stave.position.z = open3 * 1.6;
        stave.rotation.x = open3 * 0.55;
      });
      outerStaves[0].stave.material.opacity = lerp(0.22, 0.0, clamp01((open3 - 0.45) / 0.55));
      outerRings.forEach((r) => {
        r.scale.setScalar(1 + open3 * 0.5);
        r.material.opacity = lerp(0.8, 0.0, open3);
      });

      // Core progressive value orbs
      coreBadges.b6.visible = timeSec >= 48.0 && timeSec < 58.2;
      coreBadges.b9.visible = timeSec >= 58.2 && timeSec < 68.2;
      coreBadges.b1.visible = timeSec >= 68.2 && timeSec < 73.2;
      coreBadges.b2.visible = timeSec >= 73.2;
      if (coreBadges.b2.visible) {
        const s = 1.75 + Math.sin(timeSec * 4.5) * 0.1;
        coreBadges.b2.scale.set(s, s, 1);
      }

      // Floating 1-3 word step labels
      ch2StepLabels.intro.visible = timeSec < 46.2;
      ch2StepLabels.tonde.visible = timeSec >= 46.2 && timeSec < 55.2;
      ch2StepLabels.quadre.visible = timeSec >= 55.2 && timeSec < 64.8;
      ch2StepLabels.graffe.visible = timeSec >= 64.8 && timeSec < 73.2;
      ch2StepLabels.finale.visible = timeSec >= 73.2;
    }

    // -----------------------------------------------------------------------
    // CHAPTER 3 (78..118s): Violet Exponential Towers
    // -----------------------------------------------------------------------
    const vis3 = smoothWindow(timeSec, 77.8, 79.2, 116.8, 118.2);
    ch3Group.visible = vis3 > 0.01;
    if (ch3Group.visible) {
      ch3Group.scale.setScalar(Math.max(0.01, vis3));
      const baseH = 0.5;
      const stepH = 0.64;

      if (timeSec < 97.8) {
        // Phase 3A: 2^3 (3 cubes) + 2^2 (2 cubes) stack into 2^5 (5 cubes)
        const stackT = easeInOutCubic((timeSec - 90.5) / 2.6);
        powTowerA.forEach(({ mesh, mat }, i) => {
          mesh.visible = i < 3;
          if (!mesh.visible) return;
          mesh.position.set(lerp(-1.45, 0, stackT), baseH + i * stepH, 0);
          mat.opacity = 0.94;
        });
        powTowerB.forEach(({ mesh, mat }, i) => {
          mesh.visible = i < 2;
          if (!mesh.visible) return;
          mesh.position.set(lerp(1.45, 0, stackT), lerp(baseH + i * stepH, baseH + (3 + i) * stepH, stackT), 0);
          mat.opacity = 0.94;
        });
        powLaserRing.visible = false;
      } else if (timeSec < 107.6) {
        // Phase 3B: Quotient 2^5 : 2^3 -> laser slices top 3 stories, leaving 2^2 = 4
        const cutT = easeInOutCubic((timeSec - 101.2) / 2.8);
        powTowerB.forEach(({ mesh }) => {
          mesh.visible = false;
        });
        powTowerA.forEach(({ mesh, mat }, i) => {
          mesh.visible = i < 5;
          if (!mesh.visible) return;
          const cutOut = i >= 2;
          mesh.position.set(0, baseH + i * stepH + (cutOut ? cutT * 1.1 : 0), 0);
          mat.opacity = cutOut ? lerp(0.94, 0.06, cutT) : 0.96;
        });
        powLaserRing.visible = true;
        powLaserRing.position.y = lerp(baseH + 4.8 * stepH, baseH + 1.55 * stepH, cutT);
      } else {
        // Phase 3C: Power of a power (2^3)^2 = 2^6 -> laser cuts 4 stories (: 2^4) leaving 2^2 = 4
        const dupT = easeInOutCubic((timeSec - 108.5) / 2.0);
        const cutT = easeInOutCubic((timeSec - 112.5) / 2.4);
        powTowerB.forEach(({ mesh }) => {
          mesh.visible = false;
        });
        powTowerA.forEach(({ mesh, mat }, i) => {
          mesh.visible = true;
          const isUpperGroup = i >= 3;
          const isCut = i >= 2;
          const yStart = isUpperGroup ? lerp(baseH + (i - 3) * stepH, baseH + i * stepH, dupT) : baseH + i * stepH;
          const xStart = isUpperGroup ? lerp(1.6, 0, dupT) : 0;
          mesh.position.set(xStart, yStart + (isCut ? cutT * 1.0 : 0), 0);
          mat.opacity = isCut ? lerp(0.94, 0.06, cutT) : 0.98;
        });
        powLaserRing.visible = timeSec >= 112.2;
        powLaserRing.position.y = lerp(baseH + 5.8 * stepH, baseH + 1.55 * stepH, cutT);
      }

      powLabels.intro.visible = timeSec < 88.2;
      powLabels.prod.visible = timeSec >= 88.2 && timeSec < 98.0;
      powLabels.quot.visible = timeSec >= 98.0 && timeSec < 107.8;
      powLabels.powpow.visible = timeSec >= 107.8;
    }

    // -----------------------------------------------------------------------
    // CHAPTER 4 (118..134s): Scientific Notation Bridge (1,5 x 10^8 km)
    // -----------------------------------------------------------------------
    const vis4 = smoothWindow(timeSec, 117.8, 119.2, 132.8, 134.2);
    ch4Group.visible = vis4 > 0.01;
    if (ch4Group.visible) {
      ch4Group.scale.setScalar(Math.max(0.01, vis4));
      sciEarth.rotation.y = timeSec * 0.6;
      const pulseWave = (timeSec - 119.5) * 1.1;
      sciRings.forEach(({ ring, mat }, i) => {
        const lit = clamp01(pulseWave - i * 0.75);
        mat.opacity = 0.16 + lit * 0.78;
        const s = 1 + Math.sin(timeSec * 3 - i * 0.6) * 0.05;
        ring.scale.setScalar(s);
      });
      sciLblShort.visible = timeSec >= 124.2;
    }

    // -----------------------------------------------------------------------
    // CHAPTER 5 (134..166s): Crystal Fraction Disc Table (0,5 + 1/4) x 4/3 = 1
    // -----------------------------------------------------------------------
    const vis5 = smoothWindow(timeSec, 133.8, 135.2, 164.8, 166.2);
    ch5Group.visible = vis5 > 0.01;
    if (ch5Group.visible) {
      ch5Group.scale.setScalar(Math.max(0.01, vis5));

      const showErr = timeSec >= 144.2 && timeSec < 154.4;
      const splitT = easeInOutCubic((timeSec - 155.8) / 1.8);
      const joinT = easeInOutCubic((timeSec - 158.4) / 1.8);
      const unitT = easeOutCubic((timeSec - 162.4) / 0.9);

      fracDecimalCard.visible = timeSec < 144.2;
      fracWrong26.visible = showErr;
      fracWrongBars.visible = showErr && timeSec >= 147.0;
      fracLabels.err26.visible = showErr;

      const wedgesVisible = timeSec < 162.8;
      fracHalfLeft.visible = wedgesVisible;
      fracHalfRight.visible = wedgesVisible;
      fracQuarter.visible = wedgesVisible;

      // Split 1/2 slightly apart to reveal two congruent 1/4 wedges (m.c.m. = 4), then pull amber 1/4 in!
      const sep = Math.sin(splitT * Math.PI) * 0.24;
      fracHalfLeft.position.set(lerp(-0.6, 0, joinT) + sep, 0.95, sep * 0.6);
      fracHalfRight.position.set(lerp(-0.6, 0, joinT) + sep * 0.6, 0.95, -sep);
      fracQuarter.position.set(lerp(2.4, 0, joinT), 0.95, 0);

      fracCutterBeam.visible = timeSec >= 155.6 && timeSec < 158.2;
      fracLabels.mcm.visible = timeSec >= 154.6 && timeSec < 158.8;
      fracLabels.sum.visible = timeSec >= 158.8 && timeSec < 162.6;

      fracFullUnit.visible = timeSec >= 162.4;
      fracLabels.unit.visible = timeSec >= 162.4;
      if (fracFullUnit.visible) {
        fracFullUnit.scale.setScalar(Math.max(0.01, unitT));
        fracFullUnit.rotation.y = timeSec * 0.5;
      }
    }

    // -----------------------------------------------------------------------
    // CHAPTER 6 (166..196s): Active Recall #2 (0,5 x 2^3) + Priority Ladder
    // -----------------------------------------------------------------------
    const vis6 = smoothWindow(timeSec, 165.8, 167.2, 196.5, 198.0);
    ch6Group.visible = vis6 > 0.01;
    if (ch6Group.visible) {
      ch6Group.scale.setScalar(Math.max(0.01, vis6));
      const inLadder = timeSec >= 188.0;

      ch6ChallengeGroup.visible = !inLadder;
      ladderGroup.visible = inLadder;

      if (!inLadder) {
        updateCountdown(ch6Countdown, timeSec, 174.4, 177.8);

        const showOrbs = timeSec >= 178.0;
        const cutHalf = easeInOutCubic((timeSec - 181.2) / 1.4);

        ch6Tower.forEach((m) => {
          m.visible = !showOrbs;
        });
        ch6EightOrbs.forEach(({ mesh, mat, kept }, i) => {
          mesh.visible = showOrbs;
          if (!showOrbs) return;
          const col = i % 4;
          const row = Math.floor(i / 4);
          mesh.position.set(-1.35 + col * 0.9, 1.05 + row * 1.05 + (kept ? cutHalf * 0.35 : -cutHalf * 0.35), 0);
          mat.opacity = kept ? 0.98 : lerp(0.95, 0.22, cutHalf);
        });

        ch6HalfBlade.visible = timeSec >= 180.6 && timeSec < 186.5;
        ch6LblPower.visible = timeSec >= 178.0 && timeSec < 181.2;
        ch6LblResult.visible = timeSec >= 181.2;
        ch6OkFour.visible = timeSec >= 182.0;
        ch6ErrOne.visible = timeSec >= 184.2;
      } else {
        // Staggered highlight down the 4-tier priority ladder
        const tRel = timeSec - 188.0;
        ladderTiers.forEach((sp, i) => {
          const pop = easeOutCubic((tRel - i * 0.75) / 0.55);
          sp.scale.set(4.4 * Math.max(0.01, pop), 1.1 * Math.max(0.01, pop), 1);
        });
      }
    }
  }

  function dispose() {
    scene.remove(root);
    scene.background = prevBackground;
    scene.fog = prevFog;
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texs.forEach((t) => t.dispose());
    geos.length = 0;
    mats.length = 0;
    texs.length = 0;
  }

  return { init, update, dispose };
}
