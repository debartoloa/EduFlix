export const manifest = {
  id: 'partita-doppia',
  title: 'La Partita Doppia in Economia Aziendale',
  titleEn: 'Double-Entry Bookkeeping in Accounting',
  durationSec: 120,
  chapters: [
    { id: 'origini', startSec: 0, title: 'Venezia 1494', titleEn: 'Venice 1494' },
    { id: 'mastrino', startSec: 18, title: 'Il Mastrino a T', titleEn: 'The T-Account' },
    { id: 'due-mondi', startSec: 36, title: 'I Due Mondi', titleEn: 'Two Perspectives' },
    { id: 'novacaffe', startSec: 59, title: 'Nasce NovaCaffè', titleEn: 'NovaCaffè Startup' },
    { id: 'permutazione', startSec: 82, title: 'Vendita e Incasso', titleEn: 'Sales & Swaps' },
    { id: 'bilancio', startSec: 99, title: 'Il Bilancio Quadra!', titleEn: 'Perfect Balance' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 8.6,
      it: "Venezia, 1494: il frate matematico Luca Pacioli codifica il metodo che ancora oggi regge l'economia mondiale: la Partita Doppia.",
      en: 'Venice, 1494: mathematician friar Luca Pacioli codifies the method still powering global accounting today: Double-Entry Bookkeeping.',
    },
    {
      startSec: 9.1,
      endSec: 17.5,
      it: 'Il suo segreto è elegante e potentissimo: ogni operazione aziendale viene osservata sotto due aspetti, mantenendo sempre la bilancia in perfetto equilibrio.',
      en: 'Its secret is elegant and powerful: every business transaction is recorded from two sides, keeping the accounting scale in perfect balance.',
    },
    {
      startSec: 18.3,
      endSec: 26.8,
      it: 'Primo passo fondamentale: dimentica il significato quotidiano delle parole! In contabilità, Dare indica solo la sezione sinistra del conto, e Avere la sezione destra.',
      en: 'First key rule: forget the everyday meaning of the words! In Italian accounting, Dare simply means the left side of an account, and Avere the right side.',
    },
    {
      startSec: 27.3,
      endSec: 35.4,
      it: 'Ogni conto ha la forma di un mastrino a T. La legge ferrea della Partita Doppia è una sola: il totale in Dare deve sempre eguagliare il totale in Avere.',
      en: 'Every account is shaped like a T-account. The iron law of Double-Entry is simple: total debits on the left must always equal total credits on the right.',
    },
    {
      startSec: 36.2,
      endSec: 43.2,
      it: 'Ma come decidiamo dove scrivere ogni importo? Osserviamo ogni fatto di gestione sotto due aspetti: quello Finanziario, originario, e quello Economico, derivato.',
      en: 'How do we decide where to record each amount? We inspect every transaction through two lenses: the Financial aspect and the Economic aspect.',
    },
    {
      startSec: 43.7,
      endSec: 51.0,
      it: 'Nei conti Finanziari, cioè cassa, banca, crediti e debiti, le variazioni positive entrano in Dare e le variazioni negative in Avere.',
      en: 'In Financial accounts — cash, bank, receivables, and payables — positive changes enter on the left in Dare, and negative ones on the right in Avere.',
    },
    {
      startSec: 51.5,
      endSec: 58.5,
      it: 'Nei conti Economici funziona esattamente a specchio: i costi vanno in Dare come variazioni negative, mentre ricavi e capitale proprio vanno in Avere.',
      en: 'Economic accounts work like a mirror: costs go on the left as negative changes, while revenues and owner equity go on the right in Avere.',
    },
    {
      startSec: 59.3,
      endSec: 66.0,
      it: "Mettiamolo subito in pratica con un'azienda vera: nasce NovaCaffè! I soci versano diecimila euro sul conto corrente bancario aziendale.",
      en: "Let's put this into action with a real startup: NovaCaffè is born! The founders deposit ten thousand euros into the company bank account.",
    },
    {
      startSec: 66.5,
      endSec: 74.0,
      it: 'Banca conto corrente registra diecimila euro in Dare come variazione finanziaria positiva; in contropartita, il Capitale Sociale sale in Avere.',
      en: 'Bank Account records ten thousand euros in Dare as a positive financial flow; in return, Share Capital rises in Avere as owner equity.',
    },
    {
      startSec: 74.5,
      endSec: 81.5,
      it: 'Ora compriamo duemila euro di caffè con pagamento a trenta giorni: un costo in Dare su Merci conto acquisti, e un debito in Avere verso i fornitori.',
      en: 'Next we buy two thousand euros of coffee beans on thirty-day credit: a cost in Dare under Purchases, and a liability in Avere under Accounts Payable.',
    },
    {
      startSec: 82.3,
      endSec: 90.2,
      it: 'Le vendite decollano! Incassiamo tremilacinquecento euro in banca: Banca sale in Dare e Merci conto vendite registra il ricavo in Avere.',
      en: 'Sales take off! We collect three thousand five hundred euros in the bank: Bank rises in Dare, and Sales Revenue is credited in Avere.',
    },
    {
      startSec: 90.7,
      endSec: 98.5,
      it: 'Alla scadenza paghiamo i duemila euro al fornitore: i Debiti si chiudono in Dare, la Banca scende in Avere. È una permutazione finanziaria!',
      en: 'When the invoice falls due, we pay two thousand euros to our supplier: Payables close out in Dare, Bank decreases in Avere — a pure financial swap!',
    },
    {
      startSec: 99.3,
      endSec: 106.8,
      it: 'A fine esercizio i mastrini confluiscono nei due prospetti del Bilancio: il Conto Economico calcola il risultato, millecinquecento euro di utile netto!',
      en: 'At year-end, all T-accounts flow into two financial statements: the Income Statement reveals our result — fifteen hundred euros in net profit!',
    },
    {
      startSec: 107.3,
      endSec: 114.2,
      it: 'Nello Stato Patrimoniale, la liquidità in banca di undicimilacinquecento euro eguaglia Capitale Sociale più Utile. Il bilancio quadra al centesimo!',
      en: 'On the Balance Sheet, eleven thousand five hundred euros in bank cash exactly equals Share Capital plus Net Profit. Every cent balances!',
    },
    {
      startSec: 114.7,
      endSec: 119.5,
      it: "Metti in pausa ed esplora in 3D la bilancia, i mastrini e il bilancio di NovaCaffè: ora parli il linguaggio universale dell'economia aziendale.",
      en: 'Pause and explore the 3D scale, T-accounts, and financial statements of NovaCaffè: you now speak the universal language of business economics.',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.42 },
    { atSec: 11.4, type: 'nuclear_lock', gain: 0.48 },
    { atSec: 18.0, type: 'transition', gain: 0.45 },
    { atSec: 29.8, type: 'pulse', gain: 0.42 },
    { atSec: 36.0, type: 'transition', gain: 0.48 },
    { atSec: 44.2, type: 'pulse', gain: 0.38 },
    { atSec: 51.8, type: 'photon_emit', gain: 0.42 },
    { atSec: 59.0, type: 'transition', gain: 0.5 },
    { atSec: 67.2, type: 'whoosh', duration: 0.9, gain: 0.45 },
    { atSec: 69.2, type: 'nuclear_lock', gain: 0.52 },
    { atSec: 75.4, type: 'whoosh', duration: 0.9, gain: 0.45 },
    { atSec: 77.4, type: 'nuclear_lock', gain: 0.52 },
    { atSec: 82.0, type: 'transition', gain: 0.45 },
    { atSec: 83.6, type: 'photon_emit', gain: 0.45 },
    { atSec: 85.6, type: 'nuclear_lock', gain: 0.5 },
    { atSec: 91.5, type: 'whoosh', duration: 0.85, gain: 0.44 },
    { atSec: 93.6, type: 'chime', gain: 0.46 },
    { atSec: 99.0, type: 'transition', gain: 0.55 },
    { atSec: 103.0, type: 'photon_emit', gain: 0.5 },
    { atSec: 109.5, type: 'nuclear_lock', gain: 0.56 },
    { atSec: 115.0, type: 'orbit_hum', gain: 0.4 },
    { atSec: 118.2, type: 'chime', gain: 0.45 },
  ],
  cameraKeyframes: [
    // Ch 1: Venice 1494 — open Pacioli book & golden balance scale reveal
    { atSec: 0, position: [5.5, 6.2, 20.5], target: [0, 3.6, 2.2] },
    { atSec: 9, position: [-4.5, 6.5, 20.8], target: [0, 4.0, 0.2] },
    { atSec: 17.5, position: [0.5, 6.0, 21.8], target: [0, 4.0, 0.5] },
    // Ch 2: Giant T-Account front-and-center (cinema safe zone)
    { atSec: 19.5, position: [0, 4.8, 20.6], target: [0, 4.0, 4.6] },
    { atSec: 28, position: [-2.6, 5.2, 21.4], target: [0, 4.0, 3.4] },
    { atSec: 35.5, position: [2.2, 5.5, 22.8], target: [0, 4.0, 2.8] },
    // Ch 3: Dual Worlds (Financial Emerald left, Economic Coral right — full margin framing)
    { atSec: 38, position: [0, 5.6, 25.2], target: [0, 3.9, 3.6] },
    { atSec: 45.5, position: [-4.6, 5.2, 20.2], target: [-4.2, 4.1, 4.0] },
    { atSec: 53.5, position: [4.6, 5.2, 20.2], target: [4.2, 4.1, 4.0] },
    { atSec: 58.5, position: [0, 6.0, 26.2], target: [0, 3.6, 3.4] },
    // Ch 4: NovaCaffè Startup & First 2 Entries
    { atSec: 61.5, position: [2.8, 5.8, 22.5], target: [0, 2.4, 5.4] },
    { atSec: 68.5, position: [-3.4, 6.2, 26.8], target: [-1.2, 2.5, 3.4] },
    { atSec: 76.5, position: [3.4, 6.2, 26.8], target: [1.2, 2.5, 3.4] },
    // Ch 5: Sales & Financial Swap
    { atSec: 84.5, position: [4.8, 6.2, 27.6], target: [2.2, 2.6, 3.6] },
    { atSec: 93.5, position: [1.6, 6.4, 27.4], target: [0.4, 2.5, 3.2] },
    // Ch 6: Bilancio d'Esercizio Grand Finale
    { atSec: 101, position: [-4.5, 5.8, 23.2], target: [-3.6, 3.4, 3.6] },
    { atSec: 109.5, position: [4.5, 5.8, 23.2], target: [3.6, 3.4, 3.6] },
    { atSec: 115.5, position: [0, 6.6, 26.6], target: [0, 3.2, 2.4] },
    { atSec: 120, position: [6.4, 7.0, 25.8], target: [0, 3.3, 2.2] },
  ],
  audioTracks: [
    {
      id: 'neural-it-william',
      lang: 'it',
      label: 'William (Baritono Multi)',
      files: Array.from({ length: 15 }, (_, i) => `./lessons/audio/partita-doppia/it/william/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-giuseppe',
      lang: 'it',
      label: 'Giuseppe (Calda IT)',
      files: Array.from({ length: 15 }, (_, i) => `./lessons/audio/partita-doppia/it/giuseppe/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (Donna IT)',
      files: Array.from({ length: 15 }, (_, i) => `./lessons/audio/partita-doppia/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-brian',
      lang: 'it',
      label: 'Brian (Spot Multi)',
      files: Array.from({ length: 15 }, (_, i) => `./lessons/audio/partita-doppia/it/brian/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from({ length: 15 }, (_, i) => `./lessons/audio/partita-doppia/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`),
    },
  ],
};

// ---------------------------------------------------------------------------
// Pure deterministic math helpers
// ---------------------------------------------------------------------------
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

/**
 * Deterministic damped-beam impulse when DARE lands first (tilts left: +Z angle)
 * and matching AVERE lands shortly after (snaps back to 0.0° with damped ringing).
 */
function balanceImpulse(timeSec, tDare, tAvere, amp = 0.22) {
  if (timeSec < tDare || timeSec > tAvere + 4.5) return 0;
  if (timeSec < tAvere) {
    const u = clamp01((timeSec - tDare) / Math.max(0.15, tAvere - tDare));
    return amp * Math.sin(u * Math.PI * 0.5) * (1 + 0.08 * Math.sin(u * 10));
  }
  const dt = timeSec - tAvere;
  return amp * Math.exp(-2.8 * dt) * Math.cos(8.5 * dt);
}

/**
 * Compute deterministic quadratic Bezier arc point for flying value packets.
 */
function evalArc(p0, p1, liftY, u) {
  const t = clamp01(u);
  const inv = 1 - t;
  const mx = (p0[0] + p1[0]) * 0.5;
  const my = Math.max(p0[1], p1[1]) + liftY;
  const mz = (p0[2] + p1[2]) * 0.5;
  return [
    inv * inv * p0[0] + 2 * inv * t * mx + t * t * p1[0],
    inv * inv * p0[1] + 2 * inv * t * my + t * t * p1[1],
    inv * inv * p0[2] + 2 * inv * t * mz + t * t * p1[2],
  ];
}

// ---------------------------------------------------------------------------
// High-resolution procedural CanvasTexture generators
// ---------------------------------------------------------------------------
function makeObservatoryFloorTexture(THREE, maxAniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Deep polished slate marble radial gradient
  const bg = ctx.createRadialGradient(512, 512, 30, 512, 512, 512);
  bg.addColorStop(0, '#172033');
  bg.addColorStop(0.55, '#0e1422');
  bg.addColorStop(1, '#080b13');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle marble veins
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 36; i += 1) {
    ctx.beginPath();
    const x0 = hash(i * 4.1) * 1024;
    const y0 = hash(i * 7.3) * 1024;
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(
      x0 + (hash(i * 2.9) - 0.5) * 320,
      y0 + (hash(i * 6.7) - 0.5) * 320,
      x0 + (hash(i * 11.3) - 0.5) * 460,
      y0 + (hash(i * 13.7) - 0.5) * 460
    );
    ctx.stroke();
  }

  // Architectural golden ledger rings & compass ticks
  const rings = [110, 210, 320, 425, 490];
  rings.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? 'rgba(245, 158, 11, 0.24)' : 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = idx === 3 ? 3 : 1.5;
    ctx.stroke();
  });

  // Radial ledger lines
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const inner = i % 3 === 0 ? 110 : 320;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a) * inner, 512 + Math.sin(a) * inner);
    ctx.lineTo(512 + Math.cos(a) * 490, 512 + Math.sin(a) * 490);
    ctx.strokeStyle = i % 6 === 0 ? 'rgba(245, 158, 11, 0.22)' : 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = i % 6 === 0 ? 2 : 1;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeParchmentPageTexture(THREE, side, maxAniso) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 680;
  const ctx = c.getContext('2d');

  // Warm illuminated parchment gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#f5e6c8');
  grad.addColorStop(0.5, '#ebd6ad');
  grad.addColorStop(1, '#dcc08d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Decorative Renaissance crimson/gold border
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 464, 632);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 440, 608);

  ctx.textAlign = 'center';
  if (side === 'left') {
    ctx.fillStyle = '#991b1b';
    ctx.font = '800 32px Georgia, serif';
    ctx.fillText('SUMMA DE ARITHMETICA', 256, 108);
    ctx.fillStyle = '#451a03';
    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillText('Fra Luca Pacioli • Venezia 1494', 256, 152);

    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, 178);
    ctx.lineTo(422, 178);
    ctx.stroke();

    // Ornamental illuminated initial "P"
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(68, 215, 76, 76);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(68, 215, 76, 76);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 54px Georgia, serif';
    ctx.fillText('P', 106, 272);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#3b1d0c';
    ctx.font = '600 22px Georgia, serif';
    const lines = [
      'artita Doppia:',
      'il metodo veneziano',
      'che unisce ogni fatto',
      'economico e finanziario',
      'in perpetuo equilibrio.',
    ];
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, idx < 2 ? 160 : 72, 244 + idx * 42);
    });

    // Small golden balance emblem
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(256, 480);
    ctx.lineTo(256, 580);
    ctx.moveTo(160, 505);
    ctx.lineTo(352, 505);
    ctx.moveTo(210, 580);
    ctx.lineTo(302, 580);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#991b1b';
    ctx.font = '800 30px Georgia, serif';
    ctx.fillText('PARTICULARIS DE COMPUTIS', 256, 108);
    ctx.fillStyle = '#451a03';
    ctx.font = '700 26px Georgia, serif';
    ctx.fillText('DARE          |          AVERE', 256, 175);

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(70, 198);
    ctx.lineTo(442, 198);
    ctx.moveTo(256, 198);
    ctx.lineTo(256, 530);
    ctx.stroke();

    ctx.font = '600 22px Georgia, serif';
    ctx.fillStyle = '#1e3a8a';
    ctx.fillText('Per Cassa', 160, 250);
    ctx.fillText('Ducati 100', 160, 290);
    ctx.fillText('Per Merci', 160, 360);
    ctx.fillText('Ducati 40', 160, 400);

    ctx.fillStyle = '#92400e';
    ctx.fillText('A Capitale', 350, 250);
    ctx.fillText('Ducati 100', 350, 290);
    ctx.fillText('A Fornitori', 350, 360);
    ctx.fillText('Ducati 40', 350, 400);

    ctx.fillStyle = '#065f46';
    ctx.font = '800 25px Georgia, serif';
    ctx.fillText('Σ DARE  =  Σ AVERE', 256, 588);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeBoardBase(ctx, w, h, borderHex, headerBg, title, subtitle = '') {
  ctx.clearRect(0, 0, w, h);

  // Dark translucent glass card body
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, h - 20, 28);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, 'rgba(13, 18, 32, 0.95)');
  bg.addColorStop(1, 'rgba(8, 11, 20, 0.96)');
  ctx.fillStyle = bg;
  ctx.fill();

  // Header band
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, subtitle ? 112 : 84, [28, 28, 0, 0]);
  ctx.fillStyle = headerBg;
  ctx.fill();
  ctx.restore();

  // Outer glowing border
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, h - 20, 28);
  ctx.lineWidth = 5;
  ctx.strokeStyle = borderHex;
  ctx.stroke();

  // Title text
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 38px Montserrat, Inter, sans-serif';
  ctx.fillText(title, w / 2, subtitle ? 52 : 54);

  if (subtitle) {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.88)';
    ctx.font = '600 22px Inter, sans-serif';
    ctx.fillText(subtitle, w / 2, 92);
  }
}

