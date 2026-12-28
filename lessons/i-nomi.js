export const manifest = {
  id: 'i-nomi',
  title: 'I Nomi: Comuni, Propri e Analisi Grammaticale',
  titleEn: 'Nouns: Common, Proper & Grammar Analysis',
  durationSec: 122,
  chapters: [
    { id: 'atelier', startSec: 0, title: "Cos'è il Nome", titleEn: 'What Is a Noun' },
    { id: 'comuni-propri', startSec: 18, title: 'Comuni e Propri', titleEn: 'Common & Proper' },
    { id: 'genere-numero', startSec: 39, title: 'Genere e Numero', titleEn: 'Gender & Number' },
    { id: 'concreti-astratti', startSec: 59, title: 'Concreti e Astratti', titleEn: 'Concrete & Abstract' },
    { id: 'struttura', startSec: 80, title: 'Forma dei Nomi', titleEn: 'Word Structure' },
    { id: 'analisi', startSec: 101, title: 'Analisi e Sfida!', titleEn: 'Analysis & Quiz!' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 8.8,
      it: 'Benvenuti nel Grande Atelier delle Parole! Oggi scopriamo la prima grande famiglia della grammatica italiana: i nomi.',
      en: 'Welcome to the Grand Word Atelier! Today we explore the first great family of grammar: nouns.',
    },
    {
      startSec: 9.3,
      endSec: 17.5,
      it: 'Il nome è la parola che dà un’identità a tutto ciò che esiste o che immaginiamo: persone, come una bambina; animali, come un gatto; e cose, come una mela o un libro.',
      en: 'A noun is the word that names everything around us or in our imagination: people like a girl, animals like a cat, and things like an apple or a book.',
    },
    {
      startSec: 18.3,
      endSec: 28.0,
      it: 'Prima regola fondamentale: il nome comune indica in modo generico persone, animali o cose, come bambina, gatto o città, e si scrive con la lettera minuscola.',
      en: 'First golden rule: a common noun names any person, animal, or thing in general—like girl, cat, or city—and starts with a lowercase letter.',
    },
    {
      startSec: 28.5,
      endSec: 38.5,
      it: 'Il nome proprio invece indica qualcuno o qualcosa di unico, come Elena, Milo oppure Roma: ricordalo sempre, il nome proprio vuole la lettera maiuscola!',
      en: 'A proper noun names someone or something unique—like Elena, Milo, or Rome—and remember this golden rule: proper nouns always take a capital letter!',
    },
    {
      startSec: 39.3,
      endSec: 48.8,
      it: 'Il nome è una parte variabile della frase: cambia nel genere, maschile o femminile, come il gatto e la gatta, e si accorda sempre con il suo articolo.',
      en: 'Nouns change their form: in Italian they have masculine or feminine gender, like il gatto and la gatta, and always agree with their article.',
    },
    {
      startSec: 49.3,
      endSec: 58.5,
      it: 'Cambia anche nel numero: al singolare indica un solo elemento, come un libro; al plurale indica tanti elementi, come i libri sullo scaffale.',
      en: 'Nouns also change in number: singular means just one item, like one book; plural means more than one, like many books on the shelf.',
    },
    {
      startSec: 59.3,
      endSec: 69.2,
      it: 'I nomi concreti indicano ciò che possiamo toccare o vedere con i cinque sensi, come una mela. I nomi astratti indicano idee ed emozioni del cuore, come amicizia, gioia e coraggio.',
      en: 'Concrete nouns name things we experience with our five senses, like an apple. Abstract nouns name ideas and feelings, like friendship, joy, and courage.',
    },
    {
      startSec: 69.7,
      endSec: 79.5,
      it: 'Esistono poi i nomi collettivi: sembrano singolari, ma indicano un intero gruppo! Proprio come uno stormo di uccelli in volo o una classe di alunni.',
      en: 'There are also collective nouns: singular in form, yet naming a whole group! Just like a flock of birds flying together or a class of students.',
    },
    {
      startSec: 80.3,
      endSec: 90.0,
      it: 'Osserviamo la forma dei nomi! Da un nome primitivo come casa nascono gli alterati: casetta se è piccola e graziosa, casona se è grandissima.',
      en: 'Let us look at noun structure! From a root noun like house we can form altered words for size or affection, like little cottage or huge mansion.',
    },
    {
      startSec: 90.5,
      endSec: 100.5,
      it: 'Dai nomi primitivi nascono anche i derivati con un nuovo significato, come libreria da libro, e i nomi composti, unendo due parole come porta più penne: portapenne!',
      en: 'From root nouns we also build derived words with new meanings—like bookstore from book—and compound nouns by snapping two words together, like notebook or pencil case!',
    },
    {
      startSec: 101.3,
      endSec: 111.0,
      it: 'Ora facciamo una vera analisi grammaticale! Guarda la parola Milo: è un nome comune o proprio? Di persona, animale o cosa? Maschile o femminile? Pensaci un secondo!',
      en: 'Now let us do a real grammar analysis! Look at the word Milo: is it common or proper? Person, animal, or thing? Masculine or feminine? Think for a second!',
    },
    {
      startSec: 111.5,
      endSec: 121.2,
      it: 'Esatto! Milo è nome proprio di animale, maschile, singolare, concreto, con la maiuscola! Metti in pausa ed esplora l’Atelier in 3D: ora sei un vero maestro dei nomi!',
      en: 'Spot on! Milo is a proper animal noun, masculine, singular, concrete, with a capital letter! Pause and explore the 3D Atelier: you are now a true master of nouns!',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.44 },
    { atSec: 9.4, type: 'pulse', gain: 0.36 },
    { atSec: 18.0, type: 'transition', gain: 0.45 },
    { atSec: 29.0, type: 'photon_emit', gain: 0.48 },
    { atSec: 39.0, type: 'transition', gain: 0.45 },
    { atSec: 50.2, type: 'pulse', gain: 0.42 },
    { atSec: 59.0, type: 'transition', gain: 0.46 },
    { atSec: 65.0, type: 'orbit_hum', gain: 0.38 },
    { atSec: 70.5, type: 'whoosh', duration: 1.0, gain: 0.42 },
    { atSec: 80.0, type: 'transition', gain: 0.45 },
    { atSec: 85.0, type: 'pulse', gain: 0.4 },
    { atSec: 95.8, type: 'nuclear_lock', gain: 0.52 },
    { atSec: 101.0, type: 'transition', gain: 0.48 },
    { atSec: 111.2, type: 'nuclear_lock', gain: 0.5 },
    { atSec: 111.6, type: 'chime', gain: 0.52 },
    { atSec: 119.5, type: 'chime', gain: 0.38 },
  ],
  cameraKeyframes: [
    // Ch 1: Golden Hour Word Atelier establishing sweep
    { atSec: 0, position: [6.4, 6.2, 23.6], target: [0, 3.8, 1.8] },
    { atSec: 10, position: [-4.2, 5.4, 21.8], target: [-0.6, 3.6, 2.0] },
    { atSec: 17.5, position: [0, 5.6, 22.8], target: [0, 3.9, 1.8] },
    // Ch 2: Common vs Proper + Golden Capital Crown
    { atSec: 19.5, position: [-2.2, 5.6, 22.4], target: [0, 4.0, 1.8] },
    { atSec: 30, position: [2.8, 5.8, 22.2], target: [0.2, 4.0, 1.8] },
    // Ch 3: Gender & Number (1 book vs 3 books + cat pair)
    { atSec: 41, position: [-3.2, 5.5, 22.6], target: [0, 3.9, 1.8] },
    { atSec: 51, position: [3.2, 5.5, 22.6], target: [0, 3.9, 1.8] },
    // Ch 4: Concrete Apple vs Abstract Crystal Spheres & Collective Flock of Birds
    { atSec: 61, position: [0, 5.7, 23.0], target: [0, 4.0, 1.8] },
    { atSec: 71.5, position: [-3.6, 6.1, 23.4], target: [0, 4.2, 1.5] },
    // Ch 5: Word Forge — House morph (casetta/casona) + Magnetic Compound Blocks
    { atSec: 82, position: [-2.6, 5.5, 22.4], target: [0, 3.9, 1.8] },
    { atSec: 93, position: [2.8, 5.5, 22.4], target: [0, 3.9, 1.8] },
    // Ch 6: Grammar Analysis Card & Celebration Finale
    { atSec: 103, position: [0, 5.6, 22.6], target: [0, 3.9, 1.8] },
    { atSec: 112.5, position: [-3.8, 6.0, 23.2], target: [0, 3.9, 1.8] },
    { atSec: 122, position: [5.4, 6.5, 23.8], target: [0, 3.9, 1.8] },
  ],
  audioTracks: [
    {
      id: 'neural-it-sara',
      lang: 'it',
      label: 'Sara (Kokoro IT • Maestra)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/i-nomi/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-nicola',
      lang: 'it',
      label: 'Nicola (Kokoro IT • Maestro)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/i-nomi/it/william/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-en-michael',
      lang: 'en',
      label: 'Michael (Kokoro EN)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/i-nomi/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
  ],
};

// ===========================================================================
// Deterministic Math Helpers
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

function easeOutBack(t) {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function smoothWindow(t, a, b, c, d) {
  if (t <= a || t >= d) return 0;
  if (t < b) return easeOutCubic((t - a) / Math.max(0.001, b - a));
  if (t > c) return 1 - easeOutCubic((t - c) / Math.max(0.001, d - c));
  return 1;
}

// ===========================================================================
// Procedural PBR Textures (Wood, Atelier Stone, Tabby Fur, Organic Apple)
// ===========================================================================
function makeAtelierFloorTexture(THREE, maxAniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Warm sunlit stone & honey-oak parquet circular medallion
  const bg = ctx.createRadialGradient(512, 512, 40, 512, 512, 512);
  bg.addColorStop(0, '#E9D3B0');
  bg.addColorStop(0.55, '#CFA978');
  bg.addColorStop(0.82, '#A97C50');
  bg.addColorStop(1, '#5F8F4D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle wood / stone organic grain arcs
  for (let i = 0; i < 160; i += 1) {
    const r = 50 + hash(i * 5.1) * 410;
    const a0 = hash(i * 2.3) * Math.PI * 2;
    const span = 0.25 + hash(i * 7.7) * 0.9;
    ctx.beginPath();
    ctx.arc(512, 512, r, a0, a0 + span);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(92, 54, 24, 0.12)' : 'rgba(255, 248, 225, 0.16)';
    ctx.lineWidth = 2 + hash(i * 3.9) * 3;
    ctx.stroke();
  }

  // Brass inlay compass rings
  [140, 290, 415].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 2 ? 'rgba(217, 155, 38, 0.72)' : 'rgba(180, 120, 32, 0.42)';
    ctx.lineWidth = idx === 2 ? 7 : 3;
    ctx.stroke();
  });

  // 12 radial inlay dividers
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a) * 140, 512 + Math.sin(a) * 140);
    ctx.lineTo(512 + Math.cos(a) * 415, 512 + Math.sin(a) * 415);
    ctx.strokeStyle = 'rgba(120, 74, 28, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeWoodTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7C4A25';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    const v = Math.sin(y * 0.14) * 14 + (hash(y * 3.1) - 0.5) * 12;
    ctx.fillStyle = `rgb(${Math.round(124 + v)}, ${Math.round(74 + v * 0.65)}, ${Math.round(37 + v * 0.4)})`;
    ctx.fillRect(0, y, 256, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeTabbyFurTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#F59E0B');
  g.addColorStop(0.6, '#EA8C1A');
  g.addColorStop(1, '#FDE68A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Soft ginger tabby stripes
  ctx.fillStyle = 'rgba(154, 52, 18, 0.45)';
  for (let i = 0; i < 8; i += 1) {
    const y = 20 + i * 28;
    ctx.beginPath();
    ctx.ellipse(128, y, 120, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeAppleTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(90, 90, 20, 128, 128, 160);
  g.addColorStop(0, '#FF6B6B');
  g.addColorStop(0.45, '#DC2626');
  g.addColorStop(1, '#881337');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Organic apple freckles
  ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
  for (let i = 0; i < 90; i += 1) {
    ctx.beginPath();
    ctx.arc(hash(i * 4.7) * 256, hash(i * 9.3) * 256, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBlockLabelTexture(THREE, text, bgHex, borderHex, textHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);
  ctx.lineWidth = 18;
  ctx.strokeStyle = borderHex;
  ctx.strokeRect(9, 9, 494, 238);
  ctx.fillStyle = textHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 84px Montserrat, sans-serif';
  ctx.fillText(text, 256, 132);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ===========================================================================
// High-Res Storybook Atelier Board Painter (Bilingual IT / EN)
// ===========================================================================
function drawPill(ctx, x, y, w, h, r, fill, stroke = null, lw = 4) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function fitText(ctx, text, x, y, maxW, baseSize, weight = 800, family = 'Montserrat, sans-serif') {
  let fs = baseSize;
  ctx.font = `${weight} ${fs}px ${family}`;
  while (ctx.measureText(text).width > maxW && fs > 15) {
    fs -= 1;
    ctx.font = `${weight} ${fs}px ${family}`;
  }
  ctx.fillText(text, x, y);
}

function drawBadgeRow(ctx, items, y, cardW = 310, cardH = 195, gap = 28) {
  const totalW = items.length * cardW + (items.length - 1) * gap;
  let x = (1120 - totalW) / 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  items.forEach((it) => {
    drawPill(ctx, x, y, cardW, cardH, 24, it.bg, it.border, 5);
    drawPill(ctx, x + 24, y + 20, cardW - 48, 54, 16, it.border);
    ctx.fillStyle = '#FFFFFF';
    fitText(ctx, it.tag, x + cardW / 2, y + 48, cardW - 64, 25, 800);
    ctx.fillStyle = '#0F172A';
    fitText(ctx, it.main, x + cardW / 2, y + 114, cardW - 36, 30, 800);
    ctx.fillStyle = '#475569';
    fitText(ctx, it.sub, x + cardW / 2, y + 158, cardW - 34, 21, 600, 'Inter, sans-serif');
    x += cardW + gap;
  });
}

function drawAtelierBoard(canvas, slideIdx, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';
  ctx.clearRect(0, 0, w, h);

  const palettes = [
    { border: '#D97706', hdr: '#B45309' }, // Ch 1: Atelier Gold
    { border: '#0284C7', hdr: '#0369A1' }, // Ch 2: Common & Proper
    { border: '#7C3AED', hdr: '#6D28D9' }, // Ch 3: Gender & Number
    { border: '#059669', hdr: '#047857' }, // Ch 4: Concrete, Abstract, Collective
    { border: '#EA580C', hdr: '#C2410C' }, // Ch 5: Structure
    { border: '#D97706', hdr: '#B45309' }, // Ch 6a: Quiz
    { border: '#10B981', hdr: '#047857' }, // Ch 6b: Solution
  ];
  const pal = palettes[Math.min(palettes.length - 1, slideIdx)];

  // Warm parchment-ivory glass board with sculpted gold/color border
  drawPill(ctx, 12, 12, w - 24, h - 24, 38, '#FFFDF7', pal.border, 10);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(17, 17, w - 34, 98, [33, 33, 0, 0]);
  ctx.fillStyle = pal.hdr;
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (slideIdx === 0) {
    // Ch 1: Cos'è il Nome?
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'WHAT IS A NOUN?' : 'COS’È IL NOME? LE PAROLE DEL MONDO', w / 2, 66);

    ctx.fillStyle = '#334155';
    ctx.font = '700 28px Inter, sans-serif';
    ctx.fillText(
      isEn
        ? 'A noun names every person, animal, or thing around us!'
        : 'Il nome dà un’identità a persone, animali, cose e idee!',
      w / 2,
      166
    );

    drawBadgeRow(
      ctx,
      isEn
        ? [
            { tag: 'PEOPLE', main: 'girl • Elena', sub: 'teacher, friend', bg: '#EFF6FF', border: '#0284C7' },
            { tag: 'ANIMALS', main: 'cat • Milo', sub: 'bird, puppy', bg: '#FFFBEB', border: '#D97706' },
            { tag: 'THINGS', main: 'apple • book', sub: 'city, Rome', bg: '#ECFDF5', border: '#059669' },
          ]
        : [
            { tag: 'PERSONE', main: 'bambina • Elena', sub: 'maestro, amico', bg: '#EFF6FF', border: '#0284C7' },
            { tag: 'ANIMALI', main: 'gatto • Milo', sub: 'uccello, cane', bg: '#FFFBEB', border: '#D97706' },
            { tag: 'COSE', main: 'mela • libro', sub: 'città, Roma', bg: '#ECFDF5', border: '#059669' },
          ],
      226,
      320,
      220,
      26
    );

    drawPill(ctx, 130, 494, w - 260, 74, 22, '#FEF3C7', '#D97706', 4);
    ctx.fillStyle = '#92400E';
    ctx.font = '800 26px Montserrat, sans-serif';
    ctx.fillText(
      isEn ? '★ Nouns are the first big variable part of speech! ★' : '★ Il nome è una parte VARIABILE del discorso! ★',
      w / 2,
      532
    );
  } else if (slideIdx === 1) {
    // Ch 2: Comuni vs Propri (Regola della Maiuscola!)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 40px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'COMMON NOUNS vs PROPER NOUNS' : 'NOMI COMUNI E NOMI PROPRI', w / 2, 66);

    // Left panel: Nomi Comuni
    drawPill(ctx, 54, 148, 486, 336, 26, '#ECFDF5', '#059669', 5);
    drawPill(ctx, 76, 170, 442, 56, 16, '#059669');
    ctx.fillStyle = '#FFFFFF';
    fitText(ctx, isEn ? 'COMMON (lowercase)' : 'NOMI COMUNI (minuscola)', 297, 199, 412, 25, 800);

    ctx.fillStyle = '#065F46';
    fitText(ctx, isEn ? 'Any person, animal, or place:' : 'Indicano in modo generico:', 297, 258, 430, 23, 700, 'Inter, sans-serif');

    const commonList = isEn ? ['girl', 'cat', 'city', 'river'] : ['bambina', 'gatto', 'città', 'fiume'];
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillStyle = '#0F172A';
    commonList.forEach((word, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      drawPill(ctx, 84 + col * 222, 294 + row * 82, 204, 62, 16, '#FFFFFF', '#34D399', 3);
      ctx.fillStyle = '#0F172A';
      ctx.fillText(word, 186 + col * 222, 326 + row * 82);
    });

    // Right panel: Nomi Propri (GOLD CAPITAL!)
    drawPill(ctx, 580, 148, 486, 336, 26, '#FFFBEB', '#D97706', 6);
    drawPill(ctx, 602, 170, 442, 56, 16, '#D97706');
    ctx.fillStyle = '#FFFFFF';
    fitText(ctx, isEn ? 'PROPER (CAPITAL!)' : 'NOMI PROPRI (MAIUSCOLA!)', 823, 199, 412, 25, 800);

    ctx.fillStyle = '#92400E';
    fitText(ctx, isEn ? 'One unique, specific name:' : 'Indicano un elemento unico:', 823, 258, 430, 23, 700, 'Inter, sans-serif');

    const properList = isEn ? ['Elena', 'Milo', 'Rome', 'Po'] : ['Elena', 'Milo', 'Roma', 'Po'];
    properList.forEach((word, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = 610 + col * 222;
      const py = 294 + row * 82;
      drawPill(ctx, px, py, 204, 62, 16, '#FFFFFF', '#F59E0B', 4);
      // Highlight capital initial letter in crimson/gold!
      const first = word[0];
      const rest = word.slice(1);
      ctx.font = '800 34px Montserrat, sans-serif';
      const wAll = ctx.measureText(word).width;
      const wFirst = ctx.measureText(first).width;
      const startX = px + 102 - wAll / 2;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#DC2626';
      ctx.fillText(first, startX, py + 32);
      ctx.fillStyle = '#0F172A';
      ctx.fillText(rest, startX + wFirst, py + 32);
      ctx.textAlign = 'center';
    });

    // Golden Spelling Rule Footer (Indicazioni Nazionali)
    drawPill(ctx, 54, 506, w - 108, 72, 20, '#FEF2F2', '#DC2626', 4);
    ctx.fillStyle = '#991B1B';
    fitText(
      ctx,
      isEn ? '★ GOLDEN SPELLING RULE: Proper nouns ALWAYS start with a CAPITAL! ★' : '★ REGOLA D’ORO: I nomi propri si scrivono SEMPRE con la MAIUSCOLA! ★',
      w / 2,
      543,
      w - 156,
      25,
      800
    );
  } else if (slideIdx === 2) {
    // Ch 3: Genere, Numero & Concordanza con l'Articolo
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 40px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'GENDER, NUMBER & ARTICLE AGREEMENT' : 'GENERE, NUMERO E CONCORDANZA', w / 2, 66);

    // Left: GENERE (Maschile / Femminile)
    drawPill(ctx, 54, 148, 486, 338, 26, '#F5F3FF', '#7C3AED', 5);
    drawPill(ctx, 118, 170, 358, 54, 16, '#7C3AED');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'GENDER' : 'IL GENERE', 297, 198);

    drawPill(ctx, 84, 248, 426, 94, 18, '#E0F2FE', '#0284C7', 4);
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'MASCULINE' : 'MASCHILE', 297, 274);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText('il gatto  •  il maestro', 297, 314);

    drawPill(ctx, 84, 362, 426, 94, 18, '#FCE7F3', '#DB2777', 4);
    ctx.fillStyle = '#BE185D';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'FEMININE' : 'FEMMINILE', 297, 388);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText('la gatta  •  la maestra', 297, 428);

    // Right: NUMERO (Singolare / Plurale)
    drawPill(ctx, 580, 148, 486, 338, 26, '#EFF6FF', '#0284C7', 5);
    drawPill(ctx, 644, 170, 358, 54, 16, '#0284C7');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'NUMBER' : 'IL NUMERO', 823, 198);

    drawPill(ctx, 610, 248, 426, 94, 18, '#FFFBEB', '#D97706', 4);
    ctx.fillStyle = '#B45309';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'SINGULAR (1)' : 'SINGOLARE (uno solo)', 823, 274);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'one book  •  il libro' : 'il libro  •  la mela', 823, 314);

    drawPill(ctx, 610, 362, 426, 94, 18, '#ECFDF5', '#059669', 4);
    ctx.fillStyle = '#047857';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'PLURAL (many)' : 'PLURALE (tanti)', 823, 388);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'many books  •  i libri' : 'i libri  •  le mele', 823, 428);

    drawPill(ctx, 54, 506, w - 108, 72, 20, '#F3E8FF', '#7C3AED', 4);
    ctx.fillStyle = '#5B21B6';
    fitText(
      ctx,
      isEn ? 'Agreement: the article always matches the noun! (il → i, la → le)' : 'Concordanza: articolo e nome camminano sempre d’accordo! (il → i, la → le)',
      w / 2,
      543,
      w - 152,
      24,
      800
    );
  } else if (slideIdx === 3) {
    // Ch 4: Concreti, Astratti e Collettivi
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 40px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'CONCRETE, ABSTRACT & COLLECTIVE' : 'CONCRETI, ASTRATTI E COLLETTIVI', w / 2, 66);

    drawBadgeRow(
      ctx,
      isEn
        ? [
            { tag: 'CONCRETE', main: 'apple • book', sub: 'Seen & touched (5 senses)', bg: '#FEF2F2', border: '#DC2626' },
            { tag: 'ABSTRACT', main: 'joy • courage', sub: 'Ideas & heart feelings', bg: '#F5F3FF', border: '#8B5CF6' },
            { tag: 'COLLECTIVE', main: 'flock • class', sub: '1 word = a whole group!', bg: '#ECFDF5', border: '#059669' },
          ]
        : [
            { tag: 'CONCRETI', main: 'mela • libro', sub: 'Si percepiscono coi 5 sensi', bg: '#FEF2F2', border: '#DC2626' },
            { tag: 'ASTRATTI', main: 'amicizia • gioia', sub: 'Idee, emozioni, sentimenti', bg: '#F5F3FF', border: '#8B5CF6' },
            { tag: 'COLLETTIVI', main: 'stormo • classe', sub: 'Singolari ma indicano gruppi!', bg: '#ECFDF5', border: '#059669' },
          ],
      166,
      324,
      270,
      24
    );

    drawPill(ctx, 54, 480, w - 108, 88, 22, '#ECFDF5', '#059669', 4);
    ctx.fillStyle = '#065F46';
    fitText(
      ctx,
      isEn ? 'Examples: flock (birds) • forest (trees) • orchestra (musicians)' : 'Esempi collettivi: stormo (uccelli) • bosco (alberi) • gregge (pecore)',
      w / 2,
      525,
      w - 152,
      25,
      800
    );
  } else if (slideIdx === 4) {
    // Ch 5: Struttura — Primitivi, Alterati, Derivati, Composti
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 39px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'NOUN STRUCTURE: WORD FORGE!' : 'LA FORMA DEI NOMI: LA FUCINA DELLE PAROLE', w / 2, 66);

    // 2x2 crisp grid
    const cards = isEn
      ? [
          { tag: 'ROOT (PRIMITIVO)', ex: 'casa • libro', sub: 'Base word without add-ons', bg: '#FFFBEB', bd: '#D97706' },
          { tag: 'ALTERED (ALTERATO)', ex: 'casetta • casona', sub: 'Changes size or affection', bg: '#EFF6FF', bd: '#0284C7' },
          { tag: 'DERIVED (DERIVATO)', ex: 'libro → libreria', sub: 'New meaning, same root', bg: '#F5F3FF', bd: '#7C3AED' },
          { tag: 'COMPOUND (COMPOSTO)', ex: 'porta + penne = portapenne', sub: '2 words snapped together!', bg: '#ECFDF5', bd: '#059669' },
        ]
      : [
          { tag: 'PRIMITIVO', ex: 'casa  •  libro', sub: 'Parola base originale', bg: '#FFFBEB', bd: '#D97706' },
          { tag: 'ALTERATO', ex: 'casetta  •  casona', sub: 'Cambia misura o affetto', bg: '#EFF6FF', bd: '#0284C7' },
          { tag: 'DERIVATO', ex: 'libro → libreria', sub: 'Nuovo significato dalla radice', bg: '#F5F3FF', bd: '#7C3AED' },
          { tag: 'COMPOSTO', ex: 'porta + penne = portapenne', sub: 'Due parole unite insieme!', bg: '#ECFDF5', bd: '#059669' },
        ];

    cards.forEach((c, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 56 + col * 520;
      const y = 148 + row * 224;
      drawPill(ctx, x, y, 488, 198, 24, c.bg, c.bd, 5);
      drawPill(ctx, x + 44, y + 18, 400, 48, 14, c.bd);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 23px Montserrat, sans-serif';
      ctx.fillText(c.tag, x + 244, y + 43);
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 28px Montserrat, sans-serif';
      ctx.fillText(c.ex, x + 244, y + 108);
      ctx.fillStyle = '#475569';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText(c.sub, x + 244, y + 158);
    });
  } else if (slideIdx === 5) {
    // Ch 6a: Analisi Grammaticale — Sfida Lampo su "Milo"!
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? '★ GRAMMAR ANALYSIS CHALLENGE! ★' : '★ SFIDA DI ANALISI GRAMMATICALE! ★', w / 2, 66);

    drawPill(ctx, 90, 152, w - 180, 128, 26, '#FFFBEB', '#D97706', 6);
    ctx.fillStyle = '#92400E';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'ANALYZE THIS NOUN:' : 'ANALIZZA QUESTO NOME:', w / 2, 186);
    ctx.fillStyle = '#DC2626';
    ctx.font = '800 54px Montserrat, sans-serif';
    ctx.fillText('Milo', w / 2, 242);

    const questions = isEn
      ? [
          { q: 'Common or Proper?', a: '???' },
          { q: 'Person, Animal or Thing?', a: '???' },
          { q: 'Gender & Number?', a: '???' },
          { q: 'Concrete or Abstract?', a: '???' },
        ]
      : [
          { q: 'Comune o Proprio?', a: '???' },
          { q: 'Persona, Animale o Cosa?', a: '???' },
          { q: 'Genere e Numero?', a: '???' },
          { q: 'Concreto o Astratto?', a: '???' },
        ];

    questions.forEach((item, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 68 + col * 504;
      const y = 312 + row * 134;
      drawPill(ctx, x, y, 480, 112, 22, '#F8FAFC', '#94A3B8', 4);
      ctx.fillStyle = '#334155';
      ctx.font = '700 24px Inter, sans-serif';
      ctx.fillText(item.q, x + 240, y + 36);
      drawPill(ctx, x + 160, y + 58, 160, 40, 12, '#FEF3C7', '#F59E0B', 3);
      ctx.fillStyle = '#B45309';
      ctx.font = '800 24px Montserrat, sans-serif';
      ctx.fillText(item.a, x + 240, y + 79);
    });
  } else {
    // Ch 6b: Soluzione Completa di Analisi Grammaticale!
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? '★ SPOT ON! COMPLETE ANALYSIS ★' : '★ ESATTO! SCHEDA DI ANALISI GRAMMATICALE ★', w / 2, 66);

    drawPill(ctx, 64, 148, w - 128, 228, 28, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'MILO  =' : 'MILO  =', w / 2, 192);

    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText(
      isEn
        ? 'Proper Noun of Animal  •  Masculine  •  Singular'
        : 'Nome Proprio di Animale  •  Maschile  •  Singolare',
      w / 2,
      258
    );

    drawPill(ctx, 210, 304, w - 420, 52, 16, '#FEF3C7', '#D97706', 4);
    ctx.fillStyle = '#92400E';
    ctx.font = '800 25px Montserrat, sans-serif';
    ctx.fillText(
      isEn ? 'Concrete  •  ALWAYS CAPITAL LETTER! ✓' : 'Concreto  •  SEMPRE CON LA MAIUSCOLA! ✓',
      w / 2,
      331
    );

    // Quick bonus example on bottom!
    drawPill(ctx, 64, 412, w - 128, 162, 24, '#EFF6FF', '#0284C7', 5);
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'BONUS EXAMPLE — "BOOKS" (LIBRI):' : 'ESEMPIO BONUS — "I LIBRI":', w / 2, 454);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText(
      isEn
        ? 'Common Noun of Thing • Masculine • Plural • Concrete • Root ✓'
        : 'Nome Comune di Cosa • Maschile • Plurale • Concreto • Primitivo ✓',
      w / 2,
      516
    );
  }
}

