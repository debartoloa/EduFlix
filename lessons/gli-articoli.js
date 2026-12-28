export const manifest = {
  id: 'gli-articoli',
  title: 'Gli Articoli: Le Chiavi delle Parole',
  titleEn: 'Italian Articles: The Keys to Nouns',
  durationSec: 116,
  chapters: [
    { id: 'chiave', startSec: 0, title: 'La Chiave del Nome', titleEn: 'The Key to Nouns' },
    { id: 'determinativi', startSec: 18, title: 'Articoli Determinativi', titleEn: 'Definite Articles' },
    { id: 'elisione', startSec: 38, title: "L'Apostrofo: L'", titleEn: "Elision: L'" },
    { id: 'indeterminativi', startSec: 56, title: "Indeterminativi: UN / UN'", titleEn: "Indefinite: UN / UN'" },
    { id: 'partitivi', startSec: 76, title: 'Articoli Partitivi', titleEn: 'Partitive Articles' },
    { id: 'sfida', startSec: 95, title: 'Sfida Finale!', titleEn: 'Final Challenge!' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 9.0,
      it: 'Benvenuti nella Biblioteca delle Chiavi! Oggi scopriamo gli articoli: piccole paroline magiche che stanno sempre davanti a un nome.',
      en: 'Welcome to the Library of Keys! Today we discover articles: little magic words that always stand right in front of a noun.',
    },
    {
      startSec: 9.5,
      endSec: 17.5,
      it: "Come una chiave apre il suo scrigno, l'articolo va sempre d'accordo con il nome: maschile o femminile, singolare o plurale!",
      en: 'Just like a key unlocks its chest, an article always matches its noun: masculine or feminine, singular or plural!',
    },
    {
      startSec: 18.3,
      endSec: 27.5,
      it: 'Iniziamo dagli articoli determinativi: il, lo, la al singolare, e i, gli, le al plurale. Li usiamo quando parliamo di qualcosa di preciso e conosciuto!',
      en: 'Let us start with definite articles: il, lo, la in the singular, and i, gli, le in the plural. We use them for something specific and known!',
    },
    {
      startSec: 28.0,
      endSec: 37.5,
      it: 'Attenzione al trucco di lo e gli: li scegliamo davanti alle parole che iniziano con z, gn, ps, oppure s seguita da consonante, come lo zaino e gli zaini!',
      en: 'Watch the trick for lo and gli: we pick them before words starting with z, gn, ps, or s plus a consonant, like lo zaino and gli zaini!',
    },
    {
      startSec: 38.3,
      endSec: 47.0,
      it: "E se il nome singolare inizia per vocale? Ecco la magia dell'apostrofo! Lo e la perdono la vocale finale e diventano elle apostrofo: l'albero e l'isola.",
      en: "What if a singular noun starts with a vowel? Here comes the magic apostrophe! Lo and la drop their last vowel and become l': l'albero and l'isola.",
    },
    {
      startSec: 47.5,
      endSec: 55.5,
      it: "Ricorda bene: l'apostrofo si usa solo al singolare! Al plurale torna tutto intero: gli alberi e le isole.",
      en: 'Remember carefully: the apostrophe is only for the singular! In the plural the full articles return: gli alberi and le isole.',
    },
    {
      startSec: 56.3,
      endSec: 65.5,
      it: "Ora scopriamo gli articoli indeterminativi: un, uno, una e un con l'apostrofo! A differenza dei determinativi, indicano un oggetto qualsiasi tra tanti, non uno preciso!",
      en: "Now let us meet indefinite articles: un, uno, una, and un'! Unlike definite articles, they point to any one item among many, not a specific one!",
    },
    {
      startSec: 66.0,
      endSec: 75.5,
      it: "Ecco il segreto più importante per il tuo quaderno: con i nomi maschili non si mette mai l'apostrofo, come un orso! Con i nomi femminili davanti a vocale serve sempre, come un'isola!",
      en: "Here is the most important notebook secret: masculine nouns never take an apostrophe, like un orso! Feminine nouns before a vowel always need it, like un'isola!",
    },
    {
      startSec: 76.3,
      endSec: 85.5,
      it: 'E per il plurale degli indeterminativi, o per dire una piccola quantità? Arrivano gli articoli partitivi: del, dello, della, dei, degli e delle!',
      en: 'What about the plural of indefinite articles, or a small amount? Here come partitive articles: del, dello, della, dei, degli, and delle!',
    },
    {
      startSec: 86.0,
      endSec: 94.5,
      it: "Il trucco per riconoscerli è facilissimo: sostituiscili con un po' di oppure alcuni! Del pane significa un po' di pane; dei fiori significa alcuni fiori!",
      en: 'The trick to spot them is super easy: swap them with some or a few! Del pane means some bread; dei fiori means some flowers!',
    },
    {
      startSec: 95.3,
      endSec: 105.0,
      it: "Sfida finale! Davanti al nome femminile aquila scrivi un oppure un con l'apostrofo? E davanti al nome maschile elefante? Pensaci un attimo...",
      en: "Final challenge! Before the feminine noun aquila do you write un or un'? And before the masculine noun elefante? Think for a second...",
    },
    {
      startSec: 105.6,
      endSec: 115.4,
      it: "Bravissimo! Un'aquila vuole l'apostrofo perché è femminile, mentre un elefante non lo vuole mai perché è maschile! Ora sei un vero maestro degli articoli!",
      en: "Awesome! Un'aquila needs the apostrophe because it is feminine, while un elefante never takes one because it is masculine! You are now a true master of articles!",
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.44 },
    { atSec: 10.6, type: 'nuclear_lock', gain: 0.46 },
    { atSec: 18.1, type: 'transition', gain: 0.45 },
    { atSec: 24.4, type: 'pulse', gain: 0.38 },
    { atSec: 30.2, type: 'photon_emit', gain: 0.44 },
    { atSec: 38.1, type: 'transition', gain: 0.46 },
    { atSec: 42.2, type: 'whoosh', duration: 0.85, gain: 0.42 },
    { atSec: 44.0, type: 'photon_emit', gain: 0.48 },
    { atSec: 50.0, type: 'pulse', gain: 0.4 },
    { atSec: 56.1, type: 'transition', gain: 0.45 },
    { atSec: 60.5, type: 'pulse', gain: 0.38 },
    { atSec: 67.5, type: 'nuclear_lock', gain: 0.45 },
    { atSec: 72.0, type: 'photon_emit', gain: 0.48 },
    { atSec: 76.1, type: 'transition', gain: 0.45 },
    { atSec: 86.2, type: 'orbit_hum', gain: 0.36 },
    { atSec: 90.5, type: 'chime', gain: 0.42 },
    { atSec: 95.1, type: 'transition', gain: 0.48 },
    { atSec: 105.4, type: 'nuclear_lock', gain: 0.5 },
    { atSec: 105.9, type: 'chime', gain: 0.52 },
    { atSec: 114.2, type: 'chime', gain: 0.38 },
  ],
  cameraKeyframes: [
    // Ch 1: Grand Library reveal -> glide onto Magnetic Concordance Rail
    { atSec: 0, position: [12.0, 7.6, 19.2], target: [0, 3.2, 0] },
    { atSec: 8.4, position: [3.8, 3.8, 10.4], target: [0, 2.2, 2.0] },
    { atSec: 16.6, position: [-2.6, 4.2, 12.0], target: [0, 2.9, 0.4] },
    // Ch 2: Definite Articles Brass Carousel (Book, Backpack S+cons/Z, Apple)
    { atSec: 19.2, position: [0, 4.9, 13.8], target: [0, 3.7, -1.5] },
    { atSec: 25.0, position: [-5.0, 3.4, 9.6], target: [-2.2, 2.0, 1.8] },
    { atSec: 30.5, position: [5.2, 3.5, 9.6], target: [2.2, 2.1, 1.8] },
    { atSec: 36.6, position: [1.6, 4.4, 12.6], target: [0, 3.1, 0.2] },
    // Ch 3: Elision Altar (L' Crystal Gem descending over Bonsai & Island)
    { atSec: 39.4, position: [-5.8, 4.1, 10.0], target: [-4.4, 2.6, 0.4] },
    { atSec: 46.0, position: [-2.0, 3.6, 8.6], target: [-4.4, 2.7, 0.4] },
    { atSec: 53.6, position: [0.8, 4.6, 13.0], target: [-1.2, 3.5, -1.0] },
    // Ch 4: Indefinite ("Any one among many" vs "That exact one" -> UN vs UN' Balance)
    { atSec: 57.4, position: [4.2, 4.3, 12.0], target: [4.0, 2.7, 0.6] },
    { atSec: 62.2, position: [7.2, 4.0, 9.8], target: [4.4, 2.6, 0.6] },
    { atSec: 67.2, position: [2.0, 3.4, 8.2], target: [3.2, 2.5, 0.6] },
    { atSec: 72.2, position: [6.8, 3.5, 8.2], target: [5.4, 2.6, 0.6] },
    // Ch 5: Partitives Crystal Showcase (Bread = un po' di, Flowers & Stars = alcuni)
    { atSec: 77.6, position: [-0.8, 4.5, 12.8], target: [0, 2.7, 2.1] },
    { atSec: 85.4, position: [-3.8, 3.3, 8.8], target: [-1.6, 2.1, 2.3] },
    { atSec: 91.6, position: [3.8, 3.5, 9.0], target: [1.6, 2.4, 2.2] },
    // Ch 6: Final Dual Challenge -> Golden Star Confetti Celebration -> Wide Pull-back
    { atSec: 96.8, position: [0, 4.9, 13.6], target: [0, 4.0, -1.6] },
    { atSec: 105.6, position: [-3.4, 5.1, 14.8], target: [0, 3.6, 0] },
    { atSec: 116.0, position: [11.6, 7.4, 19.6], target: [0, 3.2, 0] },
  ],
  // Default Italian voice: Kokoro Sara (Mastered) -> Alternate: Kokoro Nicola (Mastered)
  audioTracks: [
    {
      id: 'neural-it-sara',
      lang: 'it',
      label: 'Sara (Kokoro IT • Maestra)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/gli-articoli/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-nicola',
      lang: 'it',
      label: 'Nicola (Kokoro IT • Maestro)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/gli-articoli/it/william/cue-${String(i).padStart(2, '0')}.mp3`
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
// Procedural PBR Textures
// ===========================================================================
function makeWalnutFloorTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3c2416';
  ctx.fillRect(0, 0, 1024, 1024);

  // Parquet planks & grain
  const plankH = 64;
  for (let row = 0; row < 16; row += 1) {
    const y = row * plankH;
    const shade = 48 + Math.floor(hash(row * 7.1) * 24);
    ctx.fillStyle = `rgb(${shade + 16}, ${Math.floor(shade * 0.65)}, ${Math.floor(shade * 0.38)})`;
    ctx.fillRect(0, y, 1024, plankH - 2);
    for (let g = 0; g < 10; g += 1) {
      ctx.strokeStyle = g % 2 === 0 ? 'rgba(24,12,6,0.28)' : 'rgba(138,90,52,0.22)';
      ctx.lineWidth = 1.5 + hash(row * 19 + g) * 2;
      ctx.beginPath();
      const gy = y + 6 + g * 5.6;
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(340, gy + Math.sin(row + g) * 4, 680, gy - Math.cos(row + g) * 4, 1024, gy);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(18, 9, 4, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y + plankH - 1);
    ctx.lineTo(1024, y + plankH - 1);
    ctx.stroke();
  }

  // Inlaid brass grammatical compass rings
  const cx = 512;
  const cy = 512;
  [175, 290, 420].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 1 ? 'rgba(234, 179, 8, 0.72)' : 'rgba(217, 155, 42, 0.42)';
    ctx.lineWidth = idx === 1 ? 8 : 4;
    ctx.stroke();
  });
  for (let i = 0; i < 16; i += 1) {
    const ang = (i * Math.PI * 2) / 16;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * 175, cy + Math.sin(ang) * 175);
    ctx.lineTo(cx + Math.cos(ang) * 420, cy + Math.sin(ang) * 420);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(234, 179, 8, 0.45)' : 'rgba(234, 179, 8, 0.18)';
    ctx.lineWidth = i % 2 === 0 ? 4 : 2;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture(THREE, base = '#5c3820', dark = '#2f1a0d', hi = '#875734') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    ctx.strokeStyle = y % 9 === 0 ? dark : hi;
    ctx.globalAlpha = 0.24 + hash(y * 1.7) * 0.2;
    ctx.lineWidth = 1.6 + hash(y * 3.1) * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(y * 0.04) * 6, 340, y - Math.sin(y * 0.04) * 6, 512, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFabricTexture(THREE, colA, colB) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = colA;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = colB;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 2;
  for (let i = 0; i < 256; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBokehTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255, 245, 200, 1)');
  g.addColorStop(0.45, 'rgba(255, 210, 120, 0.48)');
  g.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawPill(ctx, x, y, w, h, r, fill, stroke = null, lw = 5) {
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

function makeBadgeTexture(THREE, text, bg, border, fg = '#0f172a', w = 512, h = 192, fontSize = 72) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  drawPill(ctx, 14, 14, w - 28, h - 28, 36, bg, border, 10);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${fontSize}px Montserrat, "Segoe UI", sans-serif`;
  ctx.fillText(text, w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// High-contrast Mechanical Library Board painter (1536x768)
function drawLibraryBoard(ctx, w, h, chapterIdx, lang, phase) {
  const isEn = lang === 'en';
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#fffaf0');
  bg.addColorStop(1, '#f3e5c8');
  drawPill(ctx, 12, 12, w - 24, h - 24, 46, bg, '#8b5a2b', 18);

  ctx.beginPath();
  ctx.roundRect(38, 38, w - 76, h - 76, 30);
  ctx.strokeStyle = 'rgba(180, 122, 42, 0.45)';
  ctx.lineWidth = 4;
  ctx.stroke();

  const headerCols = ['#0284c7', '#2563eb', '#d97706', '#7c3aed', '#059669', '#dc2626'];
  const headerTitles = isEn
    ? [
        'THE LIBRARY OF KEYS • WHAT IS AN ARTICLE?',
        'DEFINITE ARTICLES • SPECIFIC & KNOWN',
        "ELISION WITH APOSTROPHE • L' (SINGULAR)",
        "INDEFINITE ARTICLES • ANY ONE (UN vs UN')",
        'PARTITIVE ARTICLES • SOME / A FEW',
        'FINAL CHALLENGE!',
      ]
    : [
        "LA BIBLIOTECA DELLE CHIAVI • COS'È L'ARTICOLO?",
        'ARTICOLI DETERMINATIVI • PRECISI!',
        "IL SEGRETO DELL'APOSTROFO • L'",
        "ARTICOLI INDETERMINATIVI • UNO QUALSIASI (UN / UN')",
        'ARTICOLI PARTITIVI • UN PO’ DI / ALCUNI',
        'SFIDA FINALE DEGLI SCRIGNI!',
      ];

  drawPill(ctx, 84, 62, w - 168, 86, 43, headerCols[chapterIdx] || '#0284c7');
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 38px Montserrat, "Segoe UI", sans-serif';
  ctx.fillText(headerTitles[chapterIdx] || headerTitles[0], w / 2, 106);

  if (chapterIdx === 0) {
    drawPill(ctx, 110, 210, 560, 190, 32, '#e0f2fe', '#0284c7', 9);
    drawPill(ctx, 866, 210, 560, 190, 32, '#fef3c7', '#d97706', 9);
    ctx.fillStyle = '#0369a1';
    ctx.font = '800 68px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText('IL', 390, 286);
    ctx.fillStyle = '#334155';
    ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'ARTICLE (The Key)' : 'ARTICOLO (La Chiave)', 390, 355);

    ctx.fillStyle = '#059669';
    ctx.font = '800 72px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText('+', w / 2, 305);

    ctx.fillStyle = '#b45309';
    ctx.font = '800 64px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText('LIBRO', 1146, 286);
    ctx.fillStyle = '#334155';
    ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'NOUN (The Chest)' : 'NOME (Lo Scrigno)', 1146, 355);

    drawPill(ctx, 140, 468, w - 280, 196, 34, '#dcfce7', '#059669', 8);
    ctx.fillStyle = '#064e3b';
    ctx.font = '800 40px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(
      isEn ? 'Always agrees in GENDER & NUMBER!' : 'Concorda sempre in GENERE e NUMERO!',
      w / 2,
      534
    );
    ctx.fillStyle = '#047857';
    ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
    ctx.fillText('il libro • la mela • i libri • le mele', w / 2, 610);
  } else if (chapterIdx === 1) {
    const cards = [
      ['IL  →  I', 'il libro / i libri', isEn ? 'Masculine' : 'Maschile', '#e0f2fe', '#0284c7'],
      ['LO  →  GLI', 'lo zaino / gli zaini', 'z, gn, ps, s+cons', '#fef3c7', '#d97706'],
      ['LA  →  LE', 'la mela / le mele', isEn ? 'Feminine' : 'Femminile', '#ffe4e6', '#e11d48'],
    ];
    cards.forEach(([top, ex, rule, bgC, brC], idx) => {
      const bx = 92 + idx * 462;
      drawPill(ctx, bx, 208, 428, 444, 34, bgC, brC, 9);
      ctx.fillStyle = brC;
      ctx.font = '800 54px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText(top, bx + 214, 294);
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 36px Inter, "Segoe UI", sans-serif';
      ctx.fillText(ex, bx + 214, 420);
      drawPill(ctx, bx + 38, 520, 352, 84, 42, '#FFFFFF', brC, 5);
      ctx.fillStyle = '#1e293b';
      ctx.font = '700 30px Inter, "Segoe UI", sans-serif';
      ctx.fillText(rule, bx + 214, 563);
    });
  } else if (chapterIdx === 2) {
    drawPill(ctx, 100, 198, w - 200, 210, 34, '#fef3c7', '#d97706', 9);
    ctx.fillStyle = '#92400e';
    ctx.font = '700 36px Inter, "Segoe UI", sans-serif';
    ctx.fillText(
      isEn ? 'Singular before a VOWEL (a, e, i, o, u):' : 'Singolare davanti a VOCALE (a, e, i, o, u):',
      w / 2,
      250
    );
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 52px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText("lo albero → L'ALBERO   •   la isola → L'ISOLA", w / 2, 340);

    const isPlural = phase === 'plural';
    drawPill(ctx, 100, 456, w - 200, 206, 34, isPlural ? '#dcfce7' : '#f1f5f9', '#059669', 9);
    ctx.fillStyle = '#047857';
    ctx.font = '800 40px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(
      isEn ? 'PLURAL: NO APOSTROPHE!' : "AL PLURALE L'APOSTROFO SPARISCE!",
      w / 2,
      522
    );
    ctx.fillStyle = '#064e3b';
    ctx.font = '800 48px Inter, "Segoe UI", sans-serif';
    ctx.fillText('GLI alberi   •   LE isole', w / 2, 604);
  } else if (chapterIdx === 3) {
    if (phase === 'compare') {
      // Visual contrast: Definite (THAT exact one) vs Indefinite (ANY one among many)
      drawPill(ctx, 90, 206, 650, 446, 34, '#e0f2fe', '#0284c7', 9);
      drawPill(ctx, 796, 206, 650, 446, 34, '#f5f3ff', '#7c3aed', 9);

      ctx.fillStyle = '#0369a1';
      ctx.font = '800 42px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? 'DEFINITE (IL / LA)' : 'DETERMINATIVO (IL / LA)', 415, 286);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 48px Inter, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? 'THAT exact one!' : 'Proprio QUELLO preciso!', 415, 412);
      ctx.fillStyle = '#334155';
      ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
      ctx.fillText('il libro rosso', 415, 536);

      ctx.fillStyle = '#6d28d9';
      ctx.font = '800 42px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? "INDEFINITE (UN / UNA)" : "INDETERMINATIVO (UN / UNA)", 1121, 286);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 48px Inter, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? 'ANY one among many!' : 'Uno QUALSIASI tra tanti!', 1121, 412);
      ctx.fillStyle = '#334155';
      ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
      ctx.fillText('un libro qualsiasi', 1121, 536);
    } else {
      // Golden Primary Rule: UN (masculine NO apostrophe) vs UN' (feminine YES apostrophe)
      drawPill(ctx, 90, 206, 650, 446, 34, '#e0f2fe', '#0284c7', 9);
      drawPill(ctx, 796, 206, 650, 446, 34, '#ffe4e6', '#e11d48', 9);

      ctx.fillStyle = '#0369a1';
      ctx.font = '800 44px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? 'MASCULINE → NO \'' : "MASCHILE → MAI L'APOSTROFO!", 415, 286);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 66px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText('UN orso', 415, 422);
      drawPill(ctx, 180, 528, 470, 82, 41, '#FFFFFF', '#0284c7', 5);
      ctx.fillStyle = '#0369a1';
      ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
      ctx.fillText('un amico • un albero', 415, 570);

      ctx.fillStyle = '#be123c';
      ctx.font = '800 44px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText(isEn ? 'FEMININE → YES \'' : "FEMMINILE → SÌ APOSTROFO!", 1121, 286);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 66px Montserrat, "Segoe UI", sans-serif';
      ctx.fillText("UN'isola", 1121, 422);
      drawPill(ctx, 886, 528, 470, 82, 41, '#FFFFFF', '#e11d48', 5);
      ctx.fillStyle = '#be123c';
      ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
      ctx.fillText("un'amica • un'ape", 1121, 570);
    }
  } else if (chapterIdx === 4) {
    drawPill(ctx, 90, 204, 650, 444, 34, '#fef3c7', '#d97706', 9);
    drawPill(ctx, 796, 204, 650, 444, 34, '#dcfce7', '#059669', 9);

    ctx.fillStyle = '#b45309';
    ctx.font = '800 42px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'SINGULAR = SOME' : "SINGOLARE = UN PO' DI", 415, 282);
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 58px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText('DEL pane', 415, 404);
    ctx.fillStyle = '#78350f';
    ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
    ctx.fillText("del • dello • della • dell'", 415, 536);

    ctx.fillStyle = '#047857';
    ctx.font = '800 42px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'PLURAL = A FEW' : 'PLURALE = ALCUNI / ALCUNE', 1121, 282);
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 52px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText('DEI fiori • DELLE stelle', 1121, 404);
    ctx.fillStyle = '#065f46';
    ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
    ctx.fillText('dei • degli • delle', 1121, 536);
  } else {
    const solved = phase === 'solved';
    drawPill(ctx, 90, 208, 650, 434, 34, solved ? '#dcfce7' : '#fff1f2', solved ? '#059669' : '#e11d48', 9);
    drawPill(ctx, 796, 208, 650, 434, 34, solved ? '#e0f2fe' : '#fef3c7', solved ? '#0284c7' : '#d97706', 9);

    ctx.fillStyle = '#64748b';
    ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'Feminine noun' : 'Nome femminile', 415, 284);
    ctx.fillStyle = solved ? '#047857' : '#be123c';
    ctx.font = '800 62px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(solved ? "UN'aquila ✓" : '___ aquila ?', 415, 424);
    ctx.fillStyle = '#334155';
    ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
    ctx.fillText(solved ? (isEn ? 'YES apostrophe!' : "SÌ apostrofo!") : 'un  o  un\' ?', 415, 550);

    ctx.fillStyle = '#64748b';
    ctx.font = '700 34px Inter, "Segoe UI", sans-serif';
    ctx.fillText(isEn ? 'Masculine noun' : 'Nome maschile', 1121, 284);
    ctx.fillStyle = solved ? '#0369a1' : '#b45309';
    ctx.font = '800 60px Montserrat, "Segoe UI", sans-serif';
    ctx.fillText(solved ? 'UN elefante ✓' : '___ elefante ?', 1121, 424);
    ctx.fillStyle = '#334155';
    ctx.font = '700 32px Inter, "Segoe UI", sans-serif';
    ctx.fillText(solved ? (isEn ? 'NEVER apostrophe!' : "MAI l'apostrofo!") : 'un  o  un\' ?', 1121, 550);
  }
}

// ===========================================================================
// 3D Lesson Factory — Mechanical Library of Keys (InstancedMesh optimized)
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

  let prevBackground = null;
  let prevFog = null;

  // Dynamic references
  let skyMat = null;
  let boardTex = null;
  let boardCtx = null;
  let lastBoardKey = '';

  let gears = [];
  let lanterns = [];
  let motesPoints = null;

  // Ch 1: Magnetic Rail & Key
  let railGroup = null;
  let railKey = null;
  let railRingMat = null;

  // Ch 2: Brass Carousel (Book / Backpack / Apple)
  let carouselGroup = null;
  let extraBooks = [];
  let extraApples = [];
  let extraZainoTag = null;

  // Ch 3: Elision Altar (L' Crystal Gem + Bonsai + Island)
  let elisionGroup = null;
  let apostropheGem = null;
  let vowelSphereO = null;
  let pluralTrees = [];
  let elisionBadgeMesh = null;
  let texBadgeLAlbero = null;
  let texBadgeGliAlberi = null;
  let currentElisionPlural = null;

  // Ch 4: Indefinite ("Any one among many" row + UN vs UN' Balance Scale)
  let indefiniteGroup = null;
  let manyRowGroup = null;
  let manyBooks = [];
  let manySelectorHalo = null;
  let definiteSingleHalo = null;
  let balanceBeam = null;
  let bearPan = null;
  let islandPan = null;
  let shieldNoApos = null;
  let femAposGem = null;

  // Ch 5: Partitives Crystal Showcase (Bread, Flowers, Stars)
  let partitiveGroup = null;
  let flowerStems = [];
  let starOrbitGroup = null;
  let swapTagBread = null;
  let swapTagFlowers = null;

  // Ch 6: InstancedMesh Golden Star Confetti
  let confettiInstanced = null;
  let confettiData = [];
  const dummy = new THREE.Object3D();

  // Accent Lights
  let spotFocusLight = null;
  let elisionLight = null;
  let balanceLightL = null;
  let balanceLightR = null;
  let partitiveLight = null;

  function makeMesh(geo, mat, cast = true, recv = true) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = recv;
    return m;
  }

  // Reusable brass gear builder (single merged-look group with instanced teeth for speed)
  function buildBrassGear(radius, thickness, toothCount, brassMat) {
    const grp = new THREE.Group();
    const rim = makeMesh(trackGeo(new THREE.TorusGeometry(radius, thickness * 0.55, 10, 32)), brassMat, false, false);
    const hub = makeMesh(trackGeo(new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, thickness, 16)), brassMat, false, false);
    hub.rotation.x = Math.PI * 0.5;
    grp.add(rim, hub);

    for (let s = 0; s < 4; s += 1) {
      const spoke = makeMesh(trackGeo(new THREE.BoxGeometry(radius * 1.9, thickness * 0.36, thickness * 0.45)), brassMat, false, false);
      spoke.rotation.z = (s * Math.PI) / 4;
      grp.add(spoke);
    }

    const toothGeo = trackGeo(new THREE.BoxGeometry(thickness * 0.72, radius * 0.24, thickness * 0.8));
    const teeth = new THREE.InstancedMesh(toothGeo, brassMat, toothCount);
    for (let i = 0; i < toothCount; i += 1) {
      const ang = (i * Math.PI * 2) / toothCount;
      dummy.position.set(Math.cos(ang) * (radius + radius * 0.14), Math.sin(ang) * (radius + radius * 0.14), 0);
      dummy.rotation.set(0, 0, ang - Math.PI * 0.5);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      teeth.setMatrixAt(i, dummy.matrix);
    }
    teeth.instanceMatrix.needsUpdate = true;
    grp.add(teeth);
    return grp;
  }

  function buildCrystalKey(label, colorHex, brassMat) {
    const grp = new THREE.Group();
    const crystalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.42,
        roughness: 0.14,
        metalness: 0.15,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.9,
      })
    );
    const bow = makeMesh(trackGeo(new THREE.TorusGeometry(0.42, 0.09, 12, 24)), brassMat);
    bow.position.x = -0.65;
    const shaft = makeMesh(trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 1.25, 12)), brassMat);
    shaft.rotation.z = Math.PI * 0.5;
    const bit1 = makeMesh(trackGeo(new THREE.BoxGeometry(0.14, 0.28, 0.08)), crystalMat);
    bit1.position.set(0.35, -0.16, 0);
    const bit2 = makeMesh(trackGeo(new THREE.BoxGeometry(0.14, 0.2, 0.08)), crystalMat);
    bit2.position.set(0.55, -0.12, 0);
    const gem = makeMesh(trackGeo(new THREE.OctahedronGeometry(0.26, 0)), crystalMat);
    gem.position.x = -0.65;

    const tagTex = trackTex(makeBadgeTexture(THREE, label, '#eff6ff', colorHex, '#0f172a', 256, 128, 70));
    const tag = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.95, 0.48)),
      trackMat(new THREE.MeshBasicMaterial({ map: tagTex, transparent: true }))
    );
    tag.position.set(0, 0.62, 0);

    grp.add(bow, shaft, bit1, bit2, gem, tag);
    return grp;
  }

  function buildBookProp(coverColor, brassMat, scale = 1.0) {
    const grp = new THREE.Group();
    const coverMat = trackMat(new THREE.MeshStandardMaterial({ color: coverColor, roughness: 0.55, metalness: 0.08 }));
    const pageMat = trackMat(new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.85 }));
    const cover = makeMesh(trackGeo(new THREE.BoxGeometry(0.82 * scale, 0.22 * scale, 1.08 * scale)), coverMat);
    const pages = makeMesh(trackGeo(new THREE.BoxGeometry(0.76 * scale, 0.17 * scale, 1.02 * scale)), pageMat);
    pages.position.x = 0.04 * scale;
    const clasp = makeMesh(trackGeo(new THREE.BoxGeometry(0.12 * scale, 0.24 * scale, 0.22 * scale)), brassMat);
    clasp.position.set(0.41 * scale, 0, 0);
    grp.add(cover, pages, clasp);
    return grp;
  }

  function buildMiniTree(barkMat, leafMat, scale = 1.0) {
    const g = new THREE.Group();
    const trunk = makeMesh(trackGeo(new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 0.85 * scale, 10)), barkMat);
    trunk.position.y = 0.42 * scale;
    const c1 = makeMesh(trackGeo(new THREE.SphereGeometry(0.46 * scale, 14, 12)), leafMat);
    c1.position.set(0, 1.02 * scale, 0);
    const c2 = makeMesh(trackGeo(new THREE.SphereGeometry(0.32 * scale, 12, 10)), leafMat);
    c2.position.set(-0.28 * scale, 0.86 * scale, 0.12 * scale);
    const c3 = makeMesh(trackGeo(new THREE.SphereGeometry(0.3 * scale, 12, 10)), leafMat);
    c3.position.set(0.28 * scale, 0.88 * scale, -0.1 * scale);
    g.add(trunk, c1, c2, c3);
    return g;
  }

  function buildMiniIsland(sandMat, leafMat, barkMat) {
    const g = new THREE.Group();
    const waterDisc = makeMesh(
      trackGeo(new THREE.CylinderGeometry(0.72, 0.72, 0.08, 24)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#0284c7', roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.86 })),
      false,
      true
    );
    const mound = makeMesh(
      trackGeo(new THREE.SphereGeometry(0.52, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5)),
      sandMat
    );
    mound.scale.set(1, 0.55, 1);
    mound.position.y = 0.04;
    const palmTrunk = makeMesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.07, 0.72, 8)), barkMat);
    palmTrunk.position.set(0.05, 0.48, 0);
    palmTrunk.rotation.z = -0.18;
    const palmTop = makeMesh(trackGeo(new THREE.ConeGeometry(0.34, 0.22, 7)), leafMat);
    palmTop.position.set(0.14, 0.84, 0);
    g.add(waterDisc, mound, palmTrunk, palmTop);
    return g;
  }

  function buildSculptedBear(woodMat) {
    // Stylized carved wooden bear figurine (toy/ornament, not human)
    const g = new THREE.Group();
    const body = makeMesh(trackGeo(new THREE.SphereGeometry(0.32, 14, 12)), woodMat);
    body.scale.set(0.95, 1.15, 0.85);
    body.position.y = 0.4;
    const head = makeMesh(trackGeo(new THREE.SphereGeometry(0.22, 14, 12)), woodMat);
    head.position.set(0, 0.82, 0.04);
    [-0.16, 0.16].forEach((ex) => {
      const ear = makeMesh(trackGeo(new THREE.SphereGeometry(0.075, 10, 8)), woodMat);
      ear.position.set(ex, 0.99, 0.02);
      g.add(ear);
    });
    const snout = makeMesh(trackGeo(new THREE.SphereGeometry(0.09, 10, 8)), trackMat(new THREE.MeshStandardMaterial({ color: '#deb887', roughness: 0.7 })));
    snout.position.set(0, 0.78, 0.22);
    g.add(body, head, snout);
    return g;
  }

  function init() {
    prevBackground = scene.background;
    prevFog = scene.fog;

    scene.background = new THREE.Color('#131a2c');
    scene.fog = new THREE.FogExp2('#1c253b', 0.0135);

    // -----------------------------------------------------------------------
    // 1. Custom GLSL Twilight Dome Sky (visible above Library Rotunda)
    // -----------------------------------------------------------------------
    skyMat = trackMat(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec3 vPos;
          void main() {
            vPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vPos;
          float h21(vec2 p) {
            p = fract(p * vec2(234.34, 435.345));
            p += dot(p, p + 34.23);
            return fract(p.x * p.y);
          }
          void main() {
            vec3 d = normalize(vPos);
            float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
            vec3 horizon = vec3(0.45, 0.30, 0.24);
            vec3 mid = vec3(0.11, 0.17, 0.32);
            vec3 zenith = vec3(0.04, 0.07, 0.16);
            vec3 col = mix(horizon, mid, smoothstep(0.42, 0.68, h));
            col = mix(col, zenith, smoothstep(0.65, 0.96, h));
            if (d.y > 0.12) {
              vec2 grid = floor(d.xz / (d.y + 0.1) * 28.0);
              float st = step(0.988, h21(grid));
              float tw = 0.65 + 0.35 * sin(uTime * 2.5 + grid.x * 3.1 + grid.y);
              col += vec3(1.0, 0.95, 0.82) * st * tw * smoothstep(0.12, 0.45, d.y);
            }
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    root.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(95, 28, 20)), skyMat));

    // -----------------------------------------------------------------------
    // 2. Multi-Point Cinematic Lighting with Soft Shadows
    // -----------------------------------------------------------------------
    root.add(new THREE.HemisphereLight('#c4d8ff', '#3a2415', 0.72));

    const keyLight = new THREE.DirectionalLight('#ffdba8', 2.25);
    keyLight.position.set(11, 18, 14);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 55;
    keyLight.shadow.camera.left = -18;
    keyLight.shadow.camera.right = 18;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -18;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    root.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 1.15);
    rimLight.position.set(-14, 11, -15);
    root.add(rimLight);

    spotFocusLight = new THREE.PointLight('#fde68a', 1.9, 18, 1.5);
    spotFocusLight.position.set(0, 6.4, 2.2);
    root.add(spotFocusLight);

    elisionLight = new THREE.PointLight('#facc15', 0.8, 12, 1.5);
    elisionLight.position.set(-4.4, 5.2, 0.8);
    root.add(elisionLight);

    balanceLightL = new THREE.PointLight('#38bdf8', 0.8, 10, 1.5);
    balanceLightL.position.set(3.2, 4.4, 1.2);
    root.add(balanceLightL);

    balanceLightR = new THREE.PointLight('#f472b6', 0.8, 10, 1.5);
    balanceLightR.position.set(5.4, 4.4, 1.2);
    root.add(balanceLightR);

    partitiveLight = new THREE.PointLight('#34d399', 0.7, 12, 1.5);
    partitiveLight.position.set(0, 4.8, 2.8);
    root.add(partitiveLight);

    // -----------------------------------------------------------------------
    // 3. Procedural Materials
    // -----------------------------------------------------------------------
    const floorTex = trackTex(makeWalnutFloorTexture(THREE));
    const walnutTex = trackTex(makeWoodTexture(THREE, '#59341d', '#2d180b', '#7f4d2d'));
    const oakTex = trackTex(makeWoodTexture(THREE, '#9c6b3d', '#684320', '#bd8b5a'));
    const redBagTex = trackTex(makeFabricTexture(THREE, '#dc2626', '#991b1b'));
    const bokehTex = trackTex(makeBokehTexture(THREE));

    const walnutMat = trackMat(new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.62, metalness: 0.08 }));
    const oakMat = trackMat(new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.58, metalness: 0.06 }));
    const brassMat = trackMat(new THREE.MeshPhysicalMaterial({ color: '#eab308', metalness: 0.84, roughness: 0.24, clearcoat: 0.65 }));
    const darkBrassMat = trackMat(new THREE.MeshStandardMaterial({ color: '#92671a', metalness: 0.78, roughness: 0.36 }));
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#e0f2fe',
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      })
    );
    const barkMat = trackMat(new THREE.MeshStandardMaterial({ color: '#5c3c24', roughness: 0.9 }));
    const leafMat = trackMat(new THREE.MeshStandardMaterial({ color: '#2e8b47', roughness: 0.68 }));
    const sandMat = trackMat(new THREE.MeshStandardMaterial({ color: '#f3cf8a', roughness: 0.85 }));

    // -----------------------------------------------------------------------
    // 4. Mechanical Library Architecture + InstancedMesh Books (240 books in 1 draw call!)
    // -----------------------------------------------------------------------
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: floorTex,
        bumpMap: floorTex,
        bumpScale: 0.05,
        roughness: 0.44,
        metalness: 0.14,
      })
    );
    const floor = makeMesh(trackGeo(new THREE.CylinderGeometry(16.5, 17.2, 0.5, 32)), floorMat, false, true);
    floor.position.y = -0.25;
    root.add(floor);

    // Outer brass floor ring
    const floorRing = makeMesh(trackGeo(new THREE.TorusGeometry(15.8, 0.18, 10, 48)), brassMat, false, true);
    floorRing.rotation.x = Math.PI * 0.5;
    floorRing.position.y = 0.02;
    root.add(floorRing);

    // 6 curved bookshelf alcoves around the back semicircle
    const shelfCount = 6;
    const booksPerShelfRow = 10;
    const rowsPerCase = 4;
    const totalShelfBooks = shelfCount * booksPerShelfRow * rowsPerCase; // 240 books -> 1 InstancedMesh!
    const bookInstGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.96, 0.62));
    const bookInstMat = trackMat(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.62, metalness: 0.06 }));
    const instBooks = new THREE.InstancedMesh(bookInstGeo, bookInstMat, totalShelfBooks);
    instBooks.castShadow = false;
    instBooks.receiveShadow = true;

    const palette = [
      new THREE.Color('#b91c1c'),
      new THREE.Color('#1d4ed8'),
      new THREE.Color('#047857'),
      new THREE.Color('#b45309'),
      new THREE.Color('#6d28d9'),
      new THREE.Color('#0f766e'),
      new THREE.Color('#9a3412'),
    ];
    let bIdx = 0;

    for (let s = 0; s < shelfCount; s += 1) {
      const ang = lerp(-Math.PI * 0.88, -Math.PI * 0.12, s / (shelfCount - 1));
      const rad = 13.6;
      const sx = Math.cos(ang) * rad;
      const sz = Math.sin(ang) * rad;
      const rotY = -ang - Math.PI * 0.5;

      const caseGrp = new THREE.Group();
      caseGrp.position.set(sx, 0, sz);
      caseGrp.rotation.y = rotY;

      const back = makeMesh(trackGeo(new THREE.BoxGeometry(4.4, 7.2, 0.25)), walnutMat, false, true);
      back.position.set(0, 3.6, -0.45);
      caseGrp.add(back);

      [-2.15, 2.15].forEach((px) => {
        const pil = makeMesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 7.6, 12)), walnutMat, true, true);
        pil.position.set(px, 3.8, 0.22);
        const cap = makeMesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.2, 0.26, 12)), brassMat, false, false);
        cap.position.set(px, 7.55, 0.22);
        caseGrp.add(pil, cap);
      });

      for (let r = 0; r < rowsPerCase; r += 1) {
        const sy = 1.15 + r * 1.48;
        const plank = makeMesh(trackGeo(new THREE.BoxGeometry(4.2, 0.14, 0.92)), oakMat, false, true);
        plank.position.set(0, sy, 0);
        caseGrp.add(plank);

        // Populate instanced books along this shelf
        for (let k = 0; k < booksPerShelfRow; k += 1) {
          const localX = -1.78 + k * 0.39 + (hash(bIdx * 3.1) - 0.5) * 0.04;
          const hScale = 0.78 + hash(bIdx * 5.7) * 0.42;
          const localY = sy + 0.07 + 0.48 * hScale;
          const tilt = (k === booksPerShelfRow - 1 ? -0.14 : (hash(bIdx * 9.3) - 0.5) * 0.08);

          const wp = new THREE.Vector3(localX, localY, 0.02);
          wp.applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
          wp.x += sx;
          wp.z += sz;

          dummy.position.copy(wp);
          dummy.rotation.set(0, rotY, tilt);
          dummy.scale.set(0.85 + hash(bIdx * 2.1) * 0.3, hScale, 0.85 + hash(bIdx * 4.3) * 0.25);
          dummy.updateMatrix();
          instBooks.setMatrixAt(bIdx, dummy.matrix);
          instBooks.setColorAt(bIdx, palette[Math.floor(hash(bIdx * 11.7) * palette.length)]);
          bIdx += 1;
        }
      }

      // Hanging warm amber lantern on alternate alcoves
      if (s % 2 === 0) {
        const lan = new THREE.Group();
        lan.position.set(0, 6.8, 0.95);
        const chain = makeMesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6)), brassMat, false, false);
        chain.position.y = 0.45;
        const bulb = makeMesh(
          trackGeo(new THREE.SphereGeometry(0.24, 12, 10)),
          trackMat(new THREE.MeshPhysicalMaterial({ color: '#fef08a', emissive: '#f59e0b', emissiveIntensity: 1.6, roughness: 0.15 })),
          false,
          false
        );
        lan.add(chain, bulb);
        caseGrp.add(lan);
        lanterns.push({ group: lan, phase: s * 1.3 });
      }

      root.add(caseGrp);
    }
    instBooks.instanceMatrix.needsUpdate = true;
    if (instBooks.instanceColor) instBooks.instanceColor.needsUpdate = true;
    root.add(instBooks);

    // 3 giant rotating brass clockwork gears behind the board
    const gearSpecs = [
      [-6.8, 7.6, -7.8, 3.0, 0.35, 18, 0.14],
      [6.6, 8.2, -8.2, 3.4, 0.35, 20, -0.11],
      [0.4, 10.2, -9.2, 2.3, 0.3, 14, 0.19],
    ];
    gearSpecs.forEach(([gx, gy, gz, r, th, tc, spd]) => {
      const g = buildBrassGear(r, th, tc, darkBrassMat);
      g.position.set(gx, gy, gz);
      root.add(g);
      gears.push({ group: g, speed: spd });
    });

    // -----------------------------------------------------------------------
    // 5. Grand Mechanical Library Board (1536x768)
    // -----------------------------------------------------------------------
    const boardCanvas = document.createElement('canvas');
    boardCanvas.width = 1536;
    boardCanvas.height = 768;
    boardCtx = boardCanvas.getContext('2d');
    boardTex = trackTex(new THREE.CanvasTexture(boardCanvas));
    boardTex.colorSpace = THREE.SRGBColorSpace;
    drawLibraryBoard(boardCtx, 1536, 768, 0, 'it', 'std');
    boardTex.needsUpdate = true;

    const boardGroup = new THREE.Group();
    boardGroup.position.set(0, 4.9, -3.4);
    const bFrame = makeMesh(trackGeo(new THREE.BoxGeometry(11.0, 5.7, 0.38)), walnutMat);
    const bScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(10.3, 5.15)),
      trackMat(new THREE.MeshBasicMaterial({ map: boardTex }))
    );
    bScreen.position.z = 0.21;
    [-4.8, 4.8].forEach((px) => {
      const post = makeMesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.28, 5.8, 12)), walnutMat);
      post.position.set(px, -2.9, 0);
      const finial = makeMesh(trackGeo(new THREE.SphereGeometry(0.24, 12, 10)), brassMat);
      finial.position.set(px, 3.05, 0);
      boardGroup.add(post, finial);
    });
    boardGroup.add(bFrame, bScreen);
    root.add(boardGroup);

    // -----------------------------------------------------------------------
    // 6. Ch 1 — Magnetic Concordance Rail & Crystal Key ("IL" + Book Chest)
    // -----------------------------------------------------------------------
    railGroup = new THREE.Group();
    railGroup.position.set(0, 0.1, 2.2);
    const railBase = makeMesh(trackGeo(new THREE.BoxGeometry(6.6, 0.24, 1.8)), walnutMat);
    railBase.position.y = 0.12;
    [-0.45, 0.45].forEach((rz) => {
      const trackBar = makeMesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 6.2, 10)), brassMat);
      trackBar.rotation.z = Math.PI * 0.5;
      trackBar.position.set(0, 0.3, rz);
      railGroup.add(trackBar);
    });

    // Chest + Book on right end of rail
    const chestPed = makeMesh(trackGeo(new THREE.CylinderGeometry(0.92, 1.04, 0.55, 22)), oakMat);
    chestPed.position.set(1.8, 0.52, 0);
    const chestBook = buildBookProp('#1d4ed8', brassMat, 1.15);
    chestBook.position.set(1.8, 0.96, 0);
    const dome1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.86, 0.86, 1.1, 22, 1, true)), glassMat);
    dome1.position.set(1.8, 1.32, 0);

    railRingMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#10b981',
        emissive: '#10b981',
        emissiveIntensity: 0.15,
        roughness: 0.2,
        clearcoat: 1.0,
      })
    );
    const lockRing = makeMesh(trackGeo(new THREE.TorusGeometry(0.98, 0.075, 12, 32)), railRingMat);
    lockRing.rotation.x = Math.PI * 0.5;
    lockRing.position.set(1.8, 0.8, 0);

    railKey = buildCrystalKey('IL', '#38bdf8', brassMat);
    railKey.position.set(-2.1, 1.15, 0);

    railGroup.add(railBase, chestPed, chestBook, dome1, lockRing, railKey);
    root.add(railGroup);

    // -----------------------------------------------------------------------
    // 7. Ch 2 — Brass Carousel of Definite Articles (3 Stations: Book, Backpack, Apple)
    // -----------------------------------------------------------------------
    carouselGroup = new THREE.Group();
    carouselGroup.position.set(0, 0.08, 1.8);
    const plat = makeMesh(trackGeo(new THREE.CylinderGeometry(3.25, 3.5, 0.36, 32)), walnutMat);
    plat.position.y = 0.18;
    const platTrim = makeMesh(trackGeo(new THREE.TorusGeometry(3.35, 0.08, 10, 42)), brassMat);
    platTrim.rotation.x = Math.PI * 0.5;
    platTrim.position.y = 0.36;
    carouselGroup.add(plat, platTrim);

    // Station A: IL libro -> I libri (angle -120 deg -> left-front)
    const stBook = new THREE.Group();
    stBook.position.set(-2.1, 0.38, 1.15);
    const bMain = buildBookProp('#2563eb', brassMat, 1.0);
    bMain.position.y = 0.2;
    const bEx1 = buildBookProp('#3b82f6', brassMat, 0.92);
    bEx1.position.set(0.05, 0.44, 0);
    bEx1.rotation.y = 0.18;
    const bEx2 = buildBookProp('#1d4ed8', brassMat, 0.88);
    bEx2.position.set(-0.04, 0.66, 0);
    bEx2.rotation.y = -0.14;
    extraBooks.push(bEx1, bEx2);
    const bTag = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.75, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'IL / I', '#e0f2fe', '#0284c7', '#0369a1', 384, 140, 62)), transparent: true }))
    );
    bTag.position.set(0, 1.65, 0);
    stBook.add(bMain, bEx1, bEx2, bTag);

    // Station B: LO zaino -> GLI zaini (right-front)
    const stBag = new THREE.Group();
    stBag.position.set(2.1, 0.38, 1.15);
    const bagMat = trackMat(new THREE.MeshStandardMaterial({ map: redBagTex, roughness: 0.68 }));
    const bagBody = makeMesh(trackGeo(new THREE.BoxGeometry(0.95, 1.15, 0.54)), bagMat);
    bagBody.position.y = 0.62;
    const bagPocket = makeMesh(trackGeo(new THREE.BoxGeometry(0.72, 0.46, 0.2)), trackMat(new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.65 })));
    bagPocket.position.set(0, 0.44, 0.31);
    const bagZip = makeMesh(trackGeo(new THREE.BoxGeometry(0.66, 0.05, 0.06)), brassMat);
    bagZip.position.set(0, 0.64, 0.42);
    const bagTag = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.9, 0.66)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'LO / GLI', '#fef3c7', '#d97706', '#92400e', 384, 140, 58)), transparent: true }))
    );
    bagTag.position.set(0, 1.72, 0);
    extraZainoTag = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.1, 0.56)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'z • gn • ps • s+cons', '#fffbeb', '#f59e0b', '#78350f', 512, 136, 44)), transparent: true }))
    );
    extraZainoTag.position.set(0, 2.38, 0);
    stBag.add(bagBody, bagPocket, bagZip, bagTag, extraZainoTag);

    // Station C: LA mela -> LE mele (back-center of carousel)
    const stApple = new THREE.Group();
    stApple.position.set(0, 0.38, -2.15);
    const appleMat = trackMat(new THREE.MeshPhysicalMaterial({ color: '#e11d48', roughness: 0.16, clearcoat: 1.0 }));
    const aMain = makeMesh(trackGeo(new THREE.SphereGeometry(0.46, 18, 16)), appleMat);
    aMain.position.y = 0.46;
    const aLeaf = makeMesh(trackGeo(new THREE.ConeGeometry(0.14, 0.28, 6)), leafMat);
    aLeaf.position.set(0.14, 0.96, 0);
    aLeaf.rotation.z = -0.6;
    const aEx1 = makeMesh(trackGeo(new THREE.SphereGeometry(0.36, 14, 12)), appleMat);
    aEx1.position.set(-0.68, 0.36, 0.15);
    const aEx2 = makeMesh(trackGeo(new THREE.SphereGeometry(0.36, 14, 12)), appleMat);
    aEx2.position.set(0.68, 0.36, 0.15);
    extraApples.push(aEx1, aEx2);
    const aTag = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.75, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'LA / LE', '#ffe4e6', '#e11d48', '#9f1239', 384, 140, 62)), transparent: true }))
    );
    aTag.position.set(0, 1.65, 0);
    stApple.add(aMain, aLeaf, aEx1, aEx2, aTag);

    carouselGroup.add(stBook, stBag, stApple);
    root.add(carouselGroup);

    // -----------------------------------------------------------------------
    // 8. Ch 3 — Elision Altar (Left Station: Bonsai + Island + Crystal Apostrophe Gem)
    // -----------------------------------------------------------------------
    elisionGroup = new THREE.Group();
    elisionGroup.position.set(-4.4, 0.05, 0.4);
    const elPed = makeMesh(trackGeo(new THREE.CylinderGeometry(1.45, 1.68, 0.95, 24)), walnutMat);
    elPed.position.y = 0.48;
    const elBrassRing = makeMesh(trackGeo(new THREE.TorusGeometry(1.5, 0.08, 10, 32)), brassMat);
    elBrassRing.rotation.x = Math.PI * 0.5;
    elBrassRing.position.y = 0.96;

    const treeMain = buildMiniTree(barkMat, leafMat, 1.15);
    treeMain.position.set(-0.45, 0.96, 0);
    const islandMini = buildMiniIsland(sandMat, leafMat, barkMat);
    islandMini.position.set(0.58, 1.0, 0.2);

    const treePl1 = buildMiniTree(barkMat, leafMat, 0.82);
    treePl1.position.set(-1.12, 0.96, 0.48);
    const treePl2 = buildMiniTree(barkMat, leafMat, 0.85);
    treePl2.position.set(0.22, 0.96, -0.58);
    pluralTrees.push(treePl1, treePl2);

    const elGlass = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.38, 1.38, 1.85, 24, 1, true)), glassMat);
    elGlass.position.y = 1.9;

    // Golden Crystal Apostrophe Gem
    const aposMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#facc15',
        emissive: '#f59e0b',
        emissiveIntensity: 0.72,
        metalness: 0.45,
        roughness: 0.1,
        clearcoat: 1.0,
      })
    );
    apostropheGem = new THREE.Group();
    const aHead = makeMesh(trackGeo(new THREE.OctahedronGeometry(0.28, 1)), aposMat);
    const aTail = makeMesh(trackGeo(new THREE.ConeGeometry(0.14, 0.56, 10)), aposMat);
    aTail.position.set(-0.08, -0.36, 0);
    aTail.rotation.z = -0.35;
    apostropheGem.add(aHead, aTail);
    apostropheGem.position.set(0, 3.6, 0.4);

    // Dissolving vowel sphere ("O")
    vowelSphereO = makeMesh(
      trackGeo(new THREE.TorusGeometry(0.24, 0.075, 10, 20)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#f43f5e', emissive: '#e11d48', emissiveIntensity: 0.6, roughness: 0.2 }))
    );
    vowelSphereO.position.set(-0.2, 2.75, 0.55);

    texBadgeLAlbero = trackTex(makeBadgeTexture(THREE, "L'ALBERO • L'ISOLA", '#fef3c7', '#d97706', '#78350f', 640, 150, 52));
    texBadgeGliAlberi = trackTex(makeBadgeTexture(THREE, 'GLI ALBERI • LE ISOLE', '#dcfce7', '#059669', '#065f46', 640, 150, 48));
    elisionBadgeMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.7, 0.64)),
      trackMat(new THREE.MeshBasicMaterial({ map: texBadgeLAlbero, transparent: true }))
    );
    elisionBadgeMesh.position.set(0, 3.45, -0.3);
    currentElisionPlural = false;

    elisionGroup.add(elPed, elBrassRing, treeMain, islandMini, treePl1, treePl2, elGlass, apostropheGem, vowelSphereO, elisionBadgeMesh);
    root.add(elisionGroup);

    // -----------------------------------------------------------------------
    // 9. Ch 4 — Indefinite Articles:
    //    (A) "Any one among many" vs "That exact one" visual showcase
    //    (B) Brass Mirror Balance (UN orso [NO '] vs UN'isola [YES '])
    // -----------------------------------------------------------------------
    indefiniteGroup = new THREE.Group();
    indefiniteGroup.position.set(4.3, 0.05, 0.6);

    // (A) Row of 5 identical books ("uno qualsiasi tra tanti") vs 1 spotlighted book ("quello preciso")
    manyRowGroup = new THREE.Group();
    manyRowGroup.position.set(0, 3.65, -0.6);
    const shelfTray = makeMesh(trackGeo(new THREE.BoxGeometry(3.8, 0.14, 0.95)), oakMat);
    manyRowGroup.add(shelfTray);

    const anyColors = ['#6366f1', '#8b5cf6', '#a855f7', '#7c3aed', '#6366f1'];
    for (let i = 0; i < 5; i += 1) {
      const mb = buildBookProp(anyColors[i], brassMat, 0.58);
      mb.position.set(-1.32 + i * 0.66, 0.24, 0);
      mb.rotation.y = Math.PI * 0.5;
      manyRowGroup.add(mb);
      manyBooks.push(mb);
    }
    manySelectorHalo = makeMesh(
      trackGeo(new THREE.TorusGeometry(0.42, 0.055, 10, 24)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#c084fc', emissive: '#a855f7', emissiveIntensity: 0.9, roughness: 0.15 })),
      false,
      false
    );
    manySelectorHalo.rotation.x = Math.PI * 0.5;
    manySelectorHalo.position.set(0, 0.14, 0);

    const anyLabel = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.9, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'UN = uno qualsiasi tra tanti', '#f5f3ff', '#7c3aed', '#4c1d95', 640, 140, 42)), transparent: true }))
    );
    anyLabel.position.set(0, 1.05, 0);
    manyRowGroup.add(manySelectorHalo, anyLabel);
    indefiniteGroup.add(manyRowGroup);

    // (B) Mirror Balance Scale
    const balBase = makeMesh(trackGeo(new THREE.CylinderGeometry(1.15, 1.38, 0.45, 24)), walnutMat);
    balBase.position.y = 0.22;
    const balPillar = makeMesh(trackGeo(new THREE.CylinderGeometry(0.12, 0.18, 2.35, 14)), brassMat);
    balPillar.position.y = 1.4;
    const balJewel = makeMesh(
      trackGeo(new THREE.OctahedronGeometry(0.24, 0)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.65, clearcoat: 1 }))
    );
    balJewel.position.y = 2.62;

    balanceBeam = new THREE.Group();
    balanceBeam.position.y = 2.52;
    const bar = makeMesh(trackGeo(new THREE.BoxGeometry(3.2, 0.12, 0.16)), brassMat);
    balanceBeam.add(bar);

    // Left Pan: Masculine "UN orso" (NO apostrophe!)
    bearPan = new THREE.Group();
    bearPan.position.set(-1.38, -1.02, 0);
    const pDishL = makeMesh(trackGeo(new THREE.CylinderGeometry(0.76, 0.62, 0.12, 20)), trackMat(new THREE.MeshStandardMaterial({ color: '#0284c7', metalness: 0.35, roughness: 0.35 })));
    const bear = buildSculptedBear(oakMat);
    bear.position.y = 0.08;
    const tagUn = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.85, 0.56)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, "UN orso • NO '", '#e0f2fe', '#0284c7', '#0369a1', 480, 148, 50)), transparent: true }))
    );
    tagUn.position.set(0, 1.42, 0.15);
    shieldNoApos = makeMesh(
      trackGeo(new THREE.TorusGeometry(0.32, 0.055, 8, 20)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.75, transparent: true, opacity: 0.85 }))
    );
    shieldNoApos.position.set(0, 0.62, 0.52);
    bearPan.add(pDishL, bear, tagUn, shieldNoApos);

    // Right Pan: Feminine "UN'isola" (YES apostrophe!)
    islandPan = new THREE.Group();
    islandPan.position.set(1.38, -1.02, 0);
    const pDishR = makeMesh(trackGeo(new THREE.CylinderGeometry(0.76, 0.62, 0.12, 20)), trackMat(new THREE.MeshStandardMaterial({ color: '#e11d48', metalness: 0.35, roughness: 0.35 })));
    const isl2 = buildMiniIsland(sandMat, leafMat, barkMat);
    isl2.scale.setScalar(0.86);
    isl2.position.y = 0.1;
    const tagUna = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.85, 0.56)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, "UN'isola • SÌ '", '#ffe4e6', '#e11d48', '#be123c', 480, 148, 50)), transparent: true }))
    );
    tagUna.position.set(0, 1.42, 0.15);
    femAposGem = makeMesh(trackGeo(new THREE.OctahedronGeometry(0.22, 0)), aposMat);
    femAposGem.position.set(0, 1.05, 0.48);
    islandPan.add(pDishR, isl2, tagUna, femAposGem);

    // Hanging rods
    [-1.38, 1.38].forEach((px) => {
      const rod = makeMesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 1.02, 8)), brassMat, false, false);
      rod.position.set(px, -0.51, 0);
      balanceBeam.add(rod);
    });
    balanceBeam.add(bearPan, islandPan);
    definiteSingleHalo = balJewel;
    indefiniteGroup.add(balBase, balPillar, balJewel, balanceBeam);
    root.add(indefiniteGroup);

    // -----------------------------------------------------------------------
    // 10. Ch 5 — Partitives Crystal Showcase (Bread = un po' di, Vase of Flowers & Stars = alcuni)
    // -----------------------------------------------------------------------
    partitiveGroup = new THREE.Group();
    partitiveGroup.position.set(0, 0.08, 2.35);

    // Left: Warm golden bread loaf ("DEL pane = un po' di")
    const breadPed = makeMesh(trackGeo(new THREE.CylinderGeometry(0.95, 1.08, 0.45, 22)), walnutMat);
    breadPed.position.set(-1.6, 0.22, 0);
    const loaf = makeMesh(
      trackGeo(new THREE.SphereGeometry(0.56, 16, 14)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.72 }))
    );
    loaf.scale.set(1.35, 0.72, 0.85);
    loaf.position.set(-1.6, 0.72, 0);
    const breadGlass = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.92, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5)), glassMat);
    breadGlass.position.set(-1.6, 0.45, 0);
    swapTagBread = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.15, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, "DEL pane = un po' di", '#fef3c7', '#d97706', '#78350f', 512, 148, 44)), transparent: true }))
    );
    swapTagBread.position.set(-1.6, 1.95, 0);

    // Right: Faceted Crystal Vase with 5 blooming Flowers + 6 Orbiting Golden Stars ("DEI fiori / DELLE stelle = alcuni")
    const vasePed = makeMesh(trackGeo(new THREE.CylinderGeometry(0.95, 1.08, 0.45, 22)), walnutMat);
    vasePed.position.set(1.6, 0.22, 0);
    const vase = makeMesh(
      trackGeo(new THREE.CylinderGeometry(0.32, 0.44, 0.82, 12)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#a7f3d0', roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.65 }))
    );
    vase.position.set(1.6, 0.86, 0);

    const flowerCols = ['#f472b6', '#facc15', '#38bdf8', '#c084fc', '#fb7185'];
    for (let f = 0; f < 5; f += 1) {
      const fg = new THREE.Group();
      const ang = (f * Math.PI * 2) / 5;
      fg.position.set(1.6 + Math.cos(ang) * 0.18, 1.18, Math.sin(ang) * 0.18);
      const stem = makeMesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.58, 6)), leafMat, false, false);
      stem.position.y = 0.25;
      const bloom = makeMesh(
        trackGeo(new THREE.OctahedronGeometry(0.17, 1)),
        trackMat(new THREE.MeshPhysicalMaterial({ color: flowerCols[f], emissive: flowerCols[f], emissiveIntensity: 0.35, clearcoat: 0.8 }))
      );
      bloom.position.y = 0.56;
      fg.add(stem, bloom);
      partitiveGroup.add(fg);
      flowerStems.push({ group: fg, ang });
    }

    starOrbitGroup = new THREE.Group();
    starOrbitGroup.position.set(1.6, 2.25, 0);
    const starGeo = trackGeo(new THREE.OctahedronGeometry(0.16, 0));
    const starMat = trackMat(new THREE.MeshPhysicalMaterial({ color: '#fde047', emissive: '#f59e0b', emissiveIntensity: 0.75, metalness: 0.6, roughness: 0.15 }));
    for (let st = 0; st < 6; st += 1) {
      const a = (st * Math.PI * 2) / 6;
      const star = makeMesh(starGeo, starMat, false, false);
      star.position.set(Math.cos(a) * 0.92, Math.sin(a * 2) * 0.22, Math.sin(a) * 0.92);
      starOrbitGroup.add(star);
    }

    swapTagFlowers = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.35, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: trackTex(makeBadgeTexture(THREE, 'DEI fiori = alcuni', '#dcfce7', '#059669', '#065f46', 512, 148, 46)), transparent: true }))
    );
    swapTagFlowers.position.set(1.6, 3.05, 0);

    partitiveGroup.add(breadPed, loaf, breadGlass, swapTagBread, vasePed, vase, starOrbitGroup, swapTagFlowers);
    root.add(partitiveGroup);

    // -----------------------------------------------------------------------
    // 11. Atmosphere: 450 Golden Dust Motes (Points) & 70 Celebratory Stars (InstancedMesh)
    // -----------------------------------------------------------------------
    const moteCount = 450;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i += 1) {
      const a = hash(i * 3.7) * Math.PI * 2;
      const r = 1.5 + hash(i * 5.9) * 14.5;
      motePos[i * 3] = Math.cos(a) * r;
      motePos[i * 3 + 1] = 0.5 + hash(i * 7.3) * 10.5;
      motePos[i * 3 + 2] = Math.sin(a) * r;
    }
    const moteGeo = trackGeo(new THREE.BufferGeometry());
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = trackMat(
      new THREE.PointsMaterial({
        map: bokehTex,
        size: 0.25,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    motesPoints = new THREE.Points(moteGeo, moteMat);
    root.add(motesPoints);

    // 70 InstancedMesh Metallic Star/Confetti pieces for Ch 6 finale (1 draw call!)
    const confCount = 70;
    const confGeo = trackGeo(new THREE.OctahedronGeometry(0.16, 0));
    const confMat = trackMat(new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 0.65, roughness: 0.22 }));
    confettiInstanced = new THREE.InstancedMesh(confGeo, confMat, confCount);
    const confCols = [
      new THREE.Color('#facc15'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#f472b6'),
      new THREE.Color('#34d399'),
      new THREE.Color('#fb923c'),
    ];
    for (let i = 0; i < confCount; i += 1) {
      confettiInstanced.setColorAt(i, confCols[i % confCols.length]);
      confettiData.push({
        ox: (hash(i * 11.3) - 0.5) * 13,
        oz: (hash(i * 13.7) - 0.5) * 9,
        speed: 1.7 + hash(i * 4.1) * 2.2,
        spin: 2.5 + hash(i * 7.9) * 4.0,
        delay: hash(i * 2.9) * 1.1,
      });
    }
    if (confettiInstanced.instanceColor) confettiInstanced.instanceColor.needsUpdate = true;
    confettiInstanced.visible = false;
    root.add(confettiInstanced);

    scene.add(root);
  }

  function update(timeSec, dt, state = {}) {
    const lang = state.lang === 'en' ? 'en' : 'it';
    const chapterIndex = Number.isFinite(state.chapterIndex) ? state.chapterIndex : 0;

    if (skyMat) skyMat.uniforms.uTime.value = timeSec;

    // 1. Update Mechanical Board only when chapter/lang/phase changes
    let phase = 'std';
    if (chapterIndex === 2 && timeSec >= 47.2) phase = 'plural';
    if (chapterIndex === 3) phase = timeSec < 65.5 ? 'compare' : 'apostrophe';
    if (chapterIndex === 5) phase = timeSec >= 105.2 ? 'solved' : 'ask';
    const boardKey = `${chapterIndex}|${lang}|${phase}`;
    if (boardKey !== lastBoardKey && boardCtx && boardTex) {
      drawLibraryBoard(boardCtx, 1536, 768, chapterIndex, lang, phase);
      boardTex.needsUpdate = true;
      lastBoardKey = boardKey;
    }

    // 2. Continuous ambient clockwork & atmosphere
    gears.forEach((g) => {
      g.group.rotation.z = timeSec * g.speed;
    });
    lanterns.forEach((l) => {
      l.group.rotation.z = Math.sin(timeSec * 1.3 + l.phase) * 0.05;
    });
    if (motesPoints) {
      motesPoints.rotation.y = timeSec * 0.025;
      motesPoints.position.y = Math.sin(timeSec * 0.5) * 0.28;
    }

    // 3. Ch 1 — Magnetic Concordance Rail & Crystal Key
    if (railGroup) {
      const vis = smoothWindow(timeSec, -0.5, 0.8, 17.2, 18.4);
      railGroup.visible = vis > 0.01;
      railGroup.scale.setScalar(Math.max(0.01, easeOutCubic(vis)));
      if (railKey) {
        const slideU = easeOutCubic(clamp01((timeSec - 7.5) / 3.4));
        railKey.position.x = lerp(-2.1, 0.42, slideU);
        railKey.position.y = 1.15 + Math.sin(timeSec * 2.4) * 0.06;
        railKey.rotation.x = Math.sin(timeSec * 1.6) * 0.08;
      }
      if (railRingMat) {
        const locked = timeSec >= 10.6;
        railRingMat.emissiveIntensity = locked ? 1.15 + Math.sin(timeSec * 4.5) * 0.35 : 0.15;
      }
    }

    // 4. Ch 2 — Brass Carousel of Definite Articles
    if (carouselGroup) {
      const vis = smoothWindow(timeSec, 17.8, 19.2, 37.2, 38.6);
      carouselGroup.visible = vis > 0.01;
      carouselGroup.scale.setScalar(Math.max(0.01, easeOutBack(vis)));
      // Smooth showcase rotation: Book -> Backpack -> Apple
      let targetRot = 0;
      if (timeSec < 27.5) targetRot = lerp(0.15, -0.25, clamp01((timeSec - 18) / 9.5));
      else if (timeSec < 34.0) targetRot = lerp(-0.25, -0.75, easeOutCubic((timeSec - 27.5) / 3.2));
      else targetRot = lerp(-0.75, -2.55, easeOutCubic((timeSec - 34.0) / 3.2));
      carouselGroup.rotation.y = targetRot;

      const showPlur = smoothWindow(timeSec, 22.8, 24.4, 37.8, 38.5);
      extraBooks.forEach((b) => {
        b.visible = showPlur > 0.05;
        b.scale.setScalar(Math.max(0.01, easeOutBack(showPlur)));
      });
      extraApples.forEach((a) => {
        a.visible = showPlur > 0.05;
        a.scale.setScalar(Math.max(0.01, easeOutBack(showPlur)));
      });
      if (extraZainoTag) {
        const zPop = smoothWindow(timeSec, 28.0, 29.6, 37.2, 38.2);
        extraZainoTag.visible = zPop > 0.01;
        extraZainoTag.scale.setScalar(Math.max(0.01, easeOutBack(zPop)));
      }
    }

    // 5. Ch 3 — Elision Altar (L' Crystal Gem + Bonsai & Island)
    if (elisionGroup) {
      const activeCh3 = chapterIndex === 2;
      if (elisionLight) {
        elisionLight.intensity = activeCh3 ? 2.6 + Math.sin(timeSec * 3.5) * 0.45 : 0.6;
      }
      const isPlural = activeCh3 && timeSec >= 47.2;
      if (isPlural !== currentElisionPlural && elisionBadgeMesh) {
        elisionBadgeMesh.material.map = isPlural ? texBadgeGliAlberi : texBadgeLAlbero;
        elisionBadgeMesh.material.needsUpdate = true;
        currentElisionPlural = isPlural;
      }
      if (apostropheGem) {
        const dropU = easeOutBack(clamp01((timeSec - 42.0) / 2.2));
        const hidePl = 1 - clamp01((timeSec - 47.0) / 1.2);
        const s = activeCh3 ? dropU * hidePl : 0.65;
        apostropheGem.visible = s > 0.02;
        apostropheGem.scale.setScalar(Math.max(0.01, s));
        apostropheGem.position.y = lerp(4.6, 2.75, dropU) + Math.sin(timeSec * 2.8) * 0.08;
        apostropheGem.rotation.y = timeSec * 1.4;
      }
      if (vowelSphereO) {
        const dissolve = activeCh3 ? 1 - clamp01((timeSec - 41.2) / 1.4) : 0;
        vowelSphereO.visible = dissolve > 0.02;
        vowelSphereO.scale.setScalar(Math.max(0.01, dissolve));
        vowelSphereO.rotation.y = timeSec * 3.0;
      }
      const plS = activeCh3 ? easeOutBack(clamp01((timeSec - 47.4) / 1.4)) : 0;
      pluralTrees.forEach((pt) => {
        pt.visible = plS > 0.02;
        pt.scale.setScalar(Math.max(0.01, plS));
      });
    }

    // 6. Ch 4 — Indefinite Articles ("Any one among many" + UN vs UN' Balance Scale)
    if (indefiniteGroup) {
      const activeCh4 = chapterIndex === 3;
      if (balanceLightL) balanceLightL.intensity = activeCh4 ? 2.1 : 0.55;
      if (balanceLightR) balanceLightR.intensity = activeCh4 ? 2.2 : 0.55;

      // "Any one among many" cycling selector halo in first half of Ch 4
      if (manyRowGroup) {
        const showMany = smoothWindow(timeSec, 56.2, 57.6, 65.2, 66.4);
        manyRowGroup.visible = showMany > 0.01;
        manyRowGroup.scale.setScalar(Math.max(0.01, easeOutBack(showMany)));
        const pickedIdx = Math.floor(timeSec * 1.35) % 5;
        manyBooks.forEach((mb, idx) => {
          mb.position.y = idx === pickedIdx ? 0.54 + Math.sin(timeSec * 5) * 0.06 : 0.24;
        });
        if (manySelectorHalo) {
          manySelectorHalo.position.x = -1.32 + pickedIdx * 0.66;
          manySelectorHalo.rotation.z = timeSec * 2.4;
        }
      }

      if (balanceBeam) {
        const tilt = activeCh4
          ? (timeSec >= 66.0 && timeSec < 71.0 ? 0.14 : timeSec >= 71.0 ? -0.14 : Math.sin(timeSec * 1.6) * 0.07)
          : Math.sin(timeSec * 1.1) * 0.04;
        balanceBeam.rotation.z = tilt;
        if (bearPan) bearPan.rotation.z = -tilt;
        if (islandPan) islandPan.rotation.z = -tilt;
      }
      if (shieldNoApos) {
        shieldNoApos.rotation.z = timeSec * 1.5;
        shieldNoApos.scale.setScalar(activeCh4 && timeSec >= 66.0 && timeSec < 71.2 ? 1.2 + Math.sin(timeSec * 5) * 0.08 : 0.9);
      }
      if (femAposGem) {
        femAposGem.rotation.y = timeSec * 2.2;
        femAposGem.position.y = 1.05 + Math.sin(timeSec * 3.0) * 0.08;
        femAposGem.scale.setScalar(activeCh4 && timeSec >= 71.0 ? 1.35 : 0.9);
      }
      if (definiteSingleHalo) {
        definiteSingleHalo.rotation.y = timeSec * 1.2;
      }
    }

    // 7. Ch 5 — Partitives Crystal Showcase
    if (partitiveGroup) {
      const vis = smoothWindow(timeSec, 75.8, 77.2, 94.4, 95.6);
      partitiveGroup.visible = vis > 0.01;
      partitiveGroup.scale.setScalar(Math.max(0.01, easeOutBack(vis)));
      if (partitiveLight) partitiveLight.intensity = vis > 0.1 ? 2.2 : 0.45;
      flowerStems.forEach((fs, idx) => {
        fs.group.rotation.z = Math.sin(timeSec * 2.2 + idx) * 0.08;
      });
      if (starOrbitGroup) {
        starOrbitGroup.rotation.y = timeSec * 0.85;
      }
      if (swapTagBread) swapTagBread.position.y = 1.95 + Math.sin(timeSec * 2.1) * 0.07;
      if (swapTagFlowers) swapTagFlowers.position.y = 3.05 + Math.cos(timeSec * 2.1) * 0.07;
    }

    // 8. Ch 6 — InstancedMesh Celebratory Golden Stars (t >= 105.4)
    if (confettiInstanced) {
      const showConf = timeSec >= 105.4;
      confettiInstanced.visible = showConf;
      if (showConf) {
        const dtC = timeSec - 105.4;
        for (let i = 0; i < confettiData.length; i += 1) {
          const ci = confettiData[i];
          const tL = Math.max(0, dtC - ci.delay);
          const fallY = 9.0 - ((tL * ci.speed) % 8.8);
          dummy.position.set(ci.ox + Math.sin(tL * 2.4 + i) * 0.45, Math.max(0.3, fallY), ci.oz);
          dummy.rotation.set(tL * ci.spin, tL * ci.spin * 0.7, tL * 1.3);
          dummy.scale.setScalar(1.0);
          dummy.updateMatrix();
          confettiInstanced.setMatrixAt(i, dummy.matrix);
        }
        confettiInstanced.instanceMatrix.needsUpdate = true;
      }
    }

    // Dynamic warm board focus light
    if (spotFocusLight) {
      spotFocusLight.intensity = chapterIndex === 5 && timeSec >= 105.4 ? 3.2 : 1.9;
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