function drawHeroTAccountCanvas(canvas, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';

  makeBoardBase(
    ctx,
    w,
    h,
    '#38BDF8',
    'rgba(14, 116, 144, 0.34)',
    isEn ? 'THE T-ACCOUNT (MASTRINO A T)' : 'IL MASTRINO A "T" — NOME DEL CONTO',
    isEn
      ? 'Pure positional rule: Left = DARE (Debit)  •  Right = AVERE (Credit)'
      : 'Convenzione puramente geometrica: Sinistra = DARE  •  Destra = AVERE'
  );

  // Big glowing T structure
  const topY = 175;
  const botY = 530;

  // Left & Right subtle column tint
  ctx.fillStyle = 'rgba(56, 189, 248, 0.09)';
  ctx.fillRect(46, topY, w / 2 - 52, botY - topY);
  ctx.fillStyle = 'rgba(245, 158, 11, 0.09)';
  ctx.fillRect(w / 2 + 6, topY, w / 2 - 52, botY - topY);

  // Bold white/gold T lines
  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(46, topY);
  ctx.lineTo(w - 46, topY);
  ctx.moveTo(w / 2, topY);
  ctx.lineTo(w / 2, botY);
  ctx.stroke();

  // Left side: DARE
  ctx.textAlign = 'center';
  ctx.fillStyle = '#38BDF8';
  ctx.font = '800 54px Montserrat, sans-serif';
  ctx.fillText('DARE', w * 0.27, 242);

  ctx.fillStyle = '#BAE6FD';
  ctx.font = '700 26px Inter, sans-serif';
  ctx.fillText(isEn ? '← LEFT SECTION (Debit)' : '← SEZIONE SINISTRA', w * 0.27, 294);

  ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
  ctx.font = '500 23px Inter, sans-serif';
  ctx.fillText(isEn ? 'Financial: +Cash, +Receivables' : 'Finanziario: VF+ (+Denaro, +Crediti)', w * 0.27, 366);
  ctx.fillText(isEn ? 'Economic: Costs (VE−)' : 'Economico: VE− (Costi)', w * 0.27, 412);

  // Right side: AVERE
  ctx.fillStyle = '#F59E0B';
  ctx.font = '800 54px Montserrat, sans-serif';
  ctx.fillText('AVERE', w * 0.73, 242);

  ctx.fillStyle = '#FDE68A';
  ctx.font = '700 26px Inter, sans-serif';
  ctx.fillText(isEn ? 'RIGHT SECTION (Credit) →' : 'SEZIONE DESTRA →', w * 0.73, 294);

  ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
  ctx.font = '500 23px Inter, sans-serif';
  ctx.fillText(isEn ? 'Financial: −Cash, +Payables' : 'Finanziario: VF− (−Denaro, +Debiti)', w * 0.73, 366);
  ctx.fillText(isEn ? 'Economic: Revenues & Equity (VE+)' : 'Economico: VE+ (Ricavi & Capitale)', w * 0.73, 412);

  // Bottom golden equilibrium pill
  ctx.beginPath();
  ctx.roundRect(140, 548, w - 280, 62, 18);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.fillStyle = '#6EE7B7';
  ctx.font = '800 30px Montserrat, sans-serif';
  ctx.fillText(
    isEn ? 'GOLDEN RULE:  Σ DARE  =  Σ AVERE' : 'LEGGE FERREA:  TOTALE DARE  =  TOTALE AVERE',
    w / 2,
    580
  );
}

function drawDualWorldCanvas(canvas, kind, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';
  const isFin = kind === 'financial';

  makeBoardBase(
    ctx,
    w,
    h,
    isFin ? '#10B981' : '#F43F5E',
    isFin ? 'rgba(16, 185, 129, 0.28)' : 'rgba(244, 63, 94, 0.28)',
    isFin
      ? (isEn ? 'FINANCIAL ACCOUNTS' : 'CONTI FINANZIARI')
      : (isEn ? 'ECONOMIC ACCOUNTS' : 'CONTI ECONOMICI'),
    isFin
      ? (isEn ? 'Primary Aspect • Cash, Bank, Credits, Debts' : 'Aspetto Originario • Cassa, Banca, Crediti, Debiti')
      : (isEn ? 'Derived Aspect • Costs, Revenues, Equity' : 'Aspetto Derivato • Costi, Ricavi, Patrimonio Netto')
  );

  // T-diagram inside
  const topY = 170;
  const botY = 515;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(48, topY);
  ctx.lineTo(w - 48, topY);
  ctx.moveTo(w / 2, topY);
  ctx.lineTo(w / 2, botY);
  ctx.stroke();

  // Column headings
  ctx.textAlign = 'center';
  ctx.font = '800 34px Montserrat, sans-serif';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('DARE', w * 0.27, 214);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('AVERE', w * 0.73, 214);

  if (isFin) {
    // VF+ badge left
    ctx.beginPath();
    ctx.roundRect(96, 250, 260, 68, 16);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '800 40px Montserrat, sans-serif';
    ctx.fillText('VF +', 226, 286);

    // VF- badge right
    ctx.beginPath();
    ctx.roundRect(w - 356, 250, 260, 68, 16);
    ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
    ctx.fill();
    ctx.strokeStyle = '#FB7185';
    ctx.stroke();
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText('VF −', w - 226, 286);

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '600 25px Inter, sans-serif';
    const lRows = isEn ? ['+ Cash / Bank', '+ Receivables', '− Payables'] : ['+ Denaro / Banca', '+ Crediti', '− Debiti'];
    const rRows = isEn ? ['− Cash / Bank', '− Receivables', '+ Payables'] : ['− Denaro / Banca', '− Crediti', '+ Debiti'];
    lRows.forEach((txt, i) => ctx.fillText(txt, w * 0.27, 368 + i * 48));
    rRows.forEach((txt, i) => ctx.fillText(txt, w * 0.73, 368 + i * 48));
  } else {
    // VE- badge left (MIRROR!)
    ctx.beginPath();
    ctx.roundRect(96, 250, 260, 68, 16);
    ctx.fillStyle = 'rgba(244, 63, 94, 0.24)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#F43F5E';
    ctx.stroke();
    ctx.fillStyle = '#FDA4AF';
    ctx.font = '800 40px Montserrat, sans-serif';
    ctx.fillText('VE −', 226, 286);

    // VE+ badge right
    ctx.beginPath();
    ctx.roundRect(w - 356, 250, 260, 68, 16);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
    ctx.fill();
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('VE +', w - 226, 286);

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '600 25px Inter, sans-serif';
    const lRows = isEn ? ['+ Operating Costs', '(Purchases, Rent)', '− Owner Equity'] : ['Costi d\'esercizio', '(Merci, Servizi...)', '− Capitale Proprio'];
    const rRows = isEn ? ['+ Sales Revenues', '(Products, Fees)', '+ Owner Equity'] : ['Ricavi d\'esercizio', '(Vendite, Prestaz.)', '+ Capitale Proprio'];
    lRows.forEach((txt, i) => ctx.fillText(txt, w * 0.27, 368 + i * 48));
    rRows.forEach((txt, i) => ctx.fillText(txt, w * 0.73, 368 + i * 48));
  }

  // Bottom tag
  ctx.fillStyle = isFin ? '#34D399' : '#FDA4AF';
  ctx.font = '700 23px Montserrat, sans-serif';
  ctx.fillText(
    isFin
      ? (isEn ? 'DIRECT RULE:  + Left  |  − Right' : 'REGOLA DIRETTA:  + in Dare  |  − in Avere')
      : (isEn ? 'MIRROR RULE:  − Left  |  + Right' : 'FUNZIONA A SPECCHIO:  − in Dare  |  + in Avere'),
    w / 2,
    568
  );
}