function makeNameTagSprite(THREE, textIt, textEn, borderHex, bgHex = 'rgba(255, 253, 247, 0.96)', textHex = '#0F172A', scaleX = 3.2) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;

  const paint = (txt) => {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    drawPill(ctx, 20, 20, 472, 88, 28, bgHex, borderHex, 8);
    ctx.fillStyle = textHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let fs = 40;
    ctx.font = `800 ${fs}px Montserrat, sans-serif`;
    while (ctx.measureText(txt).width > 420 && fs > 22) {
      fs -= 2;
      ctx.font = `800 ${fs}px Montserrat, sans-serif`;
    }
    ctx.fillText(txt, 256, 66);
  };
  paint(textIt);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false, opacity: 0 });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scaleX, scaleX * (128 / 512), 1);
  return { sprite, texture, material, paint, textIt, textEn };
}

// ===========================================================================
// Lesson Factory (LESSON_SPEC.md contract)
// ===========================================================================
export function createLesson({ THREE, scene, renderer }) {
  const root = new THREE.Group();
  const disposables = [];
  const tGeo = (g) => { disposables.push(g); return g; };
  const tMat = (m) => { disposables.push(m); return m; };
  const tTex = (tx) => { disposables.push(tx); return tx; };
  const maxAniso = renderer?.capabilities?.getMaxAnisotropy ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;

  // Atmospheric lights & sky
  let skyMesh = null;
  let lanternLights = [];
  let crownLight = null;
  let crystalLight = null;
  let fireflies = null;
  let fireflyBase = [];
  let clouds = [];

  // Living Characters (Elena + Milo the Tabby Cat)
  let elena = null;
  let milo = null;
  let secondCat = null; // "la gatta" for Ch 3 Gender!

  // Props & Interactive Grammar Sculptures
  let appleGroup = null;
  let bookSingle = null;
  let bookPluralGroup = null;
  let miniColosseum = null; // "Roma" proper place noun!
  let crownGroup = null; // Golden Capital "M" Crown!
  let abstractGroup = null; // Translucent Crystal Spheres + Glowing Heart!
  let flockBirds = []; // Collective noun: "uno stormo"!
  let morphHouse = null; // Casetta <-> Casa <-> Casona!
  let compoundGroup = null; // Magnetic PORTA + PENNE blocks!
  let confetti = [];

  // Hero Atelier Board
  let boardGroup = null;
  let boardCanvas = null;
  let boardTex = null;

  // Floating Name Tags
  let tags = {};

  // Dirty-checking state for deterministic redraws
  let lastSlide = -1;
  let lastLang = '';

  function buildSkyDome() {
    // Custom GLSL Golden-Hour Storybook Sky Shader (rich atmospheric depth!)
    const skyGeo = tGeo(new THREE.SphereGeometry(140, 32, 24));
    const skyMat = tMat(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTopColor: { value: new THREE.Color(0x1e4e8c) },
          uMidColor: { value: new THREE.Color(0x5fa8e6) },
          uHorizonColor: { value: new THREE.Color(0xfcd9a8) },
          uSunDir: { value: new THREE.Vector3(0.42, 0.36, -0.83).normalize() },
        },
        vertexShader: `
          varying vec3 vWorldDir;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldDir = normalize(position);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uTopColor;
          uniform vec3 uMidColor;
          uniform vec3 uHorizonColor;
          uniform vec3 uSunDir;
          varying vec3 vWorldDir;
          void main() {
            vec3 d = normalize(vWorldDir);
            float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
            vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.46, 0.66, h));
            col = mix(col, uTopColor, smoothstep(0.66, 0.96, h));
            float sunDot = max(dot(d, uSunDir), 0.0);
            col += vec3(1.0, 0.88, 0.62) * pow(sunDot, 14.0) * 0.55;
            col += vec3(1.0, 0.96, 0.84) * pow(sunDot, 180.0) * 1.1;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    skyMesh = new THREE.Mesh(skyGeo, skyMat);
    root.add(skyMesh);
  }

  function buildAtelierEnvironment(woodTex) {
    // Raised Atelier Circular Courtyard Pedestal (y = 1.0 surface keeps characters safely above subtitles!)
    const floorTex = tTex(makeAtelierFloorTexture(THREE, maxAniso));
    const floorMat = tMat(new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.42, metalness: 0.12 }));
    const dais = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(14.5, 16.5, 2.0, 64)), floorMat);
    dais.position.set(0, 0.0, 1.2);
    dais.receiveShadow = true;
    root.add(dais);

    // Ornate carved brass rim around the Atelier platform
    const brassMat = tMat(new THREE.MeshStandardMaterial({ color: 0xd99b26, metalness: 0.82, roughness: 0.25 }));
    const daisRim = new THREE.Mesh(tGeo(new THREE.TorusGeometry(14.6, 0.14, 14, 72)), brassMat);
    daisRim.rotation.x = Math.PI / 2;
    daisRim.position.set(0, 1.0, 1.2);
    root.add(daisRim);

    // Surrounding lush valley grass & rolling golden-hour hills
    const valleyGrass = new THREE.Mesh(
      tGeo(new THREE.CircleGeometry(110, 48)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x3b7a47, roughness: 0.92 }))
    );
    valleyGrass.rotation.x = -Math.PI / 2;
    valleyGrass.position.y = -0.98;
    root.add(valleyGrass);

    const hillMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2f6b3e, roughness: 0.9 }));
    [[-24, -3, -24, 18, 8], [22, -3, -26, 20, 9.5], [0, -4, -34, 28, 10]].forEach(([hx, hy, hz, hr, hh]) => {
      const h = new THREE.Mesh(tGeo(new THREE.SphereGeometry(hr, 24, 16)), hillMat);
      h.scale.set(1.3, hh / hr, 0.75);
      h.position.set(hx, hy, hz);
      root.add(h);
    });

    // Sculpted Timber Pergola Pillars & Warm Glowing Brass Lanterns flanking the Atelier!
    const woodMat = tMat(new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72, metalness: 0.05 }));
    const glassLampMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.4,
        roughness: 0.18,
      })
    );

    [-10.6, 10.6].forEach((px) => {
      const post = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.32, 0.42, 7.6, 16)), woodMat);
      post.position.set(px, 4.8, -2.6);
      post.castShadow = true;

      const cap = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.1, 0.28, 1.1)), brassMat);
      cap.position.set(px, 8.65, -2.6);

      // Hanging brass lantern on arm
      const arm = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.5, 0.14, 0.14)), brassMat);
      arm.position.set(px + (px < 0 ? 0.7 : -0.7), 7.8, -2.6);

      const lx = px + (px < 0 ? 1.35 : -1.35);
      const lamp = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.24, 0.18, 0.56, 8)), glassLampMat);
      lamp.position.set(lx, 7.35, -2.6);

      const lampHat = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.36, 0.26, 8)), brassMat);
      lampHat.position.set(lx, 7.72, -2.6);

      const pLight = new THREE.PointLight(0xffb454, 12, 22, 1.6);
      pLight.position.set(lx, 7.2, -2.3);
      lanternLights.push(pLight);

      root.add(post, cap, arm, lamp, lampHat, pLight);
    });

    // Multi-canopy organic trees framing the garden
    const leafDark = tMat(new THREE.MeshStandardMaterial({ color: 0x256f3a, roughness: 0.82 }));
    const leafWarm = tMat(new THREE.MeshStandardMaterial({ color: 0x4ca64c, roughness: 0.78 }));
    [[-13.8, 1.0, -7.2, 1.25], [13.8, 1.0, -7.2, 1.3], [-9.2, 1.0, -11.8, 1.1], [9.6, 1.0, -11.4, 1.15]].forEach(([tx, ty, tz, s]) => {
      const tg = new THREE.Group();
      tg.position.set(tx, ty, tz);
      tg.scale.setScalar(s);
      const tr = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.28, 0.44, 3.2, 12)), woodMat);
      tr.position.y = 1.6;
      tr.castShadow = true;
      const b1 = new THREE.Mesh(tGeo(new THREE.DodecahedronGeometry(1.65, 1)), leafDark);
      b1.position.set(0, 3.6, 0);
      b1.castShadow = true;
      const b2 = new THREE.Mesh(tGeo(new THREE.DodecahedronGeometry(1.2, 1)), leafWarm);
      b2.position.set(0.95, 3.3, 0.5);
      const b3 = new THREE.Mesh(tGeo(new THREE.DodecahedronGeometry(1.1, 1)), leafWarm);
      b3.position.set(-0.9, 3.45, -0.35);
      tg.add(tr, b1, b2, b3);
      root.add(tg);
    });

    // Soft volumetric clouds in upper sky
    const cloudMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.9, transparent: true, opacity: 0.88 }));
    const puffGeo = tGeo(new THREE.SphereGeometry(1, 16, 12));
    [[-16, 13.5, -20, 1.5], [2, 14.5, -24, 1.7], [17, 12.8, -19, 1.3]].forEach(([cx, cy, cz, s], idx) => {
      const cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      cg.scale.setScalar(s);
      [[-1.1, 0, 0, 0.9], [0, 0.4, 0, 1.25], [1.1, 0.05, 0, 0.95], [0.2, -0.1, 0.5, 0.8]].forEach(([px, py, pz, pr]) => {
        const p = new THREE.Mesh(puffGeo, cloudMat);
        p.position.set(px, py, pz);
        p.scale.setScalar(pr);
        cg.add(p);
      });
      root.add(cg);
      clouds.push({ group: cg, baseX: cx, speed: 0.16 + idx * 0.06 });
    });

    // Floating golden fireflies / enchanted dust particles (depth & life!)
    const fCount = 160;
    const fPos = new Float32Array(fCount * 3);
    for (let i = 0; i < fCount; i += 1) {
      const ang = hash(i * 3.7) * Math.PI * 2;
      const rad = 3.0 + hash(i * 5.9) * 16.0;
      const x = Math.cos(ang) * rad;
      const y = 1.4 + hash(i * 8.1) * 11.5;
      const z = Math.sin(ang) * rad;
      fPos[i * 3] = x;
      fPos[i * 3 + 1] = y;
      fPos[i * 3 + 2] = z;
      fireflyBase.push({ x, y, z, sp: 0.25 + hash(i * 11.3) * 0.45 });
    }
    const fGeo = tGeo(new THREE.BufferGeometry());
    fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
    fireflies = new THREE.Points(
      fGeo,
      tMat(new THREE.PointsMaterial({ color: 0xfef08a, size: 0.16, transparent: true, opacity: 0.72 }))
    );
    root.add(fireflies);
  }

  function createElena() {
    const g = new THREE.Group();
    const skinMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf6c9a8, roughness: 0.58 }));
    const dressMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.62 }));
    const collarMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.5 }));
    const hairMat = tMat(new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.65 }));
    const shoeMat = tMat(new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.5 }));
    const eyeMat = tMat(new THREE.MeshBasicMaterial({ color: 0x111827 }));
    const glintMat = tMat(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const cheekMat = tMat(new THREE.MeshBasicMaterial({ color: 0xfb7185 }));

    // Sculpted dress & collar
    const skirt = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.32, 0.58, 0.96, 20)), dressMat);
    skirt.position.y = 0.96;
    skirt.castShadow = true;
    const collar = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.28, 0.06, 10, 20)), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.44;

    // Legs & boots
    const legGeo = tGeo(new THREE.CylinderGeometry(0.095, 0.085, 0.52, 12));
    [-0.16, 0.16].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, skinMat);
      leg.position.set(lx, 0.34, 0);
      const shoe = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.14, 12, 10)), shoeMat);
      shoe.scale.set(0.95, 0.65, 1.35);
      shoe.position.set(lx, 0.1, 0.04);
      g.add(leg, shoe);
    });

    // Head with catchlights, smile, hair & ribboned braid
    const headPivot = new THREE.Group();
    headPivot.position.y = 1.92;
    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.44, 24, 20)), skinMat);
    head.castShadow = true;
    headPivot.add(head);

    [-0.15, 0.15].forEach((ex) => {
      const eye = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.065, 12, 12)), eyeMat);
      eye.position.set(ex, 0.05, 0.39);
      const glint = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.024, 8, 8)), glintMat);
      glint.position.set(ex + 0.02, 0.075, 0.445);
      const cheek = new THREE.Mesh(tGeo(new THREE.CircleGeometry(0.07, 12)), cheekMat);
      cheek.position.set(ex * 1.45, -0.07, 0.4);
      cheek.rotation.y = ex > 0 ? 0.3 : -0.3;
      headPivot.add(eye, glint, cheek);
    });

    const smile = new THREE.Mesh(
      tGeo(new THREE.TorusGeometry(0.1, 0.02, 8, 16, Math.PI)),
      tMat(new THREE.MeshBasicMaterial({ color: 0x9f1239 }))
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.09, 0.41);
    headPivot.add(smile);

    const hair = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.465, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.58)), hairMat);
    hair.position.set(0, 0.04, -0.04);
    const bun = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.22, 14, 12)), hairMat);
    bun.position.set(0, 0.16, -0.44);
    const ribbon = new THREE.Mesh(
      tGeo(new THREE.TorusGeometry(0.16, 0.045, 8, 16)),
      tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 }))
    );
    ribbon.position.set(0, 0.16, -0.35);
    headPivot.add(hair, bun, ribbon);

    // Articulated arms
    const armGeo = tGeo(new THREE.CylinderGeometry(0.085, 0.075, 0.58, 12));
    const handGeo = tGeo(new THREE.SphereGeometry(0.095, 12, 12));
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.38, 1.38, 0);
    const lM = new THREE.Mesh(armGeo, dressMat);
    lM.position.y = -0.25;
    const lH = new THREE.Mesh(handGeo, skinMat);
    lH.position.y = -0.54;
    leftArm.add(lM, lH);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.38, 1.38, 0);
    const rM = new THREE.Mesh(armGeo, dressMat);
    rM.position.y = -0.25;
    const rH = new THREE.Mesh(handGeo, skinMat);
    rH.position.y = -0.54;
    rightArm.add(rM, rH);

    g.add(skirt, collar, headPivot, leftArm, rightArm);
    return { group: g, headPivot, leftArm, rightArm };
  }

  function createCat(furTex, collarHex, ribbonBow = false) {
    const g = new THREE.Group();
    const furMat = furTex
      ? tMat(new THREE.MeshStandardMaterial({ map: furTex, roughness: 0.78 }))
      : tMat(new THREE.MeshStandardMaterial({ color: 0xf5f5f4, roughness: 0.72 }));
    const earInnerMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfda4af, roughness: 0.6 }));
    const collarMat = tMat(new THREE.MeshStandardMaterial({ color: collarHex, roughness: 0.4 }));
    const goldMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 }));
    const eyeMat = tMat(new THREE.MeshBasicMaterial({ color: 0x059669 }));
    const pupilMat = tMat(new THREE.MeshBasicMaterial({ color: 0x111827 }));

    const body = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.36, 18, 16)), furMat);
    body.scale.set(0.92, 0.84, 1.42);
    body.position.set(0, 0.48, 0);
    body.castShadow = true;

    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.3, 18, 16)), furMat);
    head.position.set(0, 0.86, 0.36);

    // Pointed cat ears
    const earGeo = tGeo(new THREE.ConeGeometry(0.11, 0.24, 10));
    [-0.18, 0.18].forEach((ex) => {
      const ear = new THREE.Mesh(earGeo, furMat);
      ear.position.set(ex, 1.15, 0.34);
      ear.rotation.z = ex > 0 ? -0.22 : 0.22;
      g.add(ear);
    });

    // Nose & glowing emerald eyes
    const nose = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.045, 10, 10)), earInnerMat);
    nose.position.set(0, 0.83, 0.65);
    [-0.11, 0.11].forEach((ex) => {
      const eye = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.055, 10, 10)), eyeMat);
      eye.position.set(ex, 0.91, 0.61);
      const pupil = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.028, 8, 8)), pupilMat);
      pupil.position.set(ex, 0.91, 0.655);
      g.add(eye, pupil);
    });

    // Collar + Golden Medal
    const collar = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.24, 0.045, 8, 18)), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.66, 0.22);
    const medal = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 16)), goldMat);
    medal.rotation.x = Math.PI / 2;
    medal.position.set(0, 0.62, 0.47);

    if (ribbonBow) {
      const bow = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.26, 0.1, 0.08)), collarMat);
      bow.position.set(0, 1.16, 0.36);
      g.add(bow);
    }

    // 4 paws
    const pawGeo = tGeo(new THREE.CylinderGeometry(0.075, 0.068, 0.36, 10));
    [[-0.17, 0.26], [0.17, 0.26], [-0.17, -0.26], [0.17, -0.26]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(pawGeo, furMat);
      p.position.set(px, 0.18, pz);
      g.add(p);
    });

    // Expressive curling cat tail
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.56, -0.45);
    const tail = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.045, 0.062, 0.65, 10)), furMat);
    tail.position.set(0, 0.28, -0.1);
    tail.rotation.x = -0.35;
    tailPivot.add(tail);

    g.add(body, head, nose, collar, medal, tailPivot);
    return { group: g, tailPivot };
  }

  function createLeatherBook(coverHex) {
    const g = new THREE.Group();
    const coverMat = tMat(new THREE.MeshStandardMaterial({ color: coverHex, roughness: 0.45, metalness: 0.12 }));
    const pageMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 }));
    const goldMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.22 }));

    const cover = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.95, 0.26, 1.25)), coverMat);
    cover.castShadow = true;
    const pages = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.88, 0.2, 1.18)), pageMat);
    pages.position.x = 0.05;
    const spineBand1 = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.14, 0.28, 0.12)), goldMat);
    spineBand1.position.set(-0.44, 0, -0.32);
    const spineBand2 = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.14, 0.28, 0.12)), goldMat);
    spineBand2.position.set(-0.44, 0, 0.32);
    g.add(cover, pages, spineBand1, spineBand2);
    return g;
  }

  function buildProps(woodTex) {
    // 1. Organic PBR Apple (Ch 1 & Ch 4 Concrete!)
    appleGroup = new THREE.Group();
    appleGroup.position.set(2.4, 2.55, 3.6);
    const appleTex = tTex(makeAppleTexture(THREE));
    const appleMat = tMat(new THREE.MeshStandardMaterial({ map: appleTex, roughness: 0.26, metalness: 0.05 }));
    const appleBody = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.46, 24, 20)), appleMat);
    appleBody.scale.set(1.06, 0.94, 1.06);
    appleBody.castShadow = true;
    const stem = new THREE.Mesh(
      tGeo(new THREE.CylinderGeometry(0.03, 0.04, 0.28, 8)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.85 }))
    );
    stem.position.set(0, 0.5, 0);
    stem.rotation.z = 0.18;
    const leaf = new THREE.Mesh(
      tGeo(new THREE.SphereGeometry(0.18, 12, 10)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5 }))
    );
    leaf.scale.set(1.4, 0.35, 0.7);
    leaf.position.set(0.18, 0.54, 0);
    leaf.rotation.z = 0.35;
    appleGroup.add(appleBody, stem, leaf);
    root.add(appleGroup);

    // 2. Single Book ("il libro" — Ch 1 & Ch 3 Singular) + Stack of 3 Books ("i libri" — Ch 3 Plural!)
    bookSingle = createLeatherBook(0xb91c1c);
    bookSingle.position.set(1.75, 2.25, 3.6);
    root.add(bookSingle);

    bookPluralGroup = new THREE.Group();
    bookPluralGroup.position.set(4.1, 1.9, 3.6);
    const b1 = createLeatherBook(0x1d4ed8);
    const b2 = createLeatherBook(0x059669);
    b2.position.set(0.06, 0.28, -0.04);
    b2.rotation.y = 0.18;
    const b3 = createLeatherBook(0xd97706);
    b3.position.set(-0.04, 0.56, 0.05);
    b3.rotation.y = -0.14;
    bookPluralGroup.add(b1, b2, b3);
    root.add(bookPluralGroup);

    // 3. Miniature Travertine Colosseum for "ROMA" (Proper Noun of Place — Ch 2!)
    miniColosseum = new THREE.Group();
    miniColosseum.position.set(5.4, 1.0, 2.6);
    const travMat = tMat(new THREE.MeshStandardMaterial({ color: 0xe7d6b9, roughness: 0.78 }));
    const colRing1 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.15, 1.22, 0.72, 24, 1, true)), travMat);
    colRing1.position.y = 0.36;
    colRing1.material.side = THREE.DoubleSide;
    const colRing2 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.12, 1.15, 0.58, 24, 1, true, 0, Math.PI * 1.45)), travMat);
    colRing2.position.y = 1.0;
    const colBase = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.3, 1.38, 0.16, 28)), travMat);
    colBase.position.y = 0.08;
    miniColosseum.add(colBase, colRing1, colRing2);
    root.add(miniColosseum);

    // 4. Golden Capital "M" Crown descending over Proper Nouns (Ch 2!)
    crownGroup = new THREE.Group();
    crownGroup.position.set(0, 3.45, 3.8);
    const goldMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.88, roughness: 0.18, emissive: 0xb45309, emissiveIntensity: 0.28 }));
    const rubyMat = tMat(new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0xbe123c, emissiveIntensity: 0.5, roughness: 0.15 }));
    const band = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.62, 0.11, 14, 32)), goldMat);
    band.rotation.x = Math.PI / 2;
    crownGroup.add(band);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.16, 0.55, 8)), goldMat);
      spike.position.set(Math.cos(a) * 0.6, 0.3, Math.sin(a) * 0.6);
      const gem = new THREE.Mesh(tGeo(new THREE.OctahedronGeometry(0.08, 0)), rubyMat);
      gem.position.set(Math.cos(a) * 0.6, 0.6, Math.sin(a) * 0.6);
      crownGroup.add(spike, gem);
    }
    crownLight = new THREE.PointLight(0xfbbf24, 0, 12, 1.6);
    crownGroup.add(crownLight);
    root.add(crownGroup);

    // 5. Abstract Noun Crystal Spheres + Glowing Inner Heart ("Amicizia", "Gioia" — Ch 4!)
    abstractGroup = new THREE.Group();
    abstractGroup.position.set(-2.5, 2.9, 3.5);
    const crystalMat = tMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc4b5fd,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.28,
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.58,
      })
    );
    const orb = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.74, 28, 24)), crystalMat);
    const coreMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.9, roughness: 0.2 }));
    const coreOct = new THREE.Mesh(tGeo(new THREE.OctahedronGeometry(0.32, 0)), coreMat);
    const halo = new THREE.Mesh(
      tGeo(new THREE.TorusGeometry(0.95, 0.035, 10, 36)),
      tMat(new THREE.MeshBasicMaterial({ color: 0xddd6fe, transparent: true, opacity: 0.7 }))
    );
    halo.rotation.x = 1.1;
    crystalLight = new THREE.PointLight(0xa855f7, 0, 10, 1.5);
    abstractGroup.add(orb, coreOct, halo, crystalLight);
    root.add(abstractGroup);

    // 6. Collective Noun: Animated V-Formation Flock of 7 Birds ("uno stormo" — Ch 4!)
    const birdBodyMat = tMat(new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.45 }));
    const birdWingMat = tMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45 }));
    const bBodyGeo = tGeo(new THREE.ConeGeometry(0.11, 0.42, 10));
    const bWingGeo = tGeo(new THREE.BoxGeometry(0.42, 0.04, 0.16));
    for (let i = 0; i < 7; i += 1) {
      const bg = new THREE.Group();
      const bd = new THREE.Mesh(bBodyGeo, birdBodyMat);
      bd.rotation.x = Math.PI / 2;
      const lw = new THREE.Group();
      const lwm = new THREE.Mesh(bWingGeo, birdWingMat);
      lwm.position.x = -0.2;
      lw.add(lwm);
      const rw = new THREE.Group();
      const rwm = new THREE.Mesh(bWingGeo, birdWingMat);
      rwm.position.x = 0.2;
      rw.add(rwm);
      bg.add(bd, lw, rw);
      root.add(bg);
      flockBirds.push({ group: bg, lw, rw, idx: i });
    }

    // 7. Morphing 3D Storybook House ("casetta" <-> "casa" <-> "casona" — Ch 5!)
    morphHouse = new THREE.Group();
    morphHouse.position.set(-2.5, 1.0, 3.4);
    const wallMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.78 }));
    const roofMat = tMat(new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.65 }));
    const doorMat = tMat(new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.7 }));
    const winMat = tMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.2 }));

    const hBody = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.4, 1.15, 1.25)), wallMat);
    hBody.position.y = 0.58;
    hBody.castShadow = true;
    const hRoof = new THREE.Mesh(tGeo(new THREE.ConeGeometry(1.16, 0.78, 4)), roofMat);
    hRoof.position.y = 1.54;
    hRoof.rotation.y = Math.PI / 4;
    hRoof.castShadow = true;
    const hDoor = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.36, 0.62, 0.08)), doorMat);
    hDoor.position.set(0, 0.31, 0.63);
    const hWinL = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.28, 0.28, 0.08)), winMat);
    hWinL.position.set(-0.42, 0.72, 0.63);
    const hWinR = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.28, 0.28, 0.08)), winMat);
    hWinR.position.set(0.42, 0.72, 0.63);
    morphHouse.add(hBody, hRoof, hDoor, hWinL, hWinR);
    root.add(morphHouse);

    // 8. Magnetic Compound Word Blocks ("PORTA" + "PENNE" -> "PORTAPENNE" — Ch 5!)
    compoundGroup = new THREE.Group();
    compoundGroup.position.set(2.3, 2.45, 3.6);
    const texA = tTex(makeBlockLabelTexture(THREE, 'PORTA', '#EFF6FF', '#0284C7', '#0369A1'));
    const texB = tTex(makeBlockLabelTexture(THREE, 'PENNE', '#ECFDF5', '#059669', '#047857'));
    const blkA = new THREE.Mesh(
      tGeo(new THREE.BoxGeometry(1.75, 0.88, 0.5)),
      tMat(new THREE.MeshStandardMaterial({ map: texA, roughness: 0.35, metalness: 0.1 }))
    );
    const blkB = new THREE.Mesh(
      tGeo(new THREE.BoxGeometry(1.75, 0.88, 0.5)),
      tMat(new THREE.MeshStandardMaterial({ map: texB, roughness: 0.35, metalness: 0.1 }))
    );
    compoundGroup.add(blkA, blkB);
    compoundGroup.userData = { blkA, blkB };
    root.add(compoundGroup);
  }

  function buildAtelierBoard(woodTex) {
    boardGroup = new THREE.Group();
    boardGroup.position.set(0, 6.72, 1.6);

    boardCanvas = document.createElement('canvas');
    boardCanvas.width = 1120;
    boardCanvas.height = 624;
    boardTex = tTex(new THREE.CanvasTexture(boardCanvas));
    boardTex.colorSpace = THREE.SRGBColorSpace;
    boardTex.anisotropy = maxAniso;

    const plane = new THREE.Mesh(
      tGeo(new THREE.PlaneGeometry(8.35, 4.65)),
      tMat(new THREE.MeshBasicMaterial({ map: boardTex, transparent: true, opacity: 1, side: THREE.DoubleSide }))
    );

    // Sculpted wooden & brass backing frame for true 3D depth!
    const frameMat = tMat(new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.62 }));
    const frame = new THREE.Mesh(tGeo(new THREE.BoxGeometry(8.56, 4.86, 0.18)), frameMat);
    frame.position.z = -0.11;
    frame.castShadow = true;

    boardGroup.add(frame, plane);
    root.add(boardGroup);
  }

  function refreshBoards(slideIdx, lang) {
    if (slideIdx !== lastSlide || lang !== lastLang) {
      drawAtelierBoard(boardCanvas, slideIdx, lang);
      boardTex.needsUpdate = true;
    }
    if (lang !== lastLang) {
      const isEn = lang === 'en';
      Object.values(tags).forEach((tg) => {
        tg.paint(isEn ? tg.textEn : tg.textIt);
        tg.texture.needsUpdate = true;
      });
    }
    lastSlide = slideIdx;
    lastLang = lang;
  }

  function init() {
    scene.fog = new THREE.FogExp2(0xe6c79c, 0.0062);

    // Multi-point cinematic lighting (Key + Hemisphere + Rim + dynamic accents!)
    const hemi = new THREE.HemisphereLight(0xfff4d6, 0x3b6e4c, 0.92);
    const keyLight = new THREE.DirectionalLight(0xffebd0, 2.05);
    keyLight.position.set(16, 24, 18);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -18;
    keyLight.shadow.camera.right = 18;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -18;
    keyLight.shadow.bias = -0.0005;

    // Cool blue-violet Rim Light from behind to carve 3D silhouettes cleanly!
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.05);
    rimLight.position.set(-14, 12, -18);
    root.add(hemi, keyLight, rimLight);

    const woodTex = tTex(makeWoodTexture(THREE));
    const tabbyTex = tTex(makeTabbyFurTexture(THREE));

    buildSkyDome();
    buildAtelierEnvironment(woodTex);

    // Characters standing on the sunlit Atelier courtyard (y = 1.0)
    elena = createElena();
    elena.group.position.set(-5.2, 1.0, 2.6);
    elena.group.rotation.y = 0.36;
    root.add(elena.group);

    milo = createCat(tabbyTex, 0xdc2626, false);
    milo.group.position.set(0.0, 1.0, 3.8);
    milo.group.rotation.y = -0.15;
    root.add(milo.group);

    secondCat = createCat(null, 0xec4899, true);
    secondCat.group.position.set(-2.2, 1.0, 3.8);
    secondCat.group.rotation.y = 0.25;
    root.add(secondCat.group);

    buildProps(woodTex);
    buildAtelierBoard(woodTex);

    // Floating crisp bilingual 3D tags (zero overlap with main board!)
    tags.elena = makeNameTagSprite(THREE, 'Elena  (Proprio)', 'Elena  (Proper)', '#D97706', '#FFFBEB', '#92400E', 3.4);
    tags.elena.sprite.position.set(-5.2, 3.72, 2.7);

    tags.milo = makeNameTagSprite(THREE, 'Milo  (Proprio)', 'Milo  (Proper)', '#DC2626', '#FEF2F2', '#991B1B', 3.4);
    tags.milo.sprite.position.set(0.0, 3.72, 3.85);

    tags.roma = makeNameTagSprite(THREE, 'Roma  (Città)', 'Rome  (City)', '#D97706', '#FFFBEB', '#92400E', 3.1);
    tags.roma.sprite.position.set(5.4, 2.95, 2.6);

    tags.stormo = makeNameTagSprite(THREE, 'uno stormo  (Collettivo)', 'a flock  (Collective)', '#059669', '#ECFDF5', '#065F46', 4.1);
    tags.stormo.sprite.position.set(0, 4.0, 3.2);

    Object.values(tags).forEach((tg) => {
      disposables.push(tg.texture, tg.material);
      root.add(tg.sprite);
    });

    // Celebration golden & colorful confetti stars (Ch 6 Finale)
    const cGeo = tGeo(new THREE.OctahedronGeometry(0.14, 0));
    const cCols = [0xfbbf24, 0x38bdf8, 0x34d399, 0xf43f5e, 0xa855f7];
    for (let i = 0; i < 64; i += 1) {
      const m = tMat(new THREE.MeshBasicMaterial({ color: cCols[i % cCols.length], transparent: true, opacity: 0 }));
      const mesh = new THREE.Mesh(cGeo, m);
      root.add(mesh);
      confetti.push({
        mesh,
        mat: m,
        bx: (hash(i * 4.1) - 0.5) * 16,
        by: 4 + hash(i * 6.7) * 9,
        bz: -1 + hash(i * 8.3) * 7,
        fall: 1.4 + hash(i * 9.7) * 2.1,
        spin: 2.5 + hash(i * 12.1) * 4.5,
      });
    }

    refreshBoards(0, 'it');
    scene.add(root);
  }

  function update(timeSec, _dt, state = {}) {
    const lang = state.lang === 'en' ? 'en' : 'it';

    // 1. Determine current board slide
    let slideIdx = 0;
    if (timeSec >= 111.2) slideIdx = 6; // Grammar Analysis Solution!
    else if (timeSec >= 101.0) slideIdx = 5; // Grammar Analysis Quiz!
    else if (timeSec >= 80.0) slideIdx = 4; // Structure (Primitivi/Alterati/Derivati/Composti)
    else if (timeSec >= 59.0) slideIdx = 3; // Concrete, Abstract, Collective
    else if (timeSec >= 39.0) slideIdx = 2; // Gender & Number
    else if (timeSec >= 18.0) slideIdx = 1; // Common & Proper

    refreshBoards(slideIdx, lang);

    // 2. Ambient alive world: drifting clouds, fireflies, flickering warm lanterns
    clouds.forEach((c) => {
      c.group.position.x = c.baseX + Math.sin(timeSec * 0.12 * c.speed) * 2.5;
    });
    lanternLights.forEach((lt, i) => {
      lt.intensity = 11.5 + Math.sin(timeSec * 5.2 + i * 2.1) * 1.4;
    });
    if (fireflies) {
      const attr = fireflies.geometry.attributes.position;
      for (let i = 0; i < fireflyBase.length; i += 1) {
        const b = fireflyBase[i];
        const y = ((b.y + timeSec * b.sp) % 12 + 12) % 12 + 1.2;
        attr.setXYZ(i, b.x + Math.sin(timeSec * 0.7 + i) * 0.35, y, b.z + Math.cos(timeSec * 0.6 + i) * 0.35);
      }
      attr.needsUpdate = true;
    }

    // 3. Living Characters: Elena, Milo & Sister Cat ("la gatta")
    const celebrate = timeSec >= 111.2;
    if (elena) {
      elena.group.position.y = 1.0 + (celebrate ? Math.abs(Math.sin(timeSec * 6.5)) * 0.55 : Math.abs(Math.sin(timeSec * 2.1)) * 0.05);
      elena.rightArm.rotation.z = celebrate ? 2.3 + Math.sin(timeSec * 7.2) * 0.3 : 1.75 + Math.sin(timeSec * 3.2) * 0.22;
      elena.leftArm.rotation.z = celebrate ? -2.3 - Math.sin(timeSec * 7.2) * 0.3 : -0.25 - Math.sin(timeSec * 2.0) * 0.08;
      elena.headPivot.rotation.z = Math.sin(timeSec * 1.9) * 0.06;
    }

    if (milo) {
      milo.tailPivot.rotation.z = Math.sin(timeSec * 4.5) * 0.45;
      const miloHop = celebrate ? Math.abs(Math.sin(timeSec * 7.0)) * 0.42 : Math.abs(Math.sin(timeSec * 2.8)) * 0.04;
      milo.group.position.y = 1.0 + miloHop;
      milo.group.rotation.y = -0.15 + Math.sin(timeSec * 1.3) * 0.14;
    }

    if (secondCat) {
      const w = smoothWindow(timeSec, 39.2, 40.4, 57.6, 58.8);
      secondCat.group.visible = w > 0.01;
      secondCat.group.scale.setScalar(easeOutBack(w));
      secondCat.tailPivot.rotation.z = Math.cos(timeSec * 4.8) * 0.45;
    }

    // 4. Story Props Choreography
    if (appleGroup) {
      const w = Math.max(smoothWindow(timeSec, 9.2, 10.4, 17.5, 18.2), smoothWindow(timeSec, 59.2, 60.4, 78.6, 79.8));
      appleGroup.visible = w > 0.01;
      appleGroup.scale.setScalar(easeOutBack(w));
      appleGroup.rotation.y = timeSec * 1.1;
      appleGroup.position.y = 2.55 + Math.sin(timeSec * 2.4) * 0.14;
    }

    if (bookSingle) {
      const w = Math.max(smoothWindow(timeSec, 9.5, 10.8, 17.5, 18.2), smoothWindow(timeSec, 48.8, 50.0, 58.0, 59.0));
      bookSingle.visible = w > 0.01;
      bookSingle.scale.setScalar(easeOutBack(w));
      bookSingle.rotation.y = Math.sin(timeSec * 1.2) * 0.35;
      // Cleanly placed on left in Ch 1, paired with plural stack on right in Ch 3 (zero cat overlap!)
      bookSingle.position.x = timeSec < 25 ? -2.3 : 1.75;
      bookSingle.position.y = 2.25 + Math.cos(timeSec * 2.2) * 0.12;
    }

    if (bookPluralGroup) {
      const w = smoothWindow(timeSec, 50.2, 51.6, 58.0, 59.0);
      bookPluralGroup.visible = w > 0.01;
      bookPluralGroup.scale.setScalar(easeOutBack(w));
      bookPluralGroup.rotation.y = timeSec * 0.65;
    }

    if (miniColosseum) {
      const w = smoothWindow(timeSec, 28.4, 29.6, 38.2, 39.2);
      miniColosseum.visible = w > 0.01;
      miniColosseum.scale.setScalar(easeOutBack(w));
      miniColosseum.rotation.y = timeSec * 0.35;
    }

    if (crownGroup) {
      const w = Math.max(smoothWindow(timeSec, 28.6, 29.8, 38.2, 39.2), smoothWindow(timeSec, 111.2, 112.2, 121.5, 123));
      crownGroup.visible = w > 0.01;
      crownGroup.scale.setScalar(easeOutBack(w) * 0.86);
      crownGroup.position.set(0.0, lerp(3.9, 2.52, easeOutCubic(w)) + Math.sin(timeSec * 2.6) * 0.08, 3.8);
      crownGroup.rotation.y = timeSec * 1.2;
      if (crownLight) crownLight.intensity = w * 14;
    }

    if (abstractGroup) {
      const w = smoothWindow(timeSec, 63.0, 64.5, 78.8, 79.8);
      abstractGroup.visible = w > 0.01;
      abstractGroup.scale.setScalar(easeOutBack(w));
      abstractGroup.rotation.y = timeSec * 1.1;
      abstractGroup.position.y = 2.85 + Math.sin(timeSec * 2.2) * 0.18;
      if (crystalLight) crystalLight.intensity = w * 12;
    }

    // Collective Flock of 7 Birds flying in V-formation across the stage (Ch 4!)
    const flockW = smoothWindow(timeSec, 69.5, 71.0, 79.0, 80.2);
    flockBirds.forEach((b) => {
      b.group.visible = flockW > 0.01;
      if (flockW > 0.01) {
        const u = ((timeSec - 69.5) * 0.14) % 1;
        const leadX = lerp(-9.5, 9.5, u);
        const rank = Math.ceil(b.idx / 2);
        const side = b.idx % 2 === 0 ? 1 : -1;
        b.group.position.set(
          leadX - rank * 0.72,
          3.45 + Math.sin(timeSec * 2.4 + b.idx) * 0.18 + rank * 0.14,
          3.1 + side * rank * 0.55
        );
        b.group.rotation.y = Math.PI / 2;
        const flap = Math.sin(timeSec * 13.0 + b.idx * 0.7) * 0.65;
        b.lw.rotation.z = flap;
        b.rw.rotation.z = -flap;
      }
    });

    // Morphing House: casetta (small) -> casa -> casona (huge!) (Ch 5!)
    if (morphHouse) {
      const w = smoothWindow(timeSec, 80.2, 81.4, 99.6, 100.8);
      morphHouse.visible = w > 0.01;
      // Smoothly shrink for "casetta" (~84-87s) then grow big for "casona" (~87-91s)!
      const smallDip = smoothWindow(timeSec, 83.4, 84.5, 86.2, 87.2);
      const bigGrow = smoothWindow(timeSec, 87.2, 88.4, 92.0, 94.0);
      const morphScale = 1.0 - smallDip * 0.42 + bigGrow * 0.55;
      morphHouse.scale.setScalar(easeOutBack(w) * morphScale);
      morphHouse.rotation.y = Math.sin(timeSec * 0.8) * 0.25;
    }

    // Magnetic Compound Blocks snapping together ("PORTA" + "PENNE" -> "PORTAPENNE"!)
    if (compoundGroup) {
      const w = smoothWindow(timeSec, 90.8, 92.0, 99.8, 100.8);
      compoundGroup.visible = w > 0.01;
      compoundGroup.scale.setScalar(easeOutBack(w));
      const snap = easeOutBack(clamp01((timeSec - 95.4) / 0.8));
      const sep = lerp(1.55, 0.88, snap);
      compoundGroup.userData.blkA.position.x = -sep;
      compoundGroup.userData.blkB.position.x = sep;
      compoundGroup.position.y = 2.45 + Math.sin(timeSec * 2.2) * 0.1;
    }

    // 5. Floating Board subtle breath
    if (boardGroup) {
      boardGroup.position.y = 6.72 + Math.sin(timeSec * 1.3) * 0.05;
    }

    // 6. Floating Name Tags visibility
    tags.elena.material.opacity = Math.max(smoothWindow(timeSec, 28.2, 29.4, 38.2, 39.2), smoothWindow(timeSec, 111.5, 112.5, 121.5, 123));
    tags.milo.material.opacity = Math.max(smoothWindow(timeSec, 28.4, 29.6, 38.2, 39.2), smoothWindow(timeSec, 101.2, 102.4, 121.5, 123));
    tags.roma.material.opacity = smoothWindow(timeSec, 28.8, 30.0, 38.2, 39.2);
    tags.stormo.material.opacity = smoothWindow(timeSec, 70.2, 71.4, 78.6, 79.8);

    // 7. Celebration Confetti Stars (Ch 6 Finale)
    const confW = smoothWindow(timeSec, 111.2, 112.2, 121.2, 122.5);
    confetti.forEach((c) => {
      c.mat.opacity = confW * 0.92;
      if (confW > 0.01) {
        const dt = timeSec - 111.2;
        const y = ((c.by - dt * c.fall) % 11 + 11) % 11 + 1.4;
        c.mesh.position.set(c.bx + Math.sin(timeSec * 2.2 + c.spin) * 0.5, y, c.bz);
        c.mesh.rotation.set(timeSec * c.spin, timeSec * c.spin * 0.8, 0);
      }
    });
  }

  function dispose() {
    scene.remove(root);
    disposables.forEach((d) => {
      if (d && typeof d.dispose === 'function') d.dispose();
    });
    disposables.length = 0;
  }

  return { init, update, dispose };
}