function drawMastrinoCanvas(canvas, accountDef, stage, lang, isActive) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';

  const borderColor = isActive ? '#FFFFFF' : accountDef.accent;
  makeBoardBase(
    ctx,
    w,
    h,
    borderColor,
    accountDef.headerBg,
    isEn ? accountDef.titleEn : accountDef.titleIt,
    isEn ? accountDef.natureEn : accountDef.natureIt
  );

  // T lines
  const topY = 148;
  const botY = 412;
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.88)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(34, topY);
  ctx.lineTo(w - 34, topY);
  ctx.moveTo(w / 2, topY);
  ctx.lineTo(w / 2, botY);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = '800 24px Montserrat, sans-serif';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('DARE', w * 0.27, 178);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('AVERE', w * 0.73, 178);

  const dareRows = accountDef.entries.filter((e) => e.side === 'D' && e.step <= stage);
  const avereRows = accountDef.entries.filter((e) => e.side === 'A' && e.step <= stage);

  ctx.font = '700 27px Inter, sans-serif';
  dareRows.forEach((row, idx) => {
    const y = 232 + idx * 54;
    ctx.fillStyle = row.step === stage ? '#38BDF8' : '#E2E8F0';
    ctx.fillText(`€ ${row.amount.toLocaleString('it-IT')}`, w * 0.25, y);
    ctx.font = '700 18px Montserrat, sans-serif';
    ctx.fillStyle = row.tagColor;
    ctx.fillText(isEn ? row.tagEn || row.tag : row.tag, w * 0.25, y + 24);
    ctx.font = '700 27px Inter, sans-serif';
  });

  avereRows.forEach((row, idx) => {
    const y = 232 + idx * 54;
    ctx.fillStyle = row.step === stage ? '#FBBF24' : '#E2E8F0';
    ctx.fillText(`€ ${row.amount.toLocaleString('it-IT')}`, w * 0.75, y);
    ctx.font = '700 18px Montserrat, sans-serif';
    ctx.fillStyle = row.tagColor;
    ctx.fillText(isEn ? row.tagEn || row.tag : row.tag, w * 0.75, y + 24);
    ctx.font = '700 27px Inter, sans-serif';
  });

  // Footer running saldo
  const sumD = dareRows.reduce((acc, r) => acc + r.amount, 0);
  const sumA = avereRows.reduce((acc, r) => acc + r.amount, 0);
  const diff = sumD - sumA;

  ctx.beginPath();
  ctx.roundRect(38, 424, w - 76, 56, 14);
  const closed = stage >= 4 && sumD > 0 && diff === 0;
  ctx.fillStyle = closed ? 'rgba(16, 185, 129, 0.28)' : 'rgba(30, 41, 59, 0.78)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = closed ? '#10B981' : 'rgba(148, 163, 184, 0.35)';
  ctx.stroke();

  ctx.font = '800 23px Montserrat, sans-serif';
  if (sumD === 0 && sumA === 0) {
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(isEn ? 'Waiting for entries...' : 'In attesa di movimenti...', w / 2, 453);
  } else if (diff === 0) {
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(isEn ? 'BALANCE € 0  •  CLOSED ✓' : 'SALDO € 0  •  ESTINTO ✓', w / 2, 453);
  } else if (diff > 0) {
    ctx.fillStyle = '#7DD3FC';
    ctx.fillText(
      isEn ? `DARE BAL.: € ${diff.toLocaleString('it-IT')}` : `SALDO DARE: € ${diff.toLocaleString('it-IT')}`,
      w / 2,
      453
    );
  } else {
    ctx.fillStyle = '#FDE68A';
    ctx.fillText(
      isEn ? `AVERE BAL.: € ${Math.abs(diff).toLocaleString('it-IT')}` : `SALDO AVERE: € ${Math.abs(diff).toLocaleString('it-IT')}`,
      w / 2,
      453
    );
  }
}

function drawJournalCanvas(canvas, stage, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';

  makeBoardBase(
    ctx,
    w,
    h,
    '#F59E0B',
    'rgba(180, 83, 9, 0.32)',
    isEn ? 'GENERAL JOURNAL (LIBRO GIORNALE) — NOVACAFFÈ S.R.L.' : 'LIBRO GIORNALE — NOVACAFFÈ S.R.L.'
  );

  // Column header bar
  ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
  ctx.fillRect(28, 96, w - 56, 38);
  ctx.font = '800 20px Montserrat, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText(isEn ? 'OP.' : 'N.', 44, 116);
  ctx.fillText(isEn ? 'DOUBLE-ENTRY JOURNAL LINE' : 'ARTICOLO IN PARTITA DOPPIA', 105, 116);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('DARE (€)', w - 205, 116);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('AVERE (€)', w - 44, 116);

  const rows = [
    {
      step: 1,
      it: 'Banca c/c (VF+)   a   Capitale Sociale (VE+)',
      en: 'Bank Account (VF+)   to   Share Capital (VE+)',
      amt: '10.000',
    },
    {
      step: 2,
      it: 'Merci c/acquisti (VE−)   a   Debiti v/fornitori (VF−)',
      en: 'Coffee Purchases (VE−)   to   Accounts Payable (VF−)',
      amt: '2.000',
    },
    {
      step: 3,
      it: 'Banca c/c (VF+)   a   Merci c/vendite (VE+)',
      en: 'Bank Account (VF+)   to   Sales Revenue (VE+)',
      amt: '3.500',
    },
    {
      step: 4,
      it: 'Debiti v/fornitori (VF+)   a   Banca c/c (VF−)',
      en: 'Accounts Payable (VF+)   to   Bank Account (VF−)',
      amt: '2.000',
    },
  ];

  const totals = [0, 10000, 12000, 15500, 17500];

  rows.forEach((r, idx) => {
    const y = 164 + idx * 42;
    const shown = stage >= r.step;
    const active = stage === r.step;
    if (active) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.fillRect(28, y - 20, w - 56, 38);
    }
    ctx.font = active ? '700 21px Inter, sans-serif' : '500 20px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = shown ? (active ? '#FFFFFF' : '#CBD5E1') : 'rgba(148, 163, 184, 0.25)';
    ctx.fillText(`0${r.step}`, 44, y);
    ctx.fillText(shown ? (isEn ? r.en : r.it) : '• • •', 105, y);

    ctx.textAlign = 'right';
    if (shown) {
      ctx.fillStyle = '#7DD3FC';
      ctx.fillText(r.amt, w - 205, y);
      ctx.fillStyle = '#FDE68A';
      ctx.fillText(r.amt, w - 44, y);
    }
  });

  // Running total bar
  const tot = totals[Math.min(4, Math.max(0, stage))];
  ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
  ctx.fillRect(28, 326, w - 56, 46);
  ctx.font = '800 22px Montserrat, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6EE7B7';
  ctx.fillText(
    isEn ? 'TRIAL BALANCE CHECK  ✓  EQUILIBRIUM' : 'VERIFICA QUADRATURA  ✓  EQUILIBRIO PERFETTO',
    44,
    350
  );
  ctx.textAlign = 'right';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(`€ ${tot.toLocaleString('it-IT')}`, w - 205, 350);
  ctx.fillStyle = '#FBBF24';
  ctx.fillText(`€ ${tot.toLocaleString('it-IT')}`, w - 44, 350);
}

function drawBilancioCardCanvas(canvas, type, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';
  const isCE = type === 'ce';

  makeBoardBase(
    ctx,
    w,
    h,
    isCE ? '#10B981' : '#38BDF8',
    isCE ? 'rgba(16, 185, 129, 0.28)' : 'rgba(56, 189, 248, 0.28)',
    isCE
      ? (isEn ? 'INCOME STATEMENT (CONTO ECONOMICO)' : 'CONTO ECONOMICO')
      : (isEn ? 'BALANCE SHEET (STATO PATRIMONIALE)' : 'STATO PATRIMONIALE'),
    isCE
      ? (isEn ? 'Revenues − Costs = Operating Profit' : 'Ricavi − Costi = Risultato Economico d\'Esercizio')
      : (isEn ? 'Assets = Liabilities + Equity + Profit' : 'Attivo (Impieghi) = Passivo + Patrimonio Netto (Fonti)')
  );

  // Split columns
  const topY = 152;
  const botY = 472;
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(38, topY);
  ctx.lineTo(w - 38, topY);
  ctx.moveTo(w / 2, topY);
  ctx.lineTo(w / 2, botY);
  ctx.stroke();

  if (isCE) {
    ctx.textAlign = 'center';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText(isEn ? 'COSTS (DARE)' : 'COSTI (DARE)', w * 0.26, 192);
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(isEn ? 'REVENUES (AVERE)' : 'RICAVI (AVERE)', w * 0.74, 192);

    ctx.font = '600 25px Inter, sans-serif';
    ctx.fillStyle = '#F1F5F9';
    ctx.fillText(isEn ? 'Coffee Purchases' : 'Merci c/acquisti', w * 0.26, 265);
    ctx.fillStyle = '#FB7185';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText('€ 2.000', w * 0.26, 308);

    ctx.font = '600 25px Inter, sans-serif';
    ctx.fillStyle = '#F1F5F9';
    ctx.fillText(isEn ? 'Sales Revenue' : 'Merci c/vendite', w * 0.74, 265);
    ctx.fillStyle = '#34D399';
    ctx.font = '800 32px Montserrat, sans-serif';
    ctx.fillText('€ 3.500', w * 0.74, 308);

    // Profit box on left to balance
    ctx.beginPath();
    ctx.roundRect(54, 366, w / 2 - 82, 86, 16);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'NET PROFIT' : 'UTILE D\'ESERCIZIO', w * 0.26, 396);
    ctx.font = '800 30px Montserrat, sans-serif';
    ctx.fillText('+ € 1.500', w * 0.26, 432);

    // Totals banner
    ctx.beginPath();
    ctx.roundRect(42, 504, w - 84, 72, 18);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.26)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, sans-serif';
    ctx.fillText(
      isEn ? 'NET PROFIT:  € 3.500 − € 2.000 = + € 1.500' : 'UTILE NETTO:  € 3.500 − € 2.000 = + € 1.500',
      w / 2,
      542
    );
  } else {
    ctx.textAlign = 'center';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(isEn ? 'ASSETS (ATTIVO)' : 'ATTIVO', w * 0.26, 192);
    ctx.fillStyle = '#F59E0B';
    ctx.fillText(isEn ? 'EQUITY & LIAB.' : 'PASSIVO & P.N.', w * 0.74, 192);

    ctx.font = '600 25px Inter, sans-serif';
    ctx.fillStyle = '#F1F5F9';
    ctx.fillText(isEn ? 'Bank Cash' : 'Banca c/c', w * 0.26, 265);
    ctx.fillStyle = '#7DD3FC';
    ctx.font = '800 34px Montserrat, sans-serif';
    ctx.fillText('€ 11.500', w * 0.26, 310);

    ctx.font = '600 24px Inter, sans-serif';
    ctx.fillStyle = '#F1F5F9';
    ctx.fillText(isEn ? 'Share Capital' : 'Capitale Sociale', w * 0.74, 248);
    ctx.fillStyle = '#DDD6FE';
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText('€ 10.000', w * 0.74, 286);

    ctx.font = '600 24px Inter, sans-serif';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(isEn ? '+ Net Profit' : '+ Utile d\'esercizio', w * 0.74, 344);
    ctx.font = '800 28px Montserrat, sans-serif';
    ctx.fillText('€ 1.500', w * 0.74, 382);

    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(isEn ? 'Payables: € 0 (paid)' : 'Debiti v/fornitori: € 0', w * 0.74, 434);

    // Totals banner
    ctx.beginPath();
    ctx.roundRect(42, 504, w - 84, 72, 18);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, sans-serif';
    ctx.fillText(
      isEn ? 'PERFECT MATCH:  € 11.500  =  € 11.500  ✓' : 'PAREGGIO PERFETTO:  € 11.500  =  € 11.500  ✓',
      w / 2,
      542
    );
  }
}

function drawEquilibriumBanner(canvas, stage, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';
  const totals = [0, 10000, 12000, 15500, 17500];
  const tot = totals[Math.min(4, Math.max(0, stage))];

  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.roundRect(14, 14, w - 28, h - 28, 30);
  ctx.fillStyle = 'rgba(9, 14, 26, 0.90)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 34px Montserrat, sans-serif';
  if (stage === 0) {
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(isEn ? 'Σ DARE  =  Σ AVERE  •  100% BALANCED' : 'Σ DARE  =  Σ AVERE  •  EQUILIBRIO', w / 2, h / 2 + 1);
  } else {
    const val = `€ ${tot.toLocaleString('it-IT')}`;
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(`DARE ${val}`, w * 0.25, h / 2 + 1);
    ctx.fillStyle = '#10B981';
    ctx.fillText('=', w * 0.5, h / 2 + 1);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText(`AVERE ${val}`, w * 0.75, h / 2 + 1);
  }
}

function paintDynamicSpriteLabel(canvas, text, borderColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Auto-fit font size so long bilingual labels never overflow their pill frame
  let fontSize = 34;
  ctx.font = `800 ${fontSize}px Montserrat, Inter, sans-serif`;
  while (ctx.measureText(text).width > w - 110 && fontSize > 20) {
    fontSize -= 2;
    ctx.font = `800 ${fontSize}px Montserrat, Inter, sans-serif`;
  }
  const tw = ctx.measureText(text).width;
  const bw = Math.min(w - 28, tw + 74);
  const bh = 74;
  const bx = (w - bw) / 2;
  const by = (h - bh) / 2;

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 24);
  ctx.fillStyle = 'rgba(10, 14, 24, 0.92)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 1);
}

function makeDynamicSpriteLabel(THREE, textIt, textEn, borderColor = '#38BDF8', scaleX = 6.2) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 128;
  paintDynamicSpriteLabel(canvas, textIt, borderColor);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false, opacity: 0 });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scaleX, scaleX * (128 / 960), 1);
  return { sprite, canvas, texture, material, textIt, textEn, borderColor };
}

// ---------------------------------------------------------------------------
// Account definitions for NovaCaffè S.r.l. (100% textbook Italian accounting)
// ---------------------------------------------------------------------------
const ACCOUNTS = [
  {
    id: 'banca',
    titleIt: 'BANCA C/C',
    titleEn: 'BANK ACCOUNT',
    natureIt: 'Conto Finanziario (Originario)',
    natureEn: 'Financial Account (Asset)',
    accent: '#10B981',
    headerBg: 'rgba(16, 185, 129, 0.28)',
    pos: [-7.0, 5.7, 2.6],
    rotY: 0.24,
    entries: [
      { step: 1, side: 'D', amount: 10000, tag: 'VF+ (+Denaro)', tagEn: 'VF+ (+Cash)', tagColor: '#6EE7B7' },
      { step: 3, side: 'D', amount: 3500, tag: 'VF+ (+Incasso)', tagEn: 'VF+ (+Sales Cash)', tagColor: '#6EE7B7' },
      { step: 4, side: 'A', amount: 2000, tag: 'VF− (−Denaro)', tagEn: 'VF− (−Cash)', tagColor: '#FDA4AF' },
    ],
  },
  {
    id: 'capitale',
    titleIt: 'CAPITALE SOCIALE',
    titleEn: 'SHARE CAPITAL',
    natureIt: 'Conto Economico di Capitale',
    natureEn: 'Economic Equity Account',
    accent: '#A855F7',
    headerBg: 'rgba(168, 85, 247, 0.28)',
    pos: [-7.2, 2.55, 3.8],
    rotY: 0.28,
    entries: [{ step: 1, side: 'A', amount: 10000, tag: 'VE+ (+Capitale)', tagEn: 'VE+ (+Equity)', tagColor: '#DDD6FE' }],
  },
  {
    id: 'acquisti',
    titleIt: 'MERCI C/ACQUISTI',
    titleEn: 'COFFEE PURCHASES',
    natureIt: 'Conto Economico di Costo',
    natureEn: 'Economic Cost Account',
    accent: '#F43F5E',
    headerBg: 'rgba(244, 63, 94, 0.28)',
    pos: [7.0, 5.7, 2.6],
    rotY: -0.24,
    entries: [{ step: 2, side: 'D', amount: 2000, tag: 'VE− (+Costo)', tagEn: 'VE− (+Cost)', tagColor: '#FDA4AF' }],
  },
  {
    id: 'debiti',
    titleIt: 'DEBITI V/FORNITORI',
    titleEn: 'ACCOUNTS PAYABLE',
    natureIt: 'Conto Finanziario (Originario)',
    natureEn: 'Financial Liability Account',
    accent: '#06B6D4',
    headerBg: 'rgba(6, 182, 212, 0.26)',
    pos: [7.2, 2.55, 3.8],
    rotY: -0.28,
    entries: [
      { step: 2, side: 'A', amount: 2000, tag: 'VF− (+Debito)', tagEn: 'VF− (+Payable)', tagColor: '#FDA4AF' },
      { step: 4, side: 'D', amount: 2000, tag: 'VF+ (−Debito)', tagEn: 'VF+ (−Payable)', tagColor: '#6EE7B7' },
    ],
  },
  {
    id: 'vendite',
    titleIt: 'MERCI C/VENDITE',
    titleEn: 'SALES REVENUE',
    natureIt: 'Conto Economico di Ricavo',
    natureEn: 'Economic Revenue Account',
    accent: '#F59E0B',
    headerBg: 'rgba(245, 158, 11, 0.28)',
    pos: [10.6, 4.15, 5.4],
    rotY: -0.4,
    entries: [{ step: 3, side: 'A', amount: 3500, tag: 'VE+ (+Ricavo)', tagEn: 'VE+ (+Revenue)', tagColor: '#FDE68A' }],
  },
];

// ---------------------------------------------------------------------------
// Lesson factory (LESSON_SPEC.md contract)
// ---------------------------------------------------------------------------
export function createLesson({ THREE, scene, renderer }) {
  const root = new THREE.Group();
  const disposables = [];
  const tGeo = (g) => { disposables.push(g); return g; };
  const tMat = (m) => { disposables.push(m); return m; };
  const tTex = (tx) => { disposables.push(tx); return tx; };
  const maxAniso = renderer?.capabilities?.getMaxAnisotropy ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;

  // Dynamic colors
  let bgBase = null;
  let bgWarm = null;
  let bgEmerald = null;
  let tmpColor = null;

  // Scene lighting
  let hemiLight = null;
  let keyLight = null;
  let dareSpot = null;
  let avereSpot = null;
  let fulcrumLight = null;

  // Background ambient elements
  let haloRings = [];
  let goldDust = null;
  let goldDustBase = [];

  // Hero Balance Scale
  let scaleGroup = null;
  let beamPivot = null;
  let leftPanPivot = null;
  let rightPanPivot = null;
  let fulcrumJewel = null;
  let eqRing = null;
  let dareCoinStack = [];
  let avereCoinStack = [];
  let eqBanner = null;
  let eqBannerCanvas = null;
  let eqBannerTex = null;

  // Ch 1: Renaissance Book
  let bookGroup = null;

  // Ch 2: Giant Hero T-Account
  let heroTGroup = null;
  let heroTCanvas = null;
  let heroTTex = null;
  let heroTMat = null;
  let mythSprite = null;

  // Ch 3: Dual Worlds
  let dualWorldsGroup = null;
  let finBoard = null;
  let ecoBoard = null;
  let finCanvas = null;
  let ecoCanvas = null;
  let finTex = null;
  let ecoTex = null;
  let finIcon = null;
  let ecoIcon = null;
  let mirrorPlane = null;

  // Ch 4 & 5: NovaCaffè Diorama + 5 Live Mastrini + Libro Giornale + Value Flow Packets
  let cafeGroup = null;
  let cafeSacks = [];
  let cafeSteam = [];
  let cafeVaultDial = null;
  let cafeBarista = null;
  let cafeCustomer = null;

  let mastriniGroup = null;
  let mastriniCards = [];

  let journalGroup = null;
  let journalCanvas = null;
  let journalTex = null;
  let journalMat = null;

  let flowPackets = [];

  // Ch 6: Bilancio d'Esercizio Crystal Towers
  let bilancioGroup = null;
  let ceCanvas = null;
  let spCanvas = null;
  let ceTex = null;
  let spTex = null;
  let ceMat = null;
  let spMat = null;
  let ceBarCosti = null;
  let ceBarRicavi = null;
  let ceBarUtile = null;
  let spColAttivo = null;
  let spColCap = null;
  let spColUtile = null;
  let spLaserBeam = null;

  // Contextual sprites
  let labels = {};

  // Dirty-tracking for canvas redraws (100% deterministic for scrubbing!)
  let lastLang = '';
  let lastStage = -1;
  let lastActivePair = '';

  function createStylizedPerson(tunicColor, apronColor, scale = 1) {
    const g = new THREE.Group();
    g.scale.setScalar(scale);

    const tunicMat = tMat(new THREE.MeshStandardMaterial({ color: tunicColor, roughness: 0.65 }));
    const apronMat = tMat(new THREE.MeshStandardMaterial({ color: apronColor, roughness: 0.72 }));
    const skinMat = tMat(new THREE.MeshStandardMaterial({ color: 0xe6b58f, roughness: 0.62 }));
    const hairMat = tMat(new THREE.MeshStandardMaterial({ color: 0x261a14, roughness: 0.85 }));

    const torso = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.22, 0.25, 0.64, 14)), tunicMat);
    torso.position.y = 0.88;
    const apron = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.36, 0.56, 0.14)), apronMat);
    apron.position.set(0, 0.74, 0.16);
    const legs = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.2, 0.22, 0.56, 12)), tMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })));
    legs.position.y = 0.28;

    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.19, 16, 16)), skinMat);
    head.position.y = 1.38;
    const hair = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.2, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.58)), hairMat);
    hair.position.set(0, 1.44, -0.02);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.26, 1.12, 0);
    const armMesh = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.06, 0.052, 0.44, 10)), tunicMat);
    armMesh.position.y = -0.2;
    rightArm.add(armMesh);

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.26, 1.12, 0);
    const lArmMesh = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.06, 0.052, 0.44, 10)), tunicMat);
    lArmMesh.position.y = -0.2;
    leftArm.add(lArmMesh);

    g.add(torso, apron, legs, head, hair, rightArm, leftArm);
    return { group: g, rightArm, leftArm };
  }

  function buildBalanceScale() {
    scaleGroup = new THREE.Group();
    scaleGroup.position.set(0, 0, -2.6);

    const goldMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0xf5b741,
        metalness: 0.86,
        roughness: 0.24,
      })
    );
    const bronzeMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x3a2d24,
        metalness: 0.62,
        roughness: 0.36,
      })
    );
    const cyanRimMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.72,
        metalness: 0.4,
        roughness: 0.28,
      })
    );
    const amberRimMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.72,
        metalness: 0.4,
        roughness: 0.28,
      })
    );

    // Ornate tiered pedestal base
    const base1 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(2.6, 3.0, 0.45, 36)), bronzeMat);
    base1.position.y = 0.22;
    base1.receiveShadow = true;
    base1.castShadow = true;

    const base2 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.75, 2.2, 0.55, 36)), goldMat);
    base2.position.y = 0.72;
    base2.castShadow = true;

    // Fluted central column
    const column = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.32, 0.54, 7.6, 24)), bronzeMat);
    column.position.y = 4.7;
    column.castShadow = true;

    const collar = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.46, 0.1, 14, 28)), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 6.2;

    const finial = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.48, 24, 24)), goldMat);
    finial.position.y = 9.25;

    // Glowing equilibrium core jewel right at fulcrum
    const jewelMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 1.1,
        metalness: 0.2,
        roughness: 0.15,
      })
    );
    fulcrumJewel = new THREE.Mesh(tGeo(new THREE.OctahedronGeometry(0.44, 0)), jewelMat);
    fulcrumJewel.position.set(0, 8.3, 0.34);

    // Expanding emerald equilibrium pulse ring
    eqRing = new THREE.Mesh(
      tGeo(new THREE.RingGeometry(0.55, 0.76, 48)),
      tMat(
        new THREE.MeshBasicMaterial({
          color: 0x34d399,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0,
        })
      )
    );
    eqRing.position.set(0, 8.3, 0.38);

    scaleGroup.add(base1, base2, column, collar, finial, fulcrumJewel, eqRing);

    // Balance Beam Pivot
    beamPivot = new THREE.Group();
    beamPivot.position.set(0, 8.3, 0);

    const beamBar = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.8, 0.24, 0.34)), goldMat);
    beamBar.castShadow = true;
    const beamCapL = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.24, 16, 16)), cyanRimMat);
    beamCapL.position.x = -5.4;
    const beamCapR = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.24, 16, 16)), amberRimMat);
    beamCapR.position.x = 5.4;
    beamPivot.add(beamBar, beamCapL, beamCapR);

    // Helper to build a suspended pan + 3 vector-aligned brass chains + coin stack
    function buildPan(xPos, rimMat, coinColorHex, stackArr) {
      const pivot = new THREE.Group();
      pivot.position.set(xPos, 0, 0);

      const upVec = new THREE.Vector3(0, 1, 0);
      const startPt = new THREE.Vector3(0, 0, 0);
      const chainLen = Math.hypot(1.74, 3.72);
      const chainGeo = tGeo(new THREE.CylinderGeometry(0.032, 0.032, chainLen, 8));
      for (let i = 0; i < 3; i += 1) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const endPt = new THREE.Vector3(Math.cos(ang) * 1.74, -3.72, Math.sin(ang) * 1.74);
        const dir = endPt.clone().sub(startPt).normalize();
        const rod = new THREE.Mesh(chainGeo, goldMat);
        rod.position.copy(startPt).lerp(endPt, 0.5);
        rod.quaternion.setFromUnitVectors(upVec, dir);
        pivot.add(rod);
      }

      const dish = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.85, 1.48, 0.22, 36)), bronzeMat);
      dish.position.y = -3.82;
      dish.receiveShadow = true;
      dish.castShadow = true;

      const rim = new THREE.Mesh(tGeo(new THREE.TorusGeometry(1.86, 0.09, 14, 42)), rimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -3.72;

      pivot.add(dish, rim);

      // Stackable golden coins inside pan
      const coinGeo = tGeo(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 24));
      const coinMat = tMat(
        new THREE.MeshStandardMaterial({
          color: coinColorHex,
          emissive: coinColorHex,
          emissiveIntensity: 0.25,
          metalness: 0.78,
          roughness: 0.22,
        })
      );
      const positions = [
        [0, 0], [-0.62, 0.44], [0.64, 0.4], [-0.52, -0.58], [0.56, -0.54],
        [0, 0.14], [-0.62, 0.44], [0.64, 0.4], [-0.52, -0.58], [0.56, -0.54],
        [0, 0], [-0.62, 0.44], [0.64, 0.4], [0, 0], [0, 0],
      ];
      for (let c = 0; c < 15; c += 1) {
        const layer = Math.floor(c / 5);
        const [cx, cz] = positions[c];
        const coin = new THREE.Mesh(coinGeo, coinMat);
        coin.position.set(cx, -3.62 + layer * 0.16, cz);
        coin.visible = false;
        pivot.add(coin);
        stackArr.push(coin);
      }
      return pivot;
    }

    leftPanPivot = buildPan(-5.2, cyanRimMat, 0x38bdf8, dareCoinStack);
    rightPanPivot = buildPan(5.2, amberRimMat, 0xfbbf24, avereCoinStack);
    beamPivot.add(leftPanPivot, rightPanPivot);
    scaleGroup.add(beamPivot);

    // Floating live Equilibrium Banner above scale
    eqBannerCanvas = document.createElement('canvas');
    eqBannerCanvas.width = 768;
    eqBannerCanvas.height = 128;
    eqBannerTex = tTex(new THREE.CanvasTexture(eqBannerCanvas));
    eqBannerTex.colorSpace = THREE.SRGBColorSpace;
    const eqMat = tMat(new THREE.SpriteMaterial({ map: eqBannerTex, transparent: true, depthTest: false, opacity: 0 }));
    eqBanner = new THREE.Sprite(eqMat);
    eqBanner.scale.set(7.2, 1.2, 1);
    eqBanner.position.set(0, 10.3, 0);
    scaleGroup.add(eqBanner);

    root.add(scaleGroup);
  }

  function buildPacioliBook() {
    bookGroup = new THREE.Group();
    bookGroup.position.set(0, 3.85, 5.2);

    // Tall ornate brass & mahogany lectern pedestal
    const standMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2c1b12, roughness: 0.55, metalness: 0.25 }));
    const brassMat = tMat(new THREE.MeshStandardMaterial({ color: 0xd99b26, metalness: 0.82, roughness: 0.28 }));
    const standBase = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.15, 1.5, 0.34, 28)), brassMat);
    standBase.position.y = -3.72;
    const standCol = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.2, 0.3, 3.55, 18)), standMat);
    standCol.position.y = -1.85;
    bookGroup.add(standBase, standCol);

    // Tilted open leather book facing the viewer
    const bookTilt = new THREE.Group();
    bookTilt.rotation.x = 0.56;

    const coverMat = tMat(new THREE.MeshStandardMaterial({ color: 0x6b1c1c, roughness: 0.68, metalness: 0.15 }));
    const leftCover = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.8, 0.14, 3.6)), coverMat);
    leftCover.position.set(-1.38, -0.06, 0);
    leftCover.rotation.z = 0.12;
    const rightCover = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.8, 0.14, 3.6)), coverMat);
    rightCover.position.set(1.38, -0.06, 0);
    rightCover.rotation.z = -0.12;
    const spine = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.22, 0.22, 3.65, 16)), brassMat);
    spine.rotation.x = Math.PI / 2;
    spine.position.set(0, -0.22, 0);

    const leftPageTex = tTex(makeParchmentPageTexture(THREE, 'left', maxAniso));
    const rightPageTex = tTex(makeParchmentPageTexture(THREE, 'right', maxAniso));
    const leftPageMat = tMat(new THREE.MeshStandardMaterial({ map: leftPageTex, roughness: 0.72, emissive: 0x3b2a14, emissiveIntensity: 0.22 }));
    const rightPageMat = tMat(new THREE.MeshStandardMaterial({ map: rightPageTex, roughness: 0.72, emissive: 0x3b2a14, emissiveIntensity: 0.22 }));

    const leftPage = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.6, 0.16, 3.38)), leftPageMat);
    leftPage.position.set(-1.32, 0.08, 0);
    leftPage.rotation.z = 0.12;

    const rightPage = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.6, 0.16, 3.38)), rightPageMat);
    rightPage.position.set(1.32, 0.08, 0);
    rightPage.rotation.z = -0.12;

    bookTilt.add(leftCover, rightCover, spine, leftPage, rightPage);
    bookGroup.add(bookTilt);
    root.add(bookGroup);
  }

  function buildHeroTAccount() {
    heroTGroup = new THREE.Group();
    heroTGroup.position.set(0, 5.2, 4.6);

    heroTCanvas = document.createElement('canvas');
    heroTCanvas.width = 1024;
    heroTCanvas.height = 640;
    heroTTex = tTex(new THREE.CanvasTexture(heroTCanvas));
    heroTTex.colorSpace = THREE.SRGBColorSpace;
    heroTTex.anisotropy = maxAniso;

    heroTMat = tMat(
      new THREE.MeshBasicMaterial({
        map: heroTTex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      })
    );
    const panel = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(7.8, 4.88)), heroTMat);
    heroTGroup.add(panel);

    mythSprite = makeDynamicSpriteLabel(
      THREE,
      '✗  "Dare = pagare?"  NO!  Solo Sinistra / Destra',
      '✗  "Dare = to pay?"  NO!  Just Left / Right',
      '#EF4444',
      8.0
    );
    mythSprite.sprite.position.set(0, 3.02, 0.25);
    heroTGroup.add(mythSprite.sprite);

    root.add(heroTGroup);
  }

  function buildDualWorlds() {
    dualWorldsGroup = new THREE.Group();

    finCanvas = document.createElement('canvas');
    finCanvas.width = 960;
    finCanvas.height = 620;
    finTex = tTex(new THREE.CanvasTexture(finCanvas));
    finTex.colorSpace = THREE.SRGBColorSpace;
    finTex.anisotropy = maxAniso;
    const finMat = tMat(new THREE.MeshBasicMaterial({ map: finTex, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    finBoard = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(6.1, 3.94)), finMat);
    finBoard.position.set(-4.75, 5.3, 4.0);
    finBoard.rotation.y = 0.18;

    ecoCanvas = document.createElement('canvas');
    ecoCanvas.width = 960;
    ecoCanvas.height = 620;
    ecoTex = tTex(new THREE.CanvasTexture(ecoCanvas));
    ecoTex.colorSpace = THREE.SRGBColorSpace;
    ecoTex.anisotropy = maxAniso;
    const ecoMat = tMat(new THREE.MeshBasicMaterial({ map: ecoTex, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    ecoBoard = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(6.1, 3.94)), ecoMat);
    ecoBoard.position.set(4.75, 5.3, 4.0);
    ecoBoard.rotation.y = -0.18;

    // Floating 3D Financial Coin Emblem above left monolith
    finIcon = new THREE.Group();
    finIcon.position.set(-4.75, 8.05, 4.0);
    const coinDisk = new THREE.Mesh(
      tGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.16, 32)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45, metalness: 0.72, roughness: 0.24 }))
    );
    coinDisk.rotation.x = Math.PI / 2;
    const coinRing = new THREE.Mesh(
      tGeo(new THREE.TorusGeometry(0.84, 0.055, 12, 32)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x6ee7b7, emissive: 0x10b981, emissiveIntensity: 0.6 }))
    );
    finIcon.add(coinDisk, coinRing);

    // Floating 3D Economic Chart / Crate Emblem above right monolith
    ecoIcon = new THREE.Group();
    ecoIcon.position.set(4.75, 8.05, 4.0);
    const barMats = [
      tMat(new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.45 })),
      tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.45 })),
      tMat(new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.5 })),
    ];
    [0.5, 0.84, 1.22].forEach((bh, idx) => {
      const b = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.3, bh, 0.3)), barMats[idx]);
      b.position.set((idx - 1) * 0.44, bh * 0.5 - 0.48, 0);
      ecoIcon.add(b);
    });

    // Translucent mirror divider plane between Financial and Economic worlds
    mirrorPlane = new THREE.Mesh(
      tGeo(new THREE.PlaneGeometry(0.1, 4.4)),
      tMat(
        new THREE.MeshBasicMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        })
      )
    );
    mirrorPlane.position.set(0, 5.3, 4.4);

    dualWorldsGroup.add(finBoard, ecoBoard, finIcon, ecoIcon, mirrorPlane);
    root.add(dualWorldsGroup);
  }

  function buildNovaCaffe() {
    cafeGroup = new THREE.Group();
    cafeGroup.position.set(0, 2.15, 5.4);

    // Sleek brass display pedestal supporting NovaCaffè above the foreground journal
    const platMat = tMat(new THREE.MeshStandardMaterial({ color: 0x1e2433, roughness: 0.5, metalness: 0.35 }));
    const rimMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 }));
    const supportPillar = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(1.2, 1.65, 2.1, 28)), platMat);
    supportPillar.position.y = -1.05;
    const plat = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(3.25, 3.55, 0.3, 40)), platMat);
    plat.position.y = 0.15;
    plat.receiveShadow = true;
    const platRim = new THREE.Mesh(tGeo(new THREE.TorusGeometry(3.38, 0.06, 12, 48)), rimMat);
    platRim.rotation.x = Math.PI / 2;
    platRim.position.y = 0.29;
    cafeGroup.add(supportPillar, plat, platRim);

    // Warm oak specialty coffee bar counter
    const oakMat = tMat(new THREE.MeshStandardMaterial({ color: 0x8c5630, roughness: 0.72 }));
    const marbleTopMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf1ece3, roughness: 0.35 }));
    const counter = new THREE.Mesh(tGeo(new THREE.BoxGeometry(3.2, 1.02, 1.05)), oakMat);
    counter.position.set(0, 0.81, -0.35);
    counter.castShadow = true;
    const counterTop = new THREE.Mesh(tGeo(new THREE.BoxGeometry(3.38, 0.12, 1.2)), marbleTopMat);
    counterTop.position.set(0, 1.36, -0.35);
    cafeGroup.add(counter, counterTop);

    // Gleaming Crimson & Chrome Espresso Machine
    const redMetal = tMat(new THREE.MeshStandardMaterial({ color: 0xe50914, metalness: 0.55, roughness: 0.25 }));
    const chromeMat = tMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.18 }));
    const machineBody = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.05, 0.68, 0.62)), redMetal);
    machineBody.position.set(0.15, 1.76, -0.45);
    const machineChrome = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.94, 0.16, 0.22)), chromeMat);
    machineChrome.position.set(0.15, 1.74, -0.1);
    const cupMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.3 }));
    const cup1 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 14)), cupMat);
    cup1.position.set(-0.08, 1.49, -0.06);
    const cup2 = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 14)), cupMat);
    cup2.position.set(0.36, 1.49, -0.06);
    cafeGroup.add(machineBody, machineChrome, cup1, cup2);

    // Animated coffee steam puffs
    const steamGeo = tGeo(new THREE.SphereGeometry(0.11, 10, 10));
    for (let i = 0; i < 6; i += 1) {
      const sMat = tMat(new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.45 }));
      const s = new THREE.Mesh(steamGeo, sMat);
      cafeGroup.add(s);
      cafeSteam.push({ mesh: s, mat: sMat, idx: i });
    }

    // Back Signpost: NOVACAFFÈ S.r.l.
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 140;
    const sctx = signCanvas.getContext('2d');
    sctx.fillStyle = '#18110e';
    sctx.beginPath();
    sctx.roundRect(6, 6, 500, 128, 22);
    sctx.fill();
    sctx.lineWidth = 6;
    sctx.strokeStyle = '#F59E0B';
    sctx.stroke();
    sctx.fillStyle = '#FEF3C7';
    sctx.textAlign = 'center';
    sctx.textBaseline = 'middle';
    sctx.font = '800 44px Montserrat, sans-serif';
    sctx.fillText('NOVACAFFÈ', 256, 56);
    sctx.fillStyle = '#34D399';
    sctx.font = '700 22px Inter, sans-serif';
    sctx.fillText('S.r.l.  •  SPECIALTY COFFEE', 256, 102);
    const signTex = tTex(new THREE.CanvasTexture(signCanvas));
    signTex.colorSpace = THREE.SRGBColorSpace;

    const signBoard = new THREE.Mesh(
      tGeo(new THREE.BoxGeometry(2.6, 0.72, 0.12)),
      tMat(new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 }))
    );
    signBoard.position.set(0, 2.75, -1.65);
    const poleL = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.05, 0.05, 2.45, 10)), chromeMat);
    poleL.position.set(-1.05, 1.5, -1.65);
    const poleR = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.05, 0.05, 2.45, 10)), chromeMat);
    poleR.position.set(1.05, 1.5, -1.65);
    cafeGroup.add(signBoard, poleL, poleR);

    // Emerald Bank Vault Cube on left of platform
    const vaultMat = tMat(new THREE.MeshStandardMaterial({ color: 0x065f46, metalness: 0.65, roughness: 0.25 }));
    const vault = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.1, 1.1, 1.1)), vaultMat);
    vault.position.set(-2.25, 0.85, 0.35);
    vault.rotation.y = 0.32;
    const vaultDoor = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24)), rimMat);
    vaultDoor.rotation.x = Math.PI / 2;
    vaultDoor.position.set(0, 0, 0.56);
    cafeVaultDial = new THREE.Group();
    cafeVaultDial.position.set(0, 0, 0.61);
    const spoke1 = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.46, 0.06, 0.05)), chromeMat);
    const spoke2 = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.06, 0.46, 0.05)), chromeMat);
    cafeVaultDial.add(spoke1, spoke2);
    vault.add(vaultDoor, cafeVaultDial);
    cafeGroup.add(vault);

    // Coffee Bean Sacks on right (appear with bounce on Op 2!)
    const sackMat = tMat(new THREE.MeshStandardMaterial({ color: 0xc2935b, roughness: 0.9 }));
    const sackSpecs = [
      [2.1, 0.66, 0.15, 0.12],
      [2.58, 0.64, 0.55, -0.18],
      [2.32, 1.18, 0.35, 0.08],
    ];
    sackSpecs.forEach(([sx, sy, sz, rot]) => {
      const sack = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.36, 14, 12)), sackMat);
      sack.scale.set(0.95, 1.18, 0.88);
      sack.position.set(sx, sy, sz);
      sack.rotation.z = rot;
      sack.visible = false;
      cafeGroup.add(sack);
      cafeSacks.push(sack);
    });

    // Stylized Founder Barista & Customer
    cafeBarista = createStylizedPerson(0x0f172a, 0x10b981, 0.86);
    cafeBarista.group.position.set(-0.65, 0.3, -1.05);
    cafeGroup.add(cafeBarista.group);

    cafeCustomer = createStylizedPerson(0x2563eb, 0xf59e0b, 0.86);
    cafeCustomer.group.position.set(0.6, 0.3, 1.15);
    cafeCustomer.group.rotation.y = Math.PI;
    cafeGroup.add(cafeCustomer.group);

    root.add(cafeGroup);
  }

  function buildLiveMastriniAndJournal() {
    mastriniGroup = new THREE.Group();

    ACCOUNTS.forEach((acc) => {
      const canvas = document.createElement('canvas');
      canvas.width = 768;
      canvas.height = 500;
      const tex = tTex(new THREE.CanvasTexture(canvas));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;

      const mat = tMat(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        })
      );
      const mesh = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(4.2, 2.74)), mat);
      mesh.position.set(acc.pos[0], acc.pos[1], acc.pos[2]);
      mesh.rotation.y = acc.rotY;
      mastriniGroup.add(mesh);

      mastriniCards.push({
        def: acc,
        canvas,
        tex,
        mat,
        mesh,
        basePos: [...acc.pos],
      });
    });
    root.add(mastriniGroup);

    // Live Libro Giornale Console (clearly visible above subtitles!)
    journalGroup = new THREE.Group();
    journalGroup.position.set(0, 0.9, 8.9);
    journalGroup.rotation.x = -0.2;

    journalCanvas = document.createElement('canvas');
    journalCanvas.width = 1024;
    journalCanvas.height = 390;
    journalTex = tTex(new THREE.CanvasTexture(journalCanvas));
    journalTex.colorSpace = THREE.SRGBColorSpace;
    journalTex.anisotropy = maxAniso;
    journalMat = tMat(
      new THREE.MeshBasicMaterial({
        map: journalTex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      })
    );
    const jPlane = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(6.0, 2.28)), journalMat);
    journalGroup.add(jPlane);
    root.add(journalGroup);

    // Glowing flying energy packets (for parabolic DARE / AVERE streams!)
    const pktGeo = tGeo(new THREE.SphereGeometry(0.28, 16, 16));
    for (let i = 0; i < 4; i += 1) {
      const isLeft = i % 2 === 0;
      const pMat = tMat(
        new THREE.MeshBasicMaterial({
          color: isLeft ? 0x38bdf8 : 0xfbbf24,
          transparent: true,
          opacity: 0,
        })
      );
      const mesh = new THREE.Mesh(pktGeo, pMat);
      root.add(mesh);
      flowPackets.push({ mesh, mat: pMat });
    }
  }

  function buildBilancioTowers() {
    bilancioGroup = new THREE.Group();

    // Left Crystal Tower: CONTO ECONOMICO
    ceCanvas = document.createElement('canvas');
    ceCanvas.width = 960;
    ceCanvas.height = 610;
    ceTex = tTex(new THREE.CanvasTexture(ceCanvas));
    ceTex.colorSpace = THREE.SRGBColorSpace;
    ceTex.anisotropy = maxAniso;
    ceMat = tMat(new THREE.MeshBasicMaterial({ map: ceTex, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    const ceCard = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(6.0, 3.8)), ceMat);
    ceCard.position.set(-5.4, 6.85, 3.0);
    ceCard.rotation.y = 0.2;
    bilancioGroup.add(ceCard);

    // 3D Bars for Conto Economico (Costi €2.000, Ricavi €3.500, Utile +€1.500)
    const ceBase = new THREE.Group();
    ceBase.position.set(-5.4, 0.85, 4.6);
    ceBase.rotation.y = 0.2;

    const unitBarGeo = tGeo(new THREE.BoxGeometry(0.92, 1, 0.92));
    ceBarCosti = new THREE.Mesh(
      unitBarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.2, transparent: true, opacity: 0.92 }))
    );
    ceBarCosti.position.set(-1.38, 0.5, 0);

    ceBarRicavi = new THREE.Mesh(
      unitBarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.42, roughness: 0.25, metalness: 0.25, transparent: true, opacity: 0.92 }))
    );
    ceBarRicavi.position.set(0, 0.5, 0);

    ceBarUtile = new THREE.Mesh(
      unitBarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.72, roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.95 }))
    );
    ceBarUtile.position.set(1.38, 0.5, 0);

    ceBase.add(ceBarCosti, ceBarRicavi, ceBarUtile);
    bilancioGroup.add(ceBase);

    // Right Crystal Tower: STATO PATRIMONIALE
    spCanvas = document.createElement('canvas');
    spCanvas.width = 960;
    spCanvas.height = 610;
    spTex = tTex(new THREE.CanvasTexture(spCanvas));
    spTex.colorSpace = THREE.SRGBColorSpace;
    spTex.anisotropy = maxAniso;
    spMat = tMat(new THREE.MeshBasicMaterial({ map: spTex, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    const spCard = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(6.0, 3.8)), spMat);
    spCard.position.set(5.4, 6.85, 3.0);
    spCard.rotation.y = -0.2;
    bilancioGroup.add(spCard);

    // 3D Equal-Height Crystal Pillars for Stato Patrimoniale (Attivo €11.500 === Cap €10.000 + Utile €1.500!)
    const spBase = new THREE.Group();
    spBase.position.set(5.4, 0.85, 4.6);
    spBase.rotation.y = -0.2;

    const pillarGeo = tGeo(new THREE.BoxGeometry(1.18, 1, 1.18));
    spColAttivo = new THREE.Mesh(
      pillarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.52, roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.92 }))
    );
    spColAttivo.position.set(-1.08, 0.5, 0);

    spColCap = new THREE.Mesh(
      pillarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.25, transparent: true, opacity: 0.92 }))
    );
    spColCap.position.set(1.08, 0.5, 0);

    spColUtile = new THREE.Mesh(
      pillarGeo,
      tMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.78, roughness: 0.18, metalness: 0.3, transparent: true, opacity: 0.95 }))
    );
    spColUtile.position.set(1.08, 3.05, 0);

    // Golden horizontal laser beam linking the EXACT same top height of both pillars!
    spLaserBeam = new THREE.Mesh(
      tGeo(new THREE.BoxGeometry(3.45, 0.09, 0.16)),
      tMat(new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 }))
    );
    spLaserBeam.position.set(0, 3.35, 0);

    spBase.add(spColAttivo, spColCap, spColUtile, spLaserBeam);
    bilancioGroup.add(spBase);

    root.add(bilancioGroup);
  }

  function redrawDynamicCanvases(stage, lang, activeIds) {
    const activeKey = activeIds.join(',');
    if (lang !== lastLang) {
      drawHeroTAccountCanvas(heroTCanvas, lang);
      heroTTex.needsUpdate = true;
      drawDualWorldCanvas(finCanvas, 'financial', lang);
      finTex.needsUpdate = true;
      drawDualWorldCanvas(ecoCanvas, 'economic', lang);
      ecoTex.needsUpdate = true;
      drawBilancioCardCanvas(ceCanvas, 'ce', lang);
      ceTex.needsUpdate = true;
      drawBilancioCardCanvas(spCanvas, 'sp', lang);
      spTex.needsUpdate = true;
      const isEn = lang === 'en';
      Object.values(labels).forEach((lbl) => {
        paintDynamicSpriteLabel(lbl.canvas, isEn ? lbl.textEn : lbl.textIt, lbl.borderColor);
        lbl.texture.needsUpdate = true;
      });
      if (mythSprite) {
        paintDynamicSpriteLabel(mythSprite.canvas, isEn ? mythSprite.textEn : mythSprite.textIt, mythSprite.borderColor);
        mythSprite.texture.needsUpdate = true;
      }
    }
    if (stage !== lastStage || lang !== lastLang) {
      drawJournalCanvas(journalCanvas, stage, lang);
      journalTex.needsUpdate = true;
      drawEquilibriumBanner(eqBannerCanvas, stage, lang);
      eqBannerTex.needsUpdate = true;
    }
    if (stage !== lastStage || lang !== lastLang || activeKey !== lastActivePair) {
      mastriniCards.forEach((card) => {
        const isActive = activeIds.includes(card.def.id);
        drawMastrinoCanvas(card.canvas, card.def, stage, lang, isActive);
        card.tex.needsUpdate = true;
      });
    }
    lastLang = lang;
    lastStage = stage;
    lastActivePair = activeKey;
  }

  function init() {
    bgBase = new THREE.Color(0x070a14);
    bgWarm = new THREE.Color(0x131019);
    bgEmerald = new THREE.Color(0x08141a);
    tmpColor = new THREE.Color();

    scene.background = bgBase.clone();
    scene.fog = new THREE.FogExp2(0x070a14, 0.015);

    // Rich theatrical observatory lighting
    hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e1b24, 0.95);
    keyLight = new THREE.DirectionalLight(0xfff1d6, 2.15);
    keyLight.position.set(14, 24, 18);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 65;
    keyLight.shadow.camera.left = -18;
    keyLight.shadow.camera.right = 18;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -18;
    keyLight.shadow.bias = -0.0006;

    dareSpot = new THREE.PointLight(0x38bdf8, 22, 34, 1.5);
    dareSpot.position.set(-7.5, 7.5, 1.5);

    avereSpot = new THREE.PointLight(0xf59e0b, 22, 34, 1.5);
    avereSpot.position.set(7.5, 7.5, 1.5);

    fulcrumLight = new THREE.PointLight(0x10b981, 14, 24, 1.6);
    fulcrumLight.position.set(0, 8.6, -1.6);

    root.add(hemiLight, keyLight, dareSpot, avereSpot, fulcrumLight);

    // Polished Observatory Circular Marble Floor
    const floorTex = tTex(makeObservatoryFloorTexture(THREE, maxAniso));
    const floorDisk = new THREE.Mesh(
      tGeo(new THREE.CylinderGeometry(24, 24.4, 0.2, 64)),
      tMat(new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.34, metalness: 0.25 }))
    );
    floorDisk.position.set(0, -0.1, 1.5);
    floorDisk.receiveShadow = true;
    root.add(floorDisk);

    // Overhead glowing architectural compass halo rings
    const ringSpecs = [
      { r: 12.5, y: 12.4, col: 0xf59e0b, op: 0.26 },
      { r: 16.5, y: 14.2, col: 0x38bdf8, op: 0.18 },
    ];
    ringSpecs.forEach((rs) => {
      const m = new THREE.Mesh(
        tGeo(new THREE.TorusGeometry(rs.r, 0.055, 12, 96)),
        tMat(new THREE.MeshBasicMaterial({ color: rs.col, transparent: true, opacity: rs.op }))
      );
      m.rotation.x = Math.PI / 2;
      m.position.set(0, rs.y, -1.0);
      root.add(m);
      haloRings.push(m);
    });

    // Subtle floating golden dust motes
    const dCount = 220;
    const dPos = new Float32Array(dCount * 3);
    for (let i = 0; i < dCount; i += 1) {
      const angle = hash(i * 3.1) * Math.PI * 2;
      const rad = 3.5 + hash(i * 5.7) * 19;
      const x = Math.cos(angle) * rad;
      const y = 0.6 + hash(i * 8.3) * 14.5;
      const z = Math.sin(angle) * rad;
      dPos[i * 3] = x;
      dPos[i * 3 + 1] = y;
      dPos[i * 3 + 2] = z;
      goldDustBase.push({ x, y, z, speed: 0.22 + hash(i * 11.1) * 0.45 });
    }
    const dGeo = tGeo(new THREE.BufferGeometry());
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    goldDust = new THREE.Points(
      dGeo,
      tMat(new THREE.PointsMaterial({ color: 0xfde68a, size: 0.14, transparent: true, opacity: 0.55 }))
    );
    root.add(goldDust);

    // Build all 3D storytelling sets
    buildBalanceScale();
    buildPacioliBook();
    buildHeroTAccount();
    buildDualWorlds();
    buildNovaCaffe();
    buildLiveMastriniAndJournal();
    buildBilancioTowers();

    // Contextual 3D floating bilingual badges (auto-fit width, zero overflow)
    labels.darePan = makeDynamicSpriteLabel(THREE, 'DARE  (Sinistra)', 'DARE  (Left)', '#38BDF8', 5.2);
    labels.darePan.sprite.position.set(-5.2, 3.1, -2.2);

    labels.averePan = makeDynamicSpriteLabel(THREE, 'AVERE  (Destra)', 'AVERE  (Right)', '#F59E0B', 5.2);
    labels.averePan.sprite.position.set(5.2, 3.1, -2.2);

    labels.pacioli = makeDynamicSpriteLabel(THREE, 'LUCA PACIOLI • VENEZIA 1494', 'LUCA PACIOLI • VENICE 1494', '#F59E0B', 6.8);
    labels.pacioli.sprite.position.set(0, 6.25, 5.2);

    labels.swap = makeDynamicSpriteLabel(THREE, 'PERMUTAZIONE FINANZIARIA (VF+ ↔ VF−)', 'FINANCIAL SWAP (VF+ ↔ VF−)', '#10B981', 7.4);
    labels.swap.sprite.position.set(0, 5.4, 5.4);

    labels.pareggio = makeDynamicSpriteLabel(THREE, 'ATTIVO € 11.500 = P.N. + UTILE € 11.500 ✓', 'ASSETS € 11.500 = EQUITY + PROFIT € 11.500 ✓', '#FDE047', 6.8);
    labels.pareggio.sprite.position.set(5.4, 4.55, 4.75);

    Object.values(labels).forEach((l) => root.add(l.sprite));

    // Initial canvas paint
    redrawDynamicCanvases(0, 'it', []);
    scene.add(root);
  }

  function update(timeSec, _dt, state = {}) {
    const lang = state.lang === 'en' ? 'en' : 'it';

    // 1. Atmospheric color mood across chapters
    const warmW = smoothWindow(timeSec, 0, 2, 17, 20) + smoothWindow(timeSec, 59, 62, 97, 100) * 0.65;
    const emeraldW = smoothWindow(timeSec, 98.5, 102, 120, 125);
    tmpColor.copy(bgBase).lerp(bgWarm, clamp01(warmW)).lerp(bgEmerald, clamp01(emeraldW));
    if (scene.background) scene.background.copy(tmpColor);
    if (scene.fog) scene.fog.color.copy(tmpColor);

    // Overhead rings & golden dust deterministic motion
    haloRings.forEach((r, idx) => {
      r.rotation.z = timeSec * (idx === 0 ? 0.08 : -0.05);
    });
    if (goldDust) {
      const attr = goldDust.geometry.attributes.position;
      for (let i = 0; i < goldDustBase.length; i += 1) {
        const b = goldDustBase[i];
        const y = ((b.y + timeSec * b.speed) % 15 + 15) % 15;
        attr.setXYZ(i, b.x + Math.sin(timeSec * 0.5 + i) * 0.25, y, b.z + Math.cos(timeSec * 0.4 + i) * 0.25);
      }
      attr.needsUpdate = true;
    }

    // 2. Determine discrete accounting stage & active Mastrini pair
    let stage = 0;
    if (timeSec >= 93.2) stage = 4;
    else if (timeSec >= 84.8) stage = 3;
    else if (timeSec >= 76.6) stage = 2;
    else if (timeSec >= 68.4) stage = 1;

    let activeIds = [];
    if (timeSec >= 66.2 && timeSec < 74.4) activeIds = ['banca', 'capitale'];
    else if (timeSec >= 74.4 && timeSec < 82.2) activeIds = ['acquisti', 'debiti'];
    else if (timeSec >= 82.2 && timeSec < 90.6) activeIds = ['banca', 'vendite'];
    else if (timeSec >= 90.6 && timeSec < 99.0) activeIds = ['debiti', 'banca'];

    redrawDynamicCanvases(stage, lang, activeIds);

    // 3. Monumental Balance Scale physics (100% deterministic!)
    const beamAngle =
      Math.sin(timeSec * 1.15) * 0.008 +
      balanceImpulse(timeSec, 10.2, 11.4, 0.16) +
      balanceImpulse(timeSec, 28.4, 29.8, 0.14) +
      balanceImpulse(timeSec, 67.2, 69.2, 0.23) +
      balanceImpulse(timeSec, 75.4, 77.4, 0.18) +
      balanceImpulse(timeSec, 83.6, 85.6, 0.2) +
      balanceImpulse(timeSec, 91.5, 93.5, 0.18);

    if (beamPivot) {
      beamPivot.rotation.z = beamAngle;
      // Keep suspended pans perfectly level!
      if (leftPanPivot) leftPanPivot.rotation.z = -beamAngle;
      if (rightPanPivot) rightPanPivot.rotation.z = -beamAngle;
    }

    // Coins visible in both pans scale with cumulative balanced volume
    const targetCoins =
      timeSec < 10.2
        ? 2
        : timeSec < 67.2
          ? 4
          : stage === 1
            ? 8
            : stage === 2
              ? 10
              : stage === 3
                ? 13
                : 15;
    for (let i = 0; i < dareCoinStack.length; i += 1) {
      dareCoinStack[i].visible = i < targetCoins;
      avereCoinStack[i].visible = i < targetCoins;
    }

    // Equilibrium Jewel & expanding emerald pulse ring on lock beats
    if (fulcrumJewel) {
      fulcrumJewel.rotation.y = timeSec * 1.3;
      const locked = Math.abs(beamAngle) < 0.03;
      fulcrumJewel.material.color.setHex(locked ? 0x10b981 : 0xf59e0b);
      fulcrumJewel.material.emissive.setHex(locked ? 0x10b981 : 0xd97706);
      fulcrumJewel.material.emissiveIntensity = locked ? 1.15 : 1.5;
    }
    if (eqRing) {
      const lockTimes = [11.4, 29.8, 69.2, 77.4, 85.6, 93.6, 109.5];
      let ringU = -1;
      for (let i = 0; i < lockTimes.length; i += 1) {
        const d = timeSec - lockTimes[i];
        if (d >= 0 && d <= 1.5) {
          ringU = d / 1.5;
          break;
        }
      }
      if (ringU >= 0) {
        const sc = 1 + easeOutCubic(ringU) * 4.2;
        eqRing.scale.set(sc, sc, 1);
        eqRing.material.opacity = (1 - ringU) * 0.85;
      } else {
        eqRing.material.opacity = 0;
      }
    }
    if (eqBanner) {
      eqBanner.material.opacity = Math.max(
        smoothWindow(timeSec, 9.2, 10.6, 17.6, 18.2),
        smoothWindow(timeSec, 35.8, 37.0, 118.8, 120.2)
      );
    }

    // 4. Ch 1: Illuminated Renaissance Book
    const bookW = smoothWindow(timeSec, 0, 1.4, 16.8, 18.2);
    if (bookGroup) {
      bookGroup.visible = bookW > 0.01;
      bookGroup.position.y = lerp(-2.6, 3.85, bookW) + Math.sin(timeSec * 1.8) * 0.08;
      bookGroup.rotation.y = Math.sin(timeSec * 0.42) * 0.16;
    }

    // 5. Ch 2: Giant Hero T-Account
    const heroTW = smoothWindow(timeSec, 18.0, 19.3, 35.0, 36.2);
    if (heroTGroup && heroTMat) {
      heroTGroup.visible = heroTW > 0.01;
      heroTMat.opacity = heroTW;
      const sc = lerp(0.86, 1.0, easeOutCubic(heroTW));
      heroTGroup.scale.setScalar(sc);
      heroTGroup.position.y = 5.2 + Math.sin(timeSec * 1.3) * 0.08;
    }
    if (mythSprite) {
      mythSprite.material.opacity = smoothWindow(timeSec, 19.2, 20.4, 26.2, 27.4);
    }

    // 6. Ch 3: Dual Worlds (Financial + Economic + Mirror Plane)
    const dualW = smoothWindow(timeSec, 36.0, 37.4, 58.0, 59.3);
    if (dualWorldsGroup) {
      dualWorldsGroup.visible = dualW > 0.01;
      finBoard.material.opacity = dualW;
      ecoBoard.material.opacity = dualW;
      const finPulse = 1 + smoothWindow(timeSec, 43.6, 44.6, 50.4, 51.4) * 0.07;
      const ecoPulse = 1 + smoothWindow(timeSec, 51.4, 52.4, 57.6, 58.6) * 0.07;
      finBoard.scale.setScalar(lerp(0.85, 1.0, dualW) * finPulse);
      ecoBoard.scale.setScalar(lerp(0.85, 1.0, dualW) * ecoPulse);

      finIcon.rotation.y = timeSec * 1.5;
      finIcon.position.y = 8.05 + Math.sin(timeSec * 2.1) * 0.16;
      ecoIcon.rotation.y = -timeSec * 1.1;
      ecoIcon.position.y = 8.05 + Math.cos(timeSec * 2.1) * 0.16;

      mirrorPlane.material.opacity = smoothWindow(timeSec, 51.2, 52.2, 57.4, 58.6) * 0.65;
    }

    // 7. Ch 4–6: NovaCaffè S.r.l. Diorama (elevated showcase pedestal)
    const cafeW = smoothWindow(timeSec, 59.0, 60.8, 120, 125);
    if (cafeGroup) {
      cafeGroup.visible = cafeW > 0.01;
      cafeGroup.position.y = lerp(-3.0, 2.15, easeOutCubic(cafeW));
      if (cafeVaultDial) {
        cafeVaultDial.rotation.z = timeSec * (stage >= 1 ? 1.4 : 0.3);
      }

      // Coffee sacks pop in during Op 2 (75.0s)
      const sackW = clamp01((timeSec - 75.0) / 0.8);
      cafeSacks.forEach((s, idx) => {
        s.visible = sackW > 0.02;
        const sc = easeOutBack(clamp01((timeSec - (75.0 + idx * 0.15)) / 0.65));
        s.scale.set(0.95 * sc, 1.18 * sc, 0.88 * sc);
      });

      // Rising steam puffs above espresso machine
      cafeSteam.forEach(({ mesh, mat, idx }) => {
        const cycle = (timeSec * 0.75 + idx * 0.17) % 1;
        mesh.position.set(0.15 + Math.sin(timeSec * 2.5 + idx) * 0.14, 2.15 + cycle * 0.95, -0.35);
        const s = 0.6 + cycle * 0.9;
        mesh.scale.setScalar(s);
        mat.opacity = Math.sin(cycle * Math.PI) * 0.42 * cafeW;
      });

      // Animated founder barista & customer
      if (cafeBarista) {
        cafeBarista.rightArm.rotation.x = -0.55 + Math.sin(timeSec * 3.2) * 0.25;
        cafeBarista.leftArm.rotation.x = -0.3 + Math.cos(timeSec * 2.8) * 0.16;
      }
      if (cafeCustomer) {
        const custW = clamp01((timeSec - 82.0) / 0.9);
        cafeCustomer.group.visible = custW > 0.02;
        cafeCustomer.group.position.z = lerp(2.8, 1.15, easeOutCubic(custW));
        cafeCustomer.rightArm.rotation.x = -0.9 + Math.sin(timeSec * 4.0) * 0.18;
      }
    }

    // 8. Ch 4 & 5: Live 3D Mastrini & Libro Giornale Console
    const mastriniW = smoothWindow(timeSec, 63.0, 64.5, 98.4, 99.6);
    if (mastriniGroup) {
      mastriniGroup.visible = mastriniW > 0.01;
      mastriniCards.forEach((card) => {
        // Reveal Merci c/vendite dynamically in Ch 5
        const cardW = card.def.id === 'vendite' ? smoothWindow(timeSec, 82.0, 83.2, 98.4, 99.6) : mastriniW;
        const isActive = activeIds.includes(card.def.id);
        card.mesh.visible = cardW > 0.01;
        card.mat.opacity = cardW * (isActive ? 1.0 : 0.86);
        const boost = isActive ? 1.07 : 0.97;
        card.mesh.scale.setScalar(lerp(0.85, 1.0, cardW) * boost);
        card.mesh.position.y = card.basePos[1] + (isActive ? 0.28 : 0) + Math.sin(timeSec * 1.4 + card.basePos[0]) * 0.05;
      });
    }
    if (journalGroup && journalMat) {
      const jW = smoothWindow(timeSec, 65.5, 67.0, 98.4, 99.5);
      journalGroup.visible = jW > 0.01;
      journalMat.opacity = jW;
    }

    // 9. Parabolic Flying Value Packets (NovaCaffè → Scale Pans!)
    const ops = [
      { t0: 66.8, t1: 68.8, start: [-2.2, 3.2, 5.4], endL: [-5.2, 4.8, -2.6], endR: [5.2, 4.8, -2.6] },
      { t0: 75.0, t1: 77.0, start: [2.2, 3.2, 5.4], endL: [-5.2, 4.8, -2.6], endR: [5.2, 4.8, -2.6] },
      { t0: 83.2, t1: 85.2, start: [0.4, 3.4, 5.4], endL: [-5.2, 4.8, -2.6], endR: [5.2, 4.8, -2.6] },
      { t0: 91.2, t1: 93.2, start: [-2.2, 3.2, 5.4], endL: [-5.2, 4.8, -2.6], endR: [5.2, 4.8, -2.6] },
    ];
    flowPackets.forEach((p) => { p.mat.opacity = 0; });
    ops.forEach((op) => {
      if (timeSec >= op.t0 && timeSec <= op.t1 + 0.6) {
        const uL = clamp01((timeSec - op.t0) / 1.45);
        const uR = clamp01((timeSec - (op.t0 + 0.55)) / 1.45);
        if (uL > 0 && uL < 1) {
          const [x, y, z] = evalArc(op.start, op.endL, 4.6, uL);
          flowPackets[0].mesh.position.set(x, y, z);
          flowPackets[0].mat.opacity = Math.sin(uL * Math.PI);
        }
        if (uR > 0 && uR < 1) {
          const [x, y, z] = evalArc(op.start, op.endR, 4.6, uR);
          flowPackets[1].mesh.position.set(x, y, z);
          flowPackets[1].mat.opacity = Math.sin(uR * Math.PI);
        }
      }
    });

    // 10. Ch 6: Bilancio d'Esercizio Crystal Towers & Equal-Height Pillars!
    const bilW = smoothWindow(timeSec, 99.0, 100.8, 120, 125);
    if (bilancioGroup) {
      bilancioGroup.visible = bilW > 0.01;
      ceMat.opacity = bilW;
      spMat.opacity = smoothWindow(timeSec, 105.5, 107.2, 120, 125);

      // Animate Conto Economico 3D bars
      const ceGrow = easeOutCubic(clamp01((timeSec - 100.2) / 2.2));
      const hCosti = Math.max(0.05, 1.6 * ceGrow);
      const hRicavi = Math.max(0.05, 2.8 * ceGrow);
      const hUtile = Math.max(0.05, 1.2 * easeOutCubic(clamp01((timeSec - 102.2) / 1.8)));

      ceBarCosti.scale.y = hCosti;
      ceBarCosti.position.y = hCosti * 0.5;
      ceBarRicavi.scale.y = hRicavi;
      ceBarRicavi.position.y = hRicavi * 0.5;
      ceBarUtile.scale.y = hUtile;
      ceBarUtile.position.y = hUtile * 0.5;

      // Animate Stato Patrimoniale equal-height pillars (€11.500 = 3.30m!)
      const spGrow = easeOutCubic(clamp01((timeSec - 107.0) / 2.2));
      const spUtileGrow = easeOutCubic(clamp01((timeSec - 108.4) / 1.5));
      const hAttivo = Math.max(0.05, 3.3 * spGrow);
      const hCap = Math.max(0.05, 2.87 * spGrow);
      const hSpUtile = Math.max(0.05, 0.43 * spUtileGrow);

      spColAttivo.scale.y = hAttivo;
      spColAttivo.position.y = hAttivo * 0.5;
      spColCap.scale.y = hCap;
      spColCap.position.y = hCap * 0.5;
      spColUtile.scale.y = hSpUtile;
      spColUtile.position.y = hCap + hSpUtile * 0.5;
      spColUtile.visible = spUtileGrow > 0.02;

      // Golden level laser beam locks once both columns reach exact height 3.45!
      const laserW = clamp01((timeSec - 109.6) / 0.8);
      spLaserBeam.material.opacity = laserW * (0.78 + 0.22 * Math.sin(timeSec * 5.0));
    }

    // 11. Contextual 3D Sprite Labels
    labels.pacioli.material.opacity = smoothWindow(timeSec, 0.8, 2.0, 15.5, 17.2);
    labels.darePan.material.opacity = Math.max(
      smoothWindow(timeSec, 9.4, 10.6, 17.6, 18.4),
      smoothWindow(timeSec, 59.8, 61.2, 98.0, 99.0)
    );
    labels.averePan.material.opacity = labels.darePan.material.opacity;
    labels.swap.material.opacity = smoothWindow(timeSec, 92.2, 93.4, 97.6, 98.8);
    labels.pareggio.material.opacity = smoothWindow(timeSec, 109.8, 110.8, 119.2, 120.2);
  }

  function dispose() {
    scene.remove(root);
    Object.values(labels).forEach((l) => {
      l.texture?.dispose();
      l.material?.dispose();
    });
    if (mythSprite) {
      mythSprite.texture?.dispose();
      mythSprite.material?.dispose();
    }
    disposables.forEach((d) => {
      if (d && typeof d.dispose === 'function') d.dispose();
    });
    disposables.length = 0;
  }

  return { init, update, dispose };
}
