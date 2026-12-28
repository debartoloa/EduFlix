export const manifest = {
  id: 'discorso-diretto-indiretto',
  title: 'Discorso Diretto e Discorso Indiretto',
  titleEn: 'Direct and Indirect Speech',
  durationSec: 114,
  chapters: [
    { id: 'parco', startSec: 0, title: 'Il Parco dei Fumetti', titleEn: 'Comic Park' },
    { id: 'diretto', startSec: 17, title: 'Discorso Diretto', titleEn: 'Direct Speech' },
    { id: 'ponte', startSec: 35, title: 'Il Ponte "che"', titleEn: 'The Magic Bridge' },
    { id: 'pronomi', startSec: 54, title: 'Attenti ai Pronomi', titleEn: 'Watch the Pronouns' },
    { id: 'domande', startSec: 73, title: 'Domande e Comandi', titleEn: 'Questions & Orders' },
    { id: 'sfida', startSec: 94, title: 'Sfida Finale!', titleEn: 'Final Challenge!' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 8.4,
      it: 'Ciao! Benvenuti al Parco dei Fumetti! Oggi scopriamo due modi diversi per raccontare cosa dicono i personaggi: il discorso diretto e il discorso indiretto.',
      en: 'Hi! Welcome to Comic Park! Today we discover two fun ways to share what characters say: direct speech and indirect speech.',
    },
    {
      startSec: 8.9,
      endSec: 16.5,
      it: 'Guardate Leo e Mia: quando parlano faccia a faccia usano le loro parole esatte, proprio come dentro un fumetto!',
      en: 'Look at Leo and Mia: when they talk face to face, they use their exact words, just like inside a comic speech bubble!',
    },
    {
      startSec: 17.3,
      endSec: 25.8,
      it: 'Il discorso diretto scrive le parole precise di chi parla. Per riconoscerlo ci sono due segnali magici: i due punti e le virgolette!',
      en: 'Direct speech writes the exact words of the speaker. To spot it, look for two magic clues: the colon and the quotation marks!',
    },
    {
      startSec: 26.3,
      endSec: 34.5,
      it: 'Ricorda bene questa regola: dopo i due punti si aprono le virgolette, si inizia con la lettera maiuscola e alla fine si chiudono le virgolette.',
      en: 'Remember this simple rule: after the colon we open quotation marks, start with a capital letter, and close them at the end.',
    },
    {
      startSec: 35.3,
      endSec: 44.0,
      it: 'E se invece il pappagallo Pippo racconta la frase a Mia? Ecco il discorso indiretto! Qui spariscono i due punti e le virgolette.',
      en: 'And what if Pippo the parrot tells the sentence to Mia? That is indirect speech! Here the colon and quotation marks disappear.',
    },
    {
      startSec: 44.5,
      endSec: 53.5,
      it: 'Al loro posto costruiamo un ponte con la parolina che: Leo dice che vuole un gelato! Hai visto com’è semplice?',
      en: 'In their place we build a rainbow bridge with the word that: Leo says that he wants an ice cream! See how easy that is?',
    },
    {
      startSec: 54.3,
      endSec: 63.0,
      it: 'Primo trucco pratico per il tuo quaderno: quando passi al discorso indiretto, fai attenzione alle paroline come io e mio!',
      en: 'First handy trick for your notebook: when switching to indirect speech, watch out for little words like I and my!',
    },
    {
      startSec: 63.5,
      endSec: 72.5,
      it: 'Mia dice: il mio zaino è rosso. Nel discorso indiretto diventa: Mia dice che il suo zaino è rosso! Mio si trasforma in suo.',
      en: 'Mia says: my backpack is red. In indirect speech it becomes: Mia says that her backpack is red! My turns into her.',
    },
    {
      startSec: 73.3,
      endSec: 82.8,
      it: 'Secondo trucco pratico: cosa succede con una domanda? Il punto interrogativo sparisce e il ponte diventa la parolina se: Leo chiede se viene al parco.',
      en: 'Second handy trick: what happens with a question? The question mark vanishes and the bridge becomes if: Leo asks if she is coming to the park.',
    },
    {
      startSec: 83.3,
      endSec: 93.4,
      it: 'E per un comando o un invito, come metti la giacca? Usiamo la parolina di: la mamma dice a Leo di mettere la giacca!',
      en: 'And for a command or reminder, like put on your jacket? We use to: Mom tells Leo to put on his jacket!',
    },
    {
      startSec: 94.2,
      endSec: 103.5,
      it: 'Ora tocca a te con una sfida lampo! Mia esclama: il mio cane corre veloce! Come diventa nel discorso indiretto? Pensaci un attimo...',
      en: 'Now it is your turn for a quick challenge! Mia exclaims: my dog runs fast! How does it become indirect speech? Think for a moment...',
    },
    {
      startSec: 104.2,
      endSec: 113.5,
      it: 'Bravissimo! Mia esclama che il suo cane corre veloce! Metti in pausa ed esplora il parco in 3D: ora sei un vero campione di grammatica!',
      en: 'Awesome job! Mia exclaims that her dog runs fast! Pause and explore the park in 3D: you are now a true grammar champion!',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.44 },
    { atSec: 10.5, type: 'pulse', gain: 0.38 },
    { atSec: 17.0, type: 'transition', gain: 0.45 },
    { atSec: 21.5, type: 'photon_emit', gain: 0.42 },
    { atSec: 35.0, type: 'transition', gain: 0.46 },
    { atSec: 39.2, type: 'whoosh', duration: 0.9, gain: 0.45 },
    { atSec: 46.0, type: 'chime', gain: 0.44 },
    { atSec: 54.0, type: 'transition', gain: 0.45 },
    { atSec: 66.8, type: 'photon_emit', gain: 0.48 },
    { atSec: 73.0, type: 'transition', gain: 0.45 },
    { atSec: 78.2, type: 'pulse', gain: 0.44 },
    { atSec: 86.2, type: 'photon_emit', gain: 0.45 },
    { atSec: 94.0, type: 'transition', gain: 0.48 },
    { atSec: 104.0, type: 'nuclear_lock', gain: 0.5 },
    { atSec: 104.4, type: 'chime', gain: 0.52 },
    { atSec: 112.0, type: 'chime', gain: 0.38 },
  ],
  cameraKeyframes: [
    // Ch 1: Sunny Comic Park reveal (Leo, Mia, Luna, Pippo)
    { atSec: 0, position: [5.5, 6.2, 22.8], target: [0, 3.6, 2.0] },
    { atSec: 9, position: [-3.8, 5.4, 21.2], target: [-1.0, 3.4, 2.2] },
    { atSec: 16.5, position: [0, 5.6, 22.8], target: [0, 3.8, 2.0] },
    // Ch 2: Direct Speech Giant Comic Board + 3D : « »
    { atSec: 18.5, position: [0, 5.6, 22.4], target: [0, 4.0, 2.0] },
    { atSec: 27, position: [-2.4, 5.8, 22.6], target: [0, 4.1, 2.0] },
    { atSec: 34.5, position: [2.2, 5.8, 23.0], target: [0, 4.0, 2.0] },
    // Ch 3: Rainbow Bridge "che" + Pippo flying from Leo to Mia
    { atSec: 37, position: [0, 5.7, 23.2], target: [0, 3.9, 2.0] },
    { atSec: 46, position: [3.2, 5.6, 22.8], target: [0.4, 3.9, 2.0] },
    // Ch 4: Pronouns & Possessives ("mio → suo" + 3D Red Backpack)
    { atSec: 56, position: [3.4, 5.5, 22.2], target: [0.8, 3.9, 2.0] },
    { atSec: 66, position: [-1.8, 5.6, 22.6], target: [0, 4.0, 2.0] },
    // Ch 5: Questions ("se") & Commands ("di")
    { atSec: 75, position: [-2.8, 5.7, 22.6], target: [0, 4.0, 2.0] },
    { atSec: 85, position: [2.8, 5.7, 22.6], target: [0, 4.0, 2.0] },
    // Ch 6: Final Interactive Challenge + Confetti Celebration!
    { atSec: 96, position: [0, 5.6, 22.6], target: [0, 3.9, 2.0] },
    { atSec: 105, position: [-3.4, 6.0, 23.4], target: [0, 3.8, 2.0] },
    { atSec: 114, position: [5.0, 6.6, 23.8], target: [0, 3.8, 2.0] },
  ],
  audioTracks: [
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (Donna IT)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/discorso-diretto-indiretto/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-giuseppe',
      lang: 'it',
      label: 'Giuseppe (Calda IT)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/discorso-diretto-indiretto/it/giuseppe/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-william',
      lang: 'it',
      label: 'William (Baritono Multi)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/discorso-diretto-indiretto/it/william/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-brian',
      lang: 'it',
      label: 'Brian (Spot Multi)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/discorso-diretto-indiretto/it/brian/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/discorso-diretto-indiretto/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`),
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

// ---------------------------------------------------------------------------
// Kid-friendly Storybook Board & Sprite Painters
// ---------------------------------------------------------------------------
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

function drawHighlightedTokens(ctx, tokens, centerX, y, fontSize = 40) {
  ctx.font = `800 ${fontSize}px Montserrat, Inter, sans-serif`;
  const padX = 16;
  const defaultGap = 14;

  const widths = tokens.map((tk) => {
    const tw = ctx.measureText(tk.text).width;
    return tk.bg ? tw + padX * 2 : tw;
  });
  let totalW = 0;
  widths.forEach((w, i) => {
    totalW += w;
    if (i > 0) totalW += tokens[i].tight ? 2 : defaultGap;
  });
  let cursor = centerX - totalW / 2;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  tokens.forEach((tk, i) => {
    if (i > 0) cursor += tk.tight ? 2 : defaultGap;
    const w = widths[i];
    const cx = cursor + w / 2;
    if (tk.bg) {
      drawPill(ctx, cursor, y - fontSize * 0.72, w, fontSize * 1.44, 16, tk.bg, tk.stroke || null, 4);
    }
    ctx.fillStyle = tk.color || '#1E293B';
    ctx.fillText(tk.text, cx, y + 1);
    cursor += w;
  });
}

function drawStoryBoardCanvas(canvas, slideIndex, lang) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const isEn = lang === 'en';

  ctx.clearRect(0, 0, w, h);

  // Soft storybook cream card with cheerful colored border
  const slideBorders = ['#0EA5E9', '#EC4899', '#F59E0B', '#8B5CF6', '#10B981', '#06B6D4', '#F59E0B', '#10B981'];
  const borderCol = slideBorders[slideIndex % slideBorders.length];

  // Outer drop frame
  drawPill(ctx, 12, 12, w - 24, h - 24, 38, '#FFFDF7', borderCol, 10);

  // Top header ribbon
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(17, 17, w - 34, 102, [33, 33, 0, 0]);
  ctx.fillStyle = borderCol;
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (slideIndex === 0) {
    // Intro: Il Parco dei Fumetti
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT & INDIRECT SPEECH' : 'DISCORSO DIRETTO E INDIRETTO', w / 2, 68);

    // Two colorful side-by-side preview cards
    drawPill(ctx, 56, 158, 480, 320, 26, '#E0F2FE', '#0EA5E9', 5);
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 34px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT SPEECH' : 'DISCORSO DIRETTO', 296, 212);
    ctx.fillStyle = '#334155';
    ctx.font = '700 28px Inter, sans-serif';
    ctx.fillText(isEn ? 'Exact words in a bubble!' : 'Le parole esatte nel fumetto!', 296, 270);
    drawHighlightedTokens(
      ctx,
      [
        { text: ':', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
        { text: '«', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
        { text: isEn ? 'Hi!' : 'Ciao!', color: '#0F172A' },
        { text: '»', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
      ],
      296,
      368,
      44
    );

    drawPill(ctx, 584, 158, 480, 320, 26, '#DCFCE7', '#10B981', 5);
    ctx.fillStyle = '#047857';
    ctx.font = '800 34px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT SPEECH' : 'DISCORSO INDIRETTO', 824, 212);
    ctx.fillStyle = '#334155';
    ctx.font = '700 28px Inter, sans-serif';
    ctx.fillText(isEn ? 'Someone tells the story!' : 'Qualcuno racconta la frase!', 824, 270);
    drawHighlightedTokens(
      ctx,
      [
        { text: isEn ? 'that' : 'che', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
        { text: isEn ? 'if' : 'se', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
        { text: isEn ? 'to' : 'di', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
      ],
      824,
      368,
      42
    );

    drawPill(ctx, 180, 512, w - 360, 72, 22, '#FEF9C3', '#F59E0B', 4);
    ctx.fillStyle = '#92400E';
    ctx.font = '800 29px Montserrat, sans-serif';
    ctx.fillText(
      isEn ? '★ Easy rules + real examples for school! ★' : '★ Regole facili + tanti esempi pratici! ★',
      w / 2,
      549
    );
  } else if (slideIndex === 1) {
    // Ch 2: Discorso Diretto — : « ... »
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? '1. DIRECT SPEECH — EXACT WORDS!' : '1. IL DISCORSO DIRETTO — PAROLE ESATTE!', w / 2, 68);

    // Big comic speech box
    drawPill(ctx, 64, 165, w - 128, 175, 28, '#EFF6FF', '#38BDF8', 5);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Leo says', color: '#1E293B' },
            { text: ':', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: '«', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: 'I', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'want an ice cream!', color: '#0F172A' },
            { text: '»', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
          ]
        : [
            { text: 'Leo dice', color: '#1E293B' },
            { text: ':', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: '«', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: 'V', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'oglio un gelato!', color: '#0F172A', tight: true },
            { text: '»', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
          ],
      w / 2,
      252,
      46
    );

    // 3 super clear kid badges below
    const clues = isEn
      ? [
          { badge: ':', title: 'Colon', sub: 'Introduces speech', col: '#EC4899', bg: '#FDF2F8' },
          { badge: '« »', title: 'Quotation Marks', sub: 'Open & close words', col: '#0EA5E9', bg: '#F0F9FF' },
          { badge: 'A', title: 'Capital Letter', sub: 'Always at the start!', col: '#F59E0B', bg: '#FFFBEB' },
        ]
      : [
          { badge: ':', title: 'Due punti', sub: 'Annunciano chi parla', col: '#EC4899', bg: '#FDF2F8' },
          { badge: '« »', title: 'Virgolette', sub: 'Aprono e chiudono', col: '#0EA5E9', bg: '#F0F9FF' },
          { badge: 'V', title: 'Maiuscola', sub: 'Subito dopo «', col: '#F59E0B', bg: '#FFFBEB' },
        ];

    clues.forEach((c, idx) => {
      const bx = 64 + idx * 340;
      drawPill(ctx, bx, 382, 312, 198, 24, c.bg, c.col, 5);
      drawPill(ctx, bx + 98, 404, 116, 68, 18, c.col);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 42px Montserrat, sans-serif';
      ctx.fillText(c.badge, bx + 156, 439);
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 28px Montserrat, sans-serif';
      ctx.fillText(c.title, bx + 156, 504);
      ctx.fillStyle = '#475569';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText(c.sub, bx + 156, 544);
    });
  } else if (slideIndex === 2) {
    // Ch 3: Il Ponte Magico "che" (Direct -> Indirect)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? '2. INDIRECT SPEECH — THE BRIDGE!' : '2. IL DISCORSO INDIRETTO — IL PONTE "CHE"!', w / 2, 68);

    // Top row: Direct (crossed out punctuation)
    drawPill(ctx, 64, 152, w - 128, 134, 24, '#F1F5F9', '#94A3B8', 4);
    ctx.fillStyle = '#64748B';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT (remove : and « »)' : 'DIRETTO (togliamo : e « »)', w / 2, 184);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Leo says', color: '#475569' },
            { text: ': «', bg: '#FEE2E2', stroke: '#EF4444', color: '#B91C1C' },
            { text: 'I want an ice cream!', color: '#334155' },
            { text: '»', bg: '#FEE2E2', stroke: '#EF4444', color: '#B91C1C' },
          ]
        : [
            { text: 'Leo dice', color: '#475569' },
            { text: ': «', bg: '#FEE2E2', stroke: '#EF4444', color: '#B91C1C' },
            { text: 'Voglio un gelato!', color: '#334155' },
            { text: '»', bg: '#FEE2E2', stroke: '#EF4444', color: '#B91C1C' },
          ],
      w / 2,
      238,
      38
    );

    // Magic arrow badge
    drawPill(ctx, w / 2 - 190, 304, 380, 56, 18, '#FEF3C7', '#F59E0B', 4);
    ctx.fillStyle = '#B45309';
    ctx.font = '800 26px Montserrat, sans-serif';
    ctx.fillText(isEn ? '⬇  ADD BRIDGE: "THAT"  ⬇' : '⬇  METTI IL PONTE: "CHE"  ⬇', w / 2, 333);

    // Bottom row: Indirect (bright emerald win!)
    drawPill(ctx, 64, 382, w - 128, 184, 26, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT SPEECH ✓' : 'DISCORSO INDIRETTO ✓', w / 2, 418);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Leo says', color: '#0F172A' },
            { text: 'that', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'he wants', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'an ice cream.', color: '#0F172A' },
          ]
        : [
            { text: 'Leo dice', color: '#0F172A' },
            { text: 'che', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'vuole', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'un gelato.', color: '#0F172A' },
          ],
      w / 2,
      494,
      46
    );
  } else if (slideIndex === 3) {
    // Ch 4: Pronomi & Possessivi (mio -> suo)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'TRICK 1: WATCH PRONOUNS!' : 'TRUCCO 1: ATTENTI A "IO" E "MIO"!', w / 2, 68);

    // Direct
    drawPill(ctx, 64, 152, w - 128, 134, 24, '#F5F3FF', '#8B5CF6', 4);
    ctx.fillStyle = '#6D28D9';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT SPEECH' : 'DISCORSO DIRETTO', w / 2, 184);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mia says: «', color: '#334155' },
            { text: 'My', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'backpack is red.»', color: '#334155' },
          ]
        : [
            { text: 'Mia dice: «Il', color: '#334155' },
            { text: 'mio', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'zaino è rosso.»', color: '#334155' },
          ],
      w / 2,
      238,
      42
    );

    // Transformation helper chips
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'I → he / she', bg: '#EDE9FE', stroke: '#8B5CF6', color: '#5B21B6' },
            { text: '   ', color: '#000' },
            { text: 'my → his / her', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
          ]
        : [
            { text: 'io → lui / lei', bg: '#EDE9FE', stroke: '#8B5CF6', color: '#5B21B6' },
            { text: '   ', color: '#000' },
            { text: 'mio → suo', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
          ],
      w / 2,
      332,
      30
    );

    // Indirect result
    drawPill(ctx, 64, 384, w - 128, 182, 26, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT SPEECH ✓' : 'DISCORSO INDIRETTO ✓', w / 2, 420);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mia says', color: '#0F172A' },
            { text: 'that', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'her', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'backpack is red.', color: '#0F172A' },
          ]
        : [
            { text: 'Mia dice', color: '#0F172A' },
            { text: 'che', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'il', color: '#0F172A' },
            { text: 'suo', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'zaino è rosso.', color: '#0F172A' },
          ],
      w / 2,
      494,
      44
    );
  } else if (slideIndex === 4) {
    // Ch 5a: Domande (? -> SE)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'TRICK 2: QUESTIONS USE "IF"!' : 'TRUCCO 2: LE DOMANDE USANO "SE"!', w / 2, 68);

    drawPill(ctx, 64, 154, w - 128, 140, 24, '#ECFEFF', '#06B6D4', 4);
    ctx.fillStyle = '#0E7490';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT QUESTION (with ?)' : 'DOMANDA DIRETTA (con il ?)', w / 2, 186);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Leo asks: «Are you coming', color: '#1E293B' },
            { text: '?', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: '»', color: '#1E293B' },
          ]
        : [
            { text: 'Leo chiede: «Vieni al parco', color: '#1E293B' },
            { text: '?', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: '»', color: '#1E293B' },
          ],
      w / 2,
      244,
      40
    );

    drawPill(ctx, w / 2 - 285, 312, 570, 56, 18, '#FEF3C7', '#F59E0B', 4);
    ctx.fillStyle = '#B45309';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'REMOVE "?"  →  USE BRIDGE "IF"' : 'VIA IL "?"  →  PONTE "SE" + PUNTO "."', w / 2, 341);

    drawPill(ctx, 64, 388, w - 128, 180, 26, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT QUESTION ✓' : 'DISCORSO INDIRETTO ✓', w / 2, 424);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Leo asks', color: '#0F172A' },
            { text: 'if', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'she is coming to the park', color: '#0F172A' },
            { text: '.', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
          ]
        : [
            { text: 'Leo chiede', color: '#0F172A' },
            { text: 'se', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'viene al parco', color: '#0F172A' },
            { text: '.', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
          ],
      w / 2,
      498,
      42
    );
  } else if (slideIndex === 5) {
    // Ch 5b: Comandi / Inviti (! -> DI + infinito)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'TRICK 3: COMMANDS USE "TO"!' : 'TRUCCO 3: I COMANDI USANO "DI"!', w / 2, 68);

    drawPill(ctx, 64, 154, w - 128, 140, 24, '#FFF7ED', '#F97316', 4);
    ctx.fillStyle = '#C2410C';
    ctx.font = '800 22px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'DIRECT COMMAND (with !)' : 'COMANDO O INVITO DIRETTO (con !)', w / 2, 186);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mom says: «', color: '#1E293B' },
            { text: 'Put on', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'your jacket!»', color: '#1E293B' },
          ]
        : [
            { text: 'La mamma dice: «', color: '#1E293B' },
            { text: 'Metti', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'la giacca!»', color: '#1E293B' },
          ],
      w / 2,
      244,
      40
    );

    drawPill(ctx, w / 2 - 260, 312, 520, 56, 18, '#FEF3C7', '#F59E0B', 4);
    ctx.fillStyle = '#B45309';
    ctx.font = '800 25px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'USE "TO" + BASE VERB!' : 'PONTE "DI" + VERBO ALL\'INFINITO!', w / 2, 341);

    drawPill(ctx, 64, 388, w - 128, 180, 26, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT COMMAND ✓' : 'DISCORSO INDIRETTO ✓', w / 2, 424);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mom tells Leo', color: '#0F172A' },
            { text: 'to put on', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'his jacket.', color: '#0F172A' },
          ]
        : [
            { text: 'La mamma dice a Leo', color: '#0F172A' },
            { text: 'di mettere', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'la giacca.', color: '#0F172A' },
          ],
      w / 2,
      498,
      38
    );
  } else if (slideIndex === 6) {
    // Ch 6a: Sfida Lampo — Question!
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px Montserrat, sans-serif';
    ctx.fillText(isEn ? '★ QUICK CHALLENGE! YOUR TURN! ★' : '★ SFIDA LAMPO! TOCCA A TE! ★', w / 2, 68);

    drawPill(ctx, 64, 156, w - 128, 146, 26, '#EFF6FF', '#0EA5E9', 5);
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 23px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'TRANSFORM INTO INDIRECT SPEECH:' : 'TRASFORMA IN DISCORSO INDIRETTO:', w / 2, 190);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mia exclaims: «', color: '#0F172A' },
            { text: 'My', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'dog runs fast!»', color: '#0F172A' },
          ]
        : [
            { text: 'Mia esclama: «Il', color: '#0F172A' },
            { text: 'mio', bg: '#FFEDD5', stroke: '#F97316', color: '#C2410C' },
            { text: 'cane corre veloce!»', color: '#0F172A' },
          ],
      w / 2,
      250,
      40
    );

    drawPill(ctx, 64, 344, w - 128, 210, 28, '#FFFBEB', '#F59E0B', 6);
    ctx.fillStyle = '#B45309';
    ctx.font = '800 26px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'THINK FOR 3 SECONDS... 🤔' : 'PENSACI UN ATTIMO... 🤔', w / 2, 392);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mia exclaims', color: '#1E293B' },
            { text: '???', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: '???', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: 'dog runs fast.', color: '#1E293B' },
          ]
        : [
            { text: 'Mia esclama', color: '#1E293B' },
            { text: '???', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'il', color: '#1E293B' },
            { text: '???', bg: '#FCE7F3', stroke: '#EC4899', color: '#BE185D' },
            { text: 'cane corre veloce.', color: '#1E293B' },
          ],
      w / 2,
      478,
      40
    );
  } else {
    // Ch 6b: Sfida Lampo — Solution & Celebration!
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px Montserrat, sans-serif';
    ctx.fillText(isEn ? '★ AWESOME! YOU DID IT! ★' : '★ BRAVISSIMO! RISPOSTA ESATTA! ★', w / 2, 68);

    drawPill(ctx, 64, 156, w - 128, 178, 28, '#ECFDF5', '#10B981', 6);
    ctx.fillStyle = '#047857';
    ctx.font = '800 24px Montserrat, sans-serif';
    ctx.fillText(isEn ? 'INDIRECT SPEECH SOLUTION ✓' : 'SOLUZIONE IN DISCORSO INDIRETTO ✓', w / 2, 196);
    drawHighlightedTokens(
      ctx,
      isEn
        ? [
            { text: 'Mia exclaims', color: '#0F172A' },
            { text: 'that', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'her', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'dog runs fast.', color: '#0F172A' },
          ]
        : [
            { text: 'Mia esclama', color: '#0F172A' },
            { text: 'che', bg: '#FEF3C7', stroke: '#F59E0B', color: '#B45309' },
            { text: 'il', color: '#0F172A' },
            { text: 'suo', bg: '#D1FAE5', stroke: '#10B981', color: '#065F46' },
            { text: 'cane corre veloce.', color: '#0F172A' },
          ],
      w / 2,
      272,
      42
    );

    // Quick pocket cheat-sheet at bottom!
    const recap = isEn
      ? [
          { t: 'DIRECT:  : « ... »', bg: '#E0F2FE', st: '#0EA5E9', col: '#0369A1' },
          { t: 'BRIDGES:  that • if • to', bg: '#FEF3C7', st: '#F59E0B', col: '#B45309' },
          { t: 'PRONOUNS:  my → his/her', bg: '#DCFCE7', st: '#10B981', col: '#047857' },
        ]
      : [
          { t: 'DIRETTO:  : « ... »', bg: '#E0F2FE', st: '#0EA5E9', col: '#0369A1' },
          { t: 'PONTI:  che • se • di', bg: '#FEF3C7', st: '#F59E0B', col: '#B45309' },
          { t: 'PRONOMI:  mio → suo', bg: '#DCFCE7', st: '#10B981', col: '#047857' },
        ];

    recap.forEach((r, idx) => {
      const bx = 56 + idx * 342;
      drawPill(ctx, bx, 388, 324, 148, 22, r.bg, r.st, 5);
      ctx.fillStyle = r.col;
      ctx.font = '800 21px Montserrat, sans-serif';
      ctx.fillText(r.t, bx + 162, 464);
    });
  }
}

function paintBridgeBadge(canvas, word, borderColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  drawPill(ctx, 18, 18, w - 36, h - 36, 44, '#FFFBEB', borderColor, 10);
  ctx.fillStyle = '#B45309';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 84px Montserrat, sans-serif';
  ctx.fillText(word, w / 2, h / 2 + 4);
}

function paintBubbleSprite(canvas, text, bgColor, borderColor, textColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Cute comic speech bubble + little pointer tail at bottom
  drawPill(ctx, 20, 14, w - 40, h - 54, 34, bgColor, borderColor, 8);
  ctx.beginPath();
  ctx.moveTo(w / 2 - 24, h - 42);
  ctx.lineTo(w / 2, h - 8);
  ctx.lineTo(w / 2 + 24, h - 42);
  ctx.closePath();
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
  // Cover inner stroke seam
  ctx.fillStyle = bgColor;
  ctx.fillRect(w / 2 - 22, h - 48, 44, 12);

  let fontSize = 38;
  ctx.font = `800 ${fontSize}px Montserrat, Inter, sans-serif`;
  while (ctx.measureText(text).width > w - 100 && fontSize > 22) {
    fontSize -= 2;
    ctx.font = `800 ${fontSize}px Montserrat, Inter, sans-serif`;
  }
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, (h - 40) / 2 + 8);
}

function makeMeadowTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 260);
  g.addColorStop(0, '#6EE787');
  g.addColorStop(0.6, '#4ADE80');
  g.addColorStop(1, '#22C55E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Playful soft grass tufts
  for (let i = 0; i < 240; i += 1) {
    const x = hash(i * 3.7) * 512;
    const y = hash(i * 8.1) * 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(21, 128, 61, 0.16)' : 'rgba(187, 247, 208, 0.25)';
    ctx.beginPath();
    ctx.arc(x, y, 4 + hash(i * 2.1) * 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm sandy park path across center
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.ellipse(256, 290, 170, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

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

  // World scenery
  let sunGroup = null;
  let clouds = [];

  // Characters
  let leo = null;
  let mia = null;
  let luna = null;
  let pippo = null;

  // Props
  let iceCreamGroup = null;
  let backpackGroup = null;
  let jacketGroup = null;
  let punctGroup = null;
  let questionMarkGroup = null;

  // Rainbow Bridge + Keystone Word Badge
  let bridgeGroup = null;
  let bridgeBadge = null;
  let bridgeCanvas = null;
  let bridgeTex = null;

  // Hero Storybook Board (cinema safe zone)
  let boardGroup = null;
  let boardCanvas = null;
  let boardTex = null;
  let boardMat = null;

  // Speech bubbles over Leo & Mia
  let leoBubble = null;
  let miaBubble = null;

  // Celebration confetti
  let confettiPieces = [];

  // Deterministic dirty-tracking for CanvasTextures
  let lastSlide = -1;
  let lastLang = '';
  let lastBridgeWord = '';

  function createKidCharacter({ shirtColor, pantsColor, hairColor, hasCap, hasPigtails }) {
    const g = new THREE.Group();

    const skinMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfad2b4, roughness: 0.65 }));
    const shirtMat = tMat(new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.58 }));
    const pantsMat = tMat(new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.72 }));
    const hairMat = tMat(new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.75 }));
    const eyeMat = tMat(new THREE.MeshBasicMaterial({ color: 0x111827 }));
    const whiteMat = tMat(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const cheekMat = tMat(new THREE.MeshBasicMaterial({ color: 0xfb7185 }));
    const shoeMat = tMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }));

    // Rounded cute body
    const torso = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.38, 0.44, 0.92, 18)), shirtMat);
    torso.position.y = 1.12;
    torso.castShadow = true;

    // Legs + cute sneakers
    const legGeo = tGeo(new THREE.CylinderGeometry(0.13, 0.12, 0.62, 12));
    const shoeGeo = tGeo(new THREE.SphereGeometry(0.17, 12, 10));
    const lLeg = new THREE.Mesh(legGeo, pantsMat);
    lLeg.position.set(-0.18, 0.42, 0);
    const rLeg = new THREE.Mesh(legGeo, pantsMat);
    rLeg.position.set(0.18, 0.42, 0);
    const lShoe = new THREE.Mesh(shoeGeo, shoeMat);
    lShoe.scale.set(1, 0.65, 1.35);
    lShoe.position.set(-0.18, 0.11, 0.05);
    const rShoe = new THREE.Mesh(shoeGeo, shoeMat);
    rShoe.scale.set(1, 0.65, 1.35);
    rShoe.position.set(0.18, 0.11, 0.05);

    // Big expressive Pixar-like head
    const headPivot = new THREE.Group();
    headPivot.position.y = 1.98;
    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.46, 22, 20)), skinMat);
    head.castShadow = true;
    headPivot.add(head);

    // Eyes with shiny catchlights + rosy cheeks
    const eyeGeo = tGeo(new THREE.SphereGeometry(0.068, 12, 12));
    const glintGeo = tGeo(new THREE.SphereGeometry(0.025, 8, 8));
    [-0.16, 0.16].forEach((ex) => {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(ex, 0.05, 0.41);
      const glint = new THREE.Mesh(glintGeo, whiteMat);
      glint.position.set(ex + 0.02, 0.075, 0.465);
      const cheek = new THREE.Mesh(tGeo(new THREE.CircleGeometry(0.075, 12)), cheekMat);
      cheek.position.set(ex * 1.45, -0.07, 0.42);
      cheek.rotation.y = ex > 0 ? 0.32 : -0.32;
      headPivot.add(eye, glint, cheek);
    });

    // Cheerful smile arc
    const smile = new THREE.Mesh(
      tGeo(new THREE.TorusGeometry(0.11, 0.022, 8, 16, Math.PI)),
      tMat(new THREE.MeshBasicMaterial({ color: 0x9f1239 }))
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.09, 0.43);
    headPivot.add(smile);

    // Hair cap
    const hair = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.485, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56)), hairMat);
    hair.position.set(0, 0.04, -0.04);
    headPivot.add(hair);

    if (hasCap) {
      const capMat = tMat(new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 }));
      const capDome = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.5, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.46)), capMat);
      capDome.position.set(0, 0.08, 0);
      const brim = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.48, 0.52, 0.06, 20, 1, false, -0.9, 1.8)), capMat);
      brim.position.set(0, 0.14, 0.22);
      brim.rotation.x = 0.18;
      headPivot.add(capDome, brim);
    }

    if (hasPigtails) {
      const bandMat = tMat(new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.4 }));
      const tailGeo = tGeo(new THREE.SphereGeometry(0.22, 14, 12));
      [-0.48, 0.48].forEach((px) => {
        const band = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.12, 0.04, 8, 16)), bandMat);
        band.position.set(px * 0.88, 0.08, -0.08);
        band.rotation.y = Math.PI / 2;
        const tail = new THREE.Mesh(tailGeo, hairMat);
        tail.scale.set(0.95, 1.3, 0.95);
        tail.position.set(px * 1.15, -0.06, -0.1);
        headPivot.add(band, tail);
      });
    }

    // Articulated waving arms
    const armGeo = tGeo(new THREE.CylinderGeometry(0.1, 0.09, 0.62, 12));
    const handGeo = tGeo(new THREE.SphereGeometry(0.11, 12, 12));

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.46, 1.44, 0);
    const lArmM = new THREE.Mesh(armGeo, shirtMat);
    lArmM.position.y = -0.26;
    const lHand = new THREE.Mesh(handGeo, skinMat);
    lHand.position.y = -0.58;
    leftArm.add(lArmM, lHand);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.46, 1.44, 0);
    const rArmM = new THREE.Mesh(armGeo, shirtMat);
    rArmM.position.y = -0.26;
    const rHand = new THREE.Mesh(handGeo, skinMat);
    rHand.position.y = -0.58;
    rightArm.add(rArmM, rHand);

    g.add(torso, lLeg, rLeg, lShoe, rShoe, headPivot, leftArm, rightArm);
    return { group: g, headPivot, leftArm, rightArm };
  }

  function createPuppyLuna() {
    const g = new THREE.Group();
    const furMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.78 }));
    const earMat = tMat(new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.82 }));
    const collarMat = tMat(new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 }));
    const darkMat = tMat(new THREE.MeshBasicMaterial({ color: 0x111827 }));

    const body = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.36, 16, 14)), furMat);
    body.scale.set(0.95, 0.82, 1.45);
    body.position.set(0, 0.46, 0);
    body.castShadow = true;

    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.3, 16, 14)), furMat);
    head.position.set(0, 0.78, 0.42);
    const snout = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.14, 12, 12)), tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 })));
    snout.position.set(0, 0.72, 0.68);
    const nose = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.055, 10, 10)), darkMat);
    nose.position.set(0, 0.77, 0.79);

    [-0.11, 0.11].forEach((ex) => {
      const eye = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.045, 10, 10)), darkMat);
      eye.position.set(ex, 0.84, 0.67);
      g.add(eye);
    });

    // Floppy ears
    const earGeo = tGeo(new THREE.SphereGeometry(0.14, 12, 10));
    [-0.27, 0.27].forEach((ex) => {
      const ear = new THREE.Mesh(earGeo, earMat);
      ear.scale.set(0.55, 1.45, 0.85);
      ear.position.set(ex, 0.72, 0.36);
      ear.rotation.z = ex > 0 ? -0.25 : 0.25;
      g.add(ear);
    });

    const collar = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.24, 0.05, 8, 18)), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.58, 0.26);

    // 4 cute paws
    const pawGeo = tGeo(new THREE.CylinderGeometry(0.08, 0.07, 0.34, 10));
    [[-0.18, 0.26], [0.18, 0.26], [-0.18, -0.26], [0.18, -0.26]].forEach(([px, pz]) => {
      const paw = new THREE.Mesh(pawGeo, furMat);
      paw.position.set(px, 0.17, pz);
      g.add(paw);
    });

    // Wagging tail pivot!
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.56, -0.46);
    const tail = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.045, 0.07, 0.38, 10)), earMat);
    tail.position.set(0, 0.16, -0.06);
    tail.rotation.x = -0.55;
    tailPivot.add(tail);

    g.add(body, head, snout, nose, collar, tailPivot);
    return { group: g, tailPivot };
  }

  function createParrotPippo() {
    const g = new THREE.Group();
    const blueMat = tMat(new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.45 }));
    const goldMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.45 }));
    const redMat = tMat(new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 }));
    const darkMat = tMat(new THREE.MeshBasicMaterial({ color: 0x111827 }));

    const body = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.32, 16, 14)), blueMat);
    body.scale.set(0.85, 0.9, 1.25);
    const belly = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.25, 14, 12)), goldMat);
    belly.position.set(0, -0.08, 0.12);
    const head = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.24, 16, 14)), blueMat);
    head.position.set(0, 0.26, 0.24);
    const beak = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.09, 0.24, 12)), goldMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.23, 0.48);
    const crest = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.08, 0.24, 8)), redMat);
    crest.position.set(0, 0.5, 0.2);
    crest.rotation.x = -0.3;

    [-0.14, 0.14].forEach((ex) => {
      const eye = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.042, 10, 10)), darkMat);
      eye.position.set(ex, 0.3, 0.4);
      g.add(eye);
    });

    // Flapping wings!
    const wingGeo = tGeo(new THREE.BoxGeometry(0.62, 0.06, 0.32));
    const leftWing = new THREE.Group();
    leftWing.position.set(-0.24, 0.08, 0);
    const lW = new THREE.Mesh(wingGeo, blueMat);
    lW.position.x = -0.3;
    leftWing.add(lW);

    const rightWing = new THREE.Group();
    rightWing.position.set(0.24, 0.08, 0);
    const rW = new THREE.Mesh(wingGeo, blueMat);
    rW.position.x = 0.3;
    rightWing.add(rW);

    const tail = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.12, 0.46, 10)), redMat);
    tail.rotation.x = -Math.PI / 2 - 0.2;
    tail.position.set(0, -0.05, -0.5);

    g.add(body, belly, head, beak, crest, leftWing, rightWing, tail);
    return { group: g, leftWing, rightWing };
  }

  function createStorybookTree(x, y, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    const trunk = new THREE.Mesh(
      tGeo(new THREE.CylinderGeometry(0.24, 0.36, 2.4, 12)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.88 }))
    );
    trunk.position.y = 1.2;
    trunk.castShadow = true;

    const leafMat1 = tMat(new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 }));
    const leafMat2 = tMat(new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.72 }));
    const c1 = new THREE.Mesh(tGeo(new THREE.SphereGeometry(1.35, 16, 14)), leafMat1);
    c1.position.set(0, 2.9, 0);
    c1.castShadow = true;
    const c2 = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.95, 14, 12)), leafMat2);
    c2.position.set(0.75, 2.6, 0.4);
    const c3 = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.9, 14, 12)), leafMat2);
    c3.position.set(-0.7, 2.7, -0.2);

    g.add(trunk, c1, c2, c3);
    return g;
  }

  function createBubbleSprite(THREEInstance, text, bgColor, borderColor, textColor, scaleX = 4.8) {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 176;
    paintBubbleSprite(canvas, text, bgColor, borderColor, textColor);
    const texture = tTex(new THREEInstance.CanvasTexture(canvas));
    texture.colorSpace = THREEInstance.SRGBColorSpace;
    const material = tMat(new THREEInstance.SpriteMaterial({ map: texture, transparent: true, depthTest: false, opacity: 0 }));
    const sprite = new THREEInstance.Sprite(material);
    sprite.scale.set(scaleX, scaleX * (176 / 640), 1);
    return { sprite, canvas, texture, material };
  }

  function buildProps() {
    // 1. Strawberry & Vanilla 3D Ice Cream Cone (Ch 1-3)
    iceCreamGroup = new THREE.Group();
    iceCreamGroup.position.set(-3.1, 3.1, 3.2);
    const cone = new THREE.Mesh(
      tGeo(new THREE.ConeGeometry(0.36, 0.95, 16)),
      tMat(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.75 }))
    );
    cone.rotation.x = Math.PI;
    cone.position.y = -0.35;
    const scoop1 = new THREE.Mesh(
      tGeo(new THREE.SphereGeometry(0.36, 18, 16)),
      tMat(new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 }))
    );
    scoop1.position.set(0, 0.22, 0);
    const scoop2 = new THREE.Mesh(
      tGeo(new THREE.SphereGeometry(0.3, 18, 16)),
      tMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.42 }))
    );
    scoop2.position.set(0.05, 0.58, 0);
    const cherry = new THREE.Mesh(
      tGeo(new THREE.SphereGeometry(0.1, 12, 12)),
      tMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.25 }))
    );
    cherry.position.set(0.05, 0.88, 0);
    iceCreamGroup.add(cone, scoop1, scoop2, cherry);
    root.add(iceCreamGroup);

    // 2. Red School Backpack (Ch 4: "Il mio zaino è rosso!")
    backpackGroup = new THREE.Group();
    backpackGroup.position.set(3.2, 2.55, 3.4);
    const redPackMat = tMat(new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 }));
    const zipMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.35, metalness: 0.4 }));
    const packBody = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.86, 1.05, 0.44)), redPackMat);
    const packTop = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.43, 0.43, 0.44, 16)), redPackMat);
    packTop.rotation.x = Math.PI / 2;
    packTop.position.y = 0.48;
    const pocket = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.64, 0.44, 0.16)), tMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 })));
    pocket.position.set(0, -0.22, 0.26);
    const zipper = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.56, 0.06, 0.18)), zipMat);
    zipper.position.set(0, -0.02, 0.27);
    const handle = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.16, 0.045, 8, 16, Math.PI)), zipMat);
    handle.position.set(0, 0.9, 0);
    backpackGroup.add(packBody, packTop, pocket, zipper, handle);
    root.add(backpackGroup);

    // 3. Cute Blue Jacket Prop (Ch 5: "Metti la giacca!")
    jacketGroup = new THREE.Group();
    jacketGroup.position.set(0, 2.75, 4.0);
    const blueCoatMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.6 }));
    const cuffMat = tMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.5 }));
    const coatTorso = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.95, 1.05, 0.36)), blueCoatMat);
    const lSleeve = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.16, 0.14, 0.82, 12)), blueCoatMat);
    lSleeve.position.set(-0.66, -0.02, 0);
    lSleeve.rotation.z = -0.35;
    const rSleeve = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.16, 0.14, 0.82, 12)), blueCoatMat);
    rSleeve.position.set(0.66, -0.02, 0);
    rSleeve.rotation.z = 0.35;
    const zipLine = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.08, 1.02, 0.39)), cuffMat);
    jacketGroup.add(coatTorso, lSleeve, rSleeve, zipLine);
    root.add(jacketGroup);

    // 4. Giant 3D Glowing Punctuation Marks (: and « ») for Ch 2!
    punctGroup = new THREE.Group();
    const pinkMat = tMat(new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xbe185d, emissiveIntensity: 0.35, roughness: 0.3 }));
    const goldMat = tMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.35, roughness: 0.3 }));

    // Giant Colon (left side of board)
    const dot1 = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.32, 18, 16)), pinkMat);
    dot1.position.set(-5.6, 6.75, 2.2);
    const dot2 = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.32, 18, 16)), pinkMat);
    dot2.position.set(-5.6, 5.75, 2.2);

    // Giant Closing Guillemets » (right side of board)
    const barGeo = tGeo(new THREE.BoxGeometry(0.62, 0.18, 0.22));
    [0, 0.42].forEach((ox) => {
      const topBar = new THREE.Mesh(barGeo, goldMat);
      topBar.position.set(5.45 + ox, 6.45, 2.2);
      topBar.rotation.z = -0.58;
      const botBar = new THREE.Mesh(barGeo, goldMat);
      botBar.position.set(5.45 + ox, 6.08, 2.2);
      botBar.rotation.z = 0.58;
      punctGroup.add(topBar, botBar);
    });
    punctGroup.add(dot1, dot2);
    root.add(punctGroup);

    // 5. Giant 3D Bouncing Question Mark (?) for Ch 5a
    questionMarkGroup = new THREE.Group();
    questionMarkGroup.position.set(-5.6, 6.2, 2.3);
    const qHook = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.42, 0.14, 12, 24, Math.PI * 1.35)), pinkMat);
    qHook.position.set(0, 0.35, 0);
    qHook.rotation.z = -0.35;
    const qStem = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.45, 12)), pinkMat);
    qStem.position.set(0, -0.22, 0);
    const qDot = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.17, 14, 14)), pinkMat);
    qDot.position.set(0, -0.74, 0);
    questionMarkGroup.add(qHook, qStem, qDot);
    root.add(questionMarkGroup);
  }

  function buildRainbowBridge() {
    bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(0, 1.0, 0.2);

    const rainbowCols = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8];
    rainbowCols.forEach((col, i) => {
      const r = 4.65 - i * 0.18;
      const arc = new THREE.Mesh(
        tGeo(new THREE.TorusGeometry(r, 0.095, 12, 48, Math.PI)),
        tMat(new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.22, roughness: 0.35 }))
      );
      bridgeGroup.add(arc);
    });

    // Keystone glowing word badge ("CHE" / "SE" / "DI")
    bridgeCanvas = document.createElement('canvas');
    bridgeCanvas.width = 360;
    bridgeCanvas.height = 180;
    bridgeTex = tTex(new THREE.CanvasTexture(bridgeCanvas));
    bridgeTex.colorSpace = THREE.SRGBColorSpace;
    const bMat = tMat(new THREE.SpriteMaterial({ map: bridgeTex, transparent: true, depthTest: false, opacity: 1 }));
    bridgeBadge = new THREE.Sprite(bMat);
    bridgeBadge.scale.set(2.5, 1.25, 1);
    bridgeBadge.position.set(0, 2.7, 0.55);
    bridgeGroup.add(bridgeBadge);

    root.add(bridgeGroup);
  }

  function buildStoryBoard() {
    boardGroup = new THREE.Group();
    boardGroup.position.set(0, 6.95, 2.0);

    boardCanvas = document.createElement('canvas');
    boardCanvas.width = 1120;
    boardCanvas.height = 624;
    boardTex = tTex(new THREE.CanvasTexture(boardCanvas));
    boardTex.colorSpace = THREE.SRGBColorSpace;
    boardTex.anisotropy = maxAniso;
    boardMat = tMat(
      new THREE.MeshBasicMaterial({
        map: boardTex,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
      })
    );
    const plane = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(8.0, 4.46)), boardMat);
    boardGroup.add(plane);
    root.add(boardGroup);
  }

  function refreshCanvases(slideIdx, lang, bridgeWord) {
    const isEn = lang === 'en';
    if (slideIdx !== lastSlide || lang !== lastLang) {
      drawStoryBoardCanvas(boardCanvas, slideIdx, lang);
      boardTex.needsUpdate = true;

      // Update character speech bubbles to match current chapter & language
      if (slideIdx <= 1) {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? '«I want an ice cream!»' : '«Voglio un gelato!»',
          '#FFFFFF',
          '#0EA5E9',
          '#0F172A'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? '«Me too, strawberry!»' : '«Anch’io, alla fragola!»',
          '#FFFBEB',
          '#F59E0B',
          '#78350F'
        );
      } else if (slideIdx === 2) {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? '«I want an ice cream!»' : '«Voglio un gelato!»',
          '#FFFFFF',
          '#0EA5E9',
          '#0F172A'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? 'Leo says that he wants ice cream!' : 'Leo dice che vuole un gelato!',
          '#ECFDF5',
          '#10B981',
          '#065F46'
        );
      } else if (slideIdx === 3) {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? 'Mia says that her bag is red!' : 'Mia dice che il suo zaino è rosso!',
          '#ECFDF5',
          '#10B981',
          '#065F46'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? '«My backpack is red!»' : '«Il mio zaino è rosso!»',
          '#FFFFFF',
          '#8B5CF6',
          '#4C1D95'
        );
      } else if (slideIdx === 4) {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? '«Are you coming to the park?»' : '«Vieni al parco?»',
          '#FFFFFF',
          '#06B6D4',
          '#0E7490'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? 'Leo asks if I am coming!' : 'Leo chiede se vengo al parco!',
          '#ECFDF5',
          '#10B981',
          '#065F46'
        );
      } else if (slideIdx === 5) {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? 'Mom told me to put on my jacket!' : 'La mamma mi ha detto di mettere la giacca!',
          '#ECFDF5',
          '#10B981',
          '#065F46'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? '«Put on your jacket!»' : '«Metti la giacca!»',
          '#FFF7ED',
          '#F97316',
          '#9A3412'
        );
      } else {
        paintBubbleSprite(
          leoBubble.canvas,
          isEn ? 'Mia exclaims that her dog runs fast!' : 'Mia esclama che il suo cane corre veloce!',
          '#ECFDF5',
          '#10B981',
          '#065F46'
        );
        paintBubbleSprite(
          miaBubble.canvas,
          isEn ? '«My dog runs fast!»' : '«Il mio cane corre veloce!»',
          '#FFFFFF',
          '#EC4899',
          '#9D174D'
        );
      }
      leoBubble.texture.needsUpdate = true;
      miaBubble.texture.needsUpdate = true;
    }

    if (bridgeWord !== lastBridgeWord || lang !== lastLang) {
      const col = bridgeWord === 'SE' || bridgeWord === 'IF' ? '#06B6D4' : bridgeWord === 'DI' || bridgeWord === 'TO' ? '#F97316' : '#F59E0B';
      paintBridgeBadge(bridgeCanvas, bridgeWord, col);
      bridgeTex.needsUpdate = true;
    }

    lastSlide = slideIdx;
    lastLang = lang;
    lastBridgeWord = bridgeWord;
  }

  function init() {
    // Cheerful bright sunny sky!
    scene.background = new THREE.Color(0x66c4ff);
    scene.fog = new THREE.FogExp2(0x9bd8ff, 0.0068);

    const hemi = new THREE.HemisphereLight(0xfffbeb, 0x4ade80, 1.15);
    const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.9);
    sunLight.position.set(16, 26, 18);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -18;
    sunLight.shadow.camera.right = 18;
    sunLight.shadow.camera.top = 18;
    sunLight.shadow.camera.bottom = -18;
    sunLight.shadow.bias = -0.0005;
    root.add(hemi, sunLight);

    // Raised bright green park knoll (keeps Leo, Mia & Luna safely above subtitles!)
    const meadowTex = tTex(makeMeadowTexture(THREE));
    const meadowMat = tMat(new THREE.MeshStandardMaterial({ map: meadowTex, roughness: 0.92 }));
    const knoll = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(16, 19, 2.0, 48)), meadowMat);
    knoll.position.set(0, 0.0, 1.5);
    knoll.receiveShadow = true;
    root.add(knoll);

    // Outer lush meadow floor
    const outerGrass = new THREE.Mesh(
      tGeo(new THREE.CircleGeometry(75, 48)),
      tMat(new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.95 }))
    );
    outerGrass.rotation.x = -Math.PI / 2;
    outerGrass.position.y = -0.95;
    root.add(outerGrass);

    // Soft rolling background storybook hills
    const hillMat = tMat(new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.92 }));
    [[-16, -2.2, -16, 12, 5.5], [14, -2.0, -18, 14, 6.2], [0, -2.6, -22, 18, 5.8]].forEach(([hx, hy, hz, hr, hh]) => {
      const hill = new THREE.Mesh(tGeo(new THREE.SphereGeometry(hr, 24, 16)), hillMat);
      hill.scale.set(1.2, hh / hr, 0.8);
      hill.position.set(hx, hy, hz);
      root.add(hill);
    });

    // Cheerful rotating Golden Sun in the upper-right sky
    sunGroup = new THREE.Group();
    sunGroup.position.set(14.5, 13.5, -20);
    const sunMat = tMat(new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    const sunCore = new THREE.Mesh(tGeo(new THREE.SphereGeometry(2.1, 24, 24)), sunMat);
    sunGroup.add(sunCore);
    const rayGeo = tGeo(new THREE.ConeGeometry(0.42, 1.45, 8));
    const rayMat = tMat(new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2;
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.position.set(Math.cos(a) * 2.9, Math.sin(a) * 2.9, 0);
      ray.rotation.z = a - Math.PI / 2;
      sunGroup.add(ray);
    }
    root.add(sunGroup);

    // Fluffy floating 3D White Clouds
    const cloudMat = tMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }));
    const puffGeo = tGeo(new THREE.SphereGeometry(1, 14, 12));
    [
      [-14, 12.2, -14, 1.3],
      [-4, 13.4, -18, 1.5],
      [7, 12.6, -15, 1.2],
      [16, 11.4, -12, 1.1],
      [-18, 10.6, -9, 1.0],
    ].forEach(([cx, cy, cz, s], idx) => {
      const cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      cg.scale.setScalar(s);
      [[-0.9, 0, 0, 0.85], [0, 0.35, 0, 1.15], [0.95, 0.05, 0, 0.88], [0.2, -0.1, 0.45, 0.78]].forEach(([px, py, pz, pr]) => {
        const p = new THREE.Mesh(puffGeo, cloudMat);
        p.position.set(px, py, pz);
        p.scale.setScalar(pr);
        cg.add(p);
      });
      root.add(cg);
      clouds.push({ group: cg, baseX: cx, speed: 0.25 + (idx % 3) * 0.12 });
    });

    // Storybook Lollipop Trees framing the park
    root.add(createStorybookTree(-11.2, 1.0, -3.5, 1.15));
    root.add(createStorybookTree(11.4, 1.0, -3.0, 1.2));
    root.add(createStorybookTree(-8.6, 1.0, -8.5, 1.0));
    root.add(createStorybookTree(8.8, 1.0, -8.8, 1.05));

    // Colorful meadow daisies & flowers
    const flowerCols = [0xfef08a, 0xf472b6, 0x38bdf8, 0xfb923c, 0xc084fc];
    const petalGeo = tGeo(new THREE.SphereGeometry(0.14, 10, 8));
    for (let i = 0; i < 24; i += 1) {
      const ang = (i / 24) * Math.PI * 2;
      const rad = 6.2 + hash(i * 4.7) * 5.8;
      const f = new THREE.Mesh(
        petalGeo,
        tMat(new THREE.MeshStandardMaterial({ color: flowerCols[i % flowerCols.length], roughness: 0.5 }))
      );
      f.scale.set(1.2, 0.5, 1.2);
      f.position.set(Math.cos(ang) * rad, 1.08, 1.5 + Math.sin(ang) * rad * 0.75);
      root.add(f);
    }

    // Characters standing on the sunny park knoll (y = 1.0!)
    leo = createKidCharacter({ shirtColor: 0x0ea5e9, pantsColor: 0x1d4ed8, hairColor: 0x451a03, hasCap: true, hasPigtails: false });
    leo.group.position.set(-5.0, 1.0, 2.8);
    leo.group.rotation.y = 0.42;
    root.add(leo.group);

    mia = createKidCharacter({ shirtColor: 0xfacc15, pantsColor: 0xec4899, hairColor: 0xd97706, hasCap: false, hasPigtails: true });
    mia.group.position.set(5.0, 1.0, 2.8);
    mia.group.rotation.y = -0.42;
    root.add(mia.group);

    luna = createPuppyLuna();
    luna.group.position.set(2.4, 1.0, 4.4);
    luna.group.rotation.y = -0.35;
    root.add(luna.group);

    pippo = createParrotPippo();
    pippo.group.position.set(-4.2, 4.2, 2.2);
    root.add(pippo.group);

    // Character comic speech bubbles (framed outside central board with zero overlap)
    leoBubble = createBubbleSprite(THREE, '«Voglio un gelato!»', '#FFFFFF', '#0EA5E9', '#0F172A', 4.0);
    leoBubble.sprite.position.set(-6.15, 4.15, 3.0);
    root.add(leoBubble.sprite);

    miaBubble = createBubbleSprite(THREE, '«Anch’io!»', '#FFFBEB', '#F59E0B', '#78350F', 4.0);
    miaBubble.sprite.position.set(6.15, 4.15, 3.0);
    root.add(miaBubble.sprite);

    // Props, Rainbow Bridge, Hero Storybook Board
    buildProps();
    buildRainbowBridge();
    buildStoryBoard();

    // Celebration Rainbow Confetti (Ch 6 Finale!)
    const confGeo = tGeo(new THREE.PlaneGeometry(0.26, 0.16));
    const confCols = [0xef4444, 0xf59e0b, 0x22c55e, 0x38bdf8, 0xa855f7, 0xec4899];
    for (let i = 0; i < 84; i += 1) {
      const mat = tMat(new THREE.MeshBasicMaterial({ color: confCols[i % confCols.length], side: THREE.DoubleSide, transparent: true, opacity: 0 }));
      const m = new THREE.Mesh(confGeo, mat);
      root.add(m);
      confettiPieces.push({
        mesh: m,
        mat,
        bx: (hash(i * 3.1) - 0.5) * 16,
        by: 4 + hash(i * 5.7) * 9,
        bz: -1 + hash(i * 7.3) * 8,
        fall: 1.6 + hash(i * 9.1) * 2.2,
        spin: 3 + hash(i * 11.3) * 5,
      });
    }

    refreshCanvases(0, 'it', 'CHE');
    scene.add(root);
  }

  function update(timeSec, _dt, state = {}) {
    const lang = state.lang === 'en' ? 'en' : 'it';
    const isEn = lang === 'en';

    // 1. Determine current storybook board slide & bridge word
    let slideIdx = 0;
    if (timeSec >= 104.0) slideIdx = 7; // Challenge Solution!
    else if (timeSec >= 94.0) slideIdx = 6; // Challenge Prompt!
    else if (timeSec >= 83.2) slideIdx = 5; // Commands ("di")
    else if (timeSec >= 73.0) slideIdx = 4; // Questions ("se")
    else if (timeSec >= 54.0) slideIdx = 3; // Pronouns ("mio -> suo")
    else if (timeSec >= 35.0) slideIdx = 2; // Magic Bridge ("che")
    else if (timeSec >= 17.0) slideIdx = 1; // Direct Speech (: « »)

    let bridgeWord = isEn ? 'THAT' : 'CHE';
    if (slideIdx === 4) bridgeWord = isEn ? 'IF' : 'SE';
    else if (slideIdx === 5) bridgeWord = isEn ? 'TO' : 'DI';

    refreshCanvases(slideIdx, lang, bridgeWord);

    // 2. Cheerful Sun & Floating Clouds
    if (sunGroup) {
      sunGroup.rotation.z = timeSec * 0.28;
    }
    clouds.forEach((c) => {
      c.group.position.x = c.baseX + Math.sin(timeSec * 0.14 * c.speed) * 2.4;
    });

    // 3. Expressive Bouncy Characters (Leo, Mia, Luna, Pippo!)
    const celebrate = timeSec >= 104.0;
    const hopLeo = celebrate ? Math.abs(Math.sin(timeSec * 6.5)) * 0.62 : Math.abs(Math.sin(timeSec * 2.4)) * 0.08;
    const hopMia = celebrate ? Math.abs(Math.sin(timeSec * 6.5 + 0.8)) * 0.62 : Math.abs(Math.sin(timeSec * 2.4 + 1.1)) * 0.08;

    if (leo) {
      leo.group.position.y = 1.0 + hopLeo;
      const leoTalking = (timeSec >= 8 && timeSec < 35) || (timeSec >= 73 && timeSec < 83) || celebrate;
      leo.rightArm.rotation.z = leoTalking ? 2.25 + Math.sin(timeSec * 7.5) * 0.35 : 0.25 + Math.sin(timeSec * 2.0) * 0.08;
      leo.leftArm.rotation.z = celebrate ? -2.2 - Math.sin(timeSec * 7.5) * 0.3 : -0.2;
      leo.headPivot.rotation.z = Math.sin(timeSec * 2.2) * 0.06;
    }

    if (mia) {
      mia.group.position.y = 1.0 + hopMia;
      const miaTalking = (timeSec >= 54 && timeSec < 73) || (timeSec >= 94) || celebrate;
      mia.leftArm.rotation.z = miaTalking ? -2.25 - Math.sin(timeSec * 7.2) * 0.35 : -0.25 - Math.sin(timeSec * 2.0) * 0.08;
      mia.rightArm.rotation.z = celebrate ? 2.2 + Math.sin(timeSec * 7.2) * 0.3 : 0.2;
      mia.headPivot.rotation.z = Math.cos(timeSec * 2.1) * 0.06;
    }

    // Puppy Luna wags tail constantly & runs happily in Ch 6 ("Il mio cane corre veloce!")
    if (luna) {
      luna.tailPivot.rotation.z = Math.sin(timeSec * 16.0) * 0.55;
      if (timeSec >= 94.0) {
        const runAng = (timeSec - 94.0) * 2.1;
        luna.group.position.set(Math.sin(runAng) * 3.1, 1.0 + Math.abs(Math.sin(timeSec * 11)) * 0.28, 3.8 + Math.cos(runAng) * 1.2);
        luna.group.rotation.y = Math.atan2(Math.cos(runAng) * 3.1, -Math.sin(runAng) * 1.2);
      } else {
        luna.group.position.set(2.4, 1.0 + Math.abs(Math.sin(timeSec * 4.2)) * 0.06, 4.3);
        luna.group.rotation.y = -0.35 + Math.sin(timeSec * 1.6) * 0.14;
      }
    }

    // Parrot Pippo flies across the Rainbow Bridge during Indirect Speech transformations!
    if (pippo) {
      const flap = Math.sin(timeSec * 15.0) * 0.72;
      pippo.leftWing.rotation.z = flap;
      pippo.rightWing.rotation.z = -flap;

      let px = -3.4;
      let py = 4.45 + Math.sin(timeSec * 3.0) * 0.2;
      let pz = 2.6;
      let rotY = 0.6;

      if (timeSec >= 35.5 && timeSec < 54.0) {
        const u = clamp01((timeSec - 36.2) / 5.5);
        px = lerp(-4.2, 4.2, easeOutCubic(u));
        py = 3.6 + Math.sin(u * Math.PI) * 1.8;
        pz = 1.6;
        rotY = u < 0.95 ? Math.PI / 2 : -0.6;
      } else if (timeSec >= 54.0 && timeSec < 73.0) {
        const u = clamp01((timeSec - 63.5) / 4.2);
        px = lerp(4.2, -4.2, easeOutCubic(u));
        py = 3.6 + Math.sin(u * Math.PI) * 1.6;
        pz = 1.6;
        rotY = u < 0.95 ? -Math.PI / 2 : 0.6;
      } else if (timeSec >= 73.0 && timeSec < 94.0) {
        const u = clamp01((timeSec - 75.0) / 4.5);
        px = lerp(-4.2, 4.2, easeOutCubic(u));
        py = 3.6 + Math.sin(u * Math.PI) * 1.6;
        pz = 1.6;
        rotY = u < 0.95 ? Math.PI / 2 : -0.6;
      } else if (timeSec >= 94.0) {
        px = Math.sin(timeSec * 1.4) * 3.6;
        py = 4.1 + Math.cos(timeSec * 2.8) * 0.35;
        pz = 1.8;
        rotY = Math.cos(timeSec * 1.4) > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      pippo.group.position.set(px, py, pz);
      pippo.group.rotation.y = rotY;
    }

    // 4. Rainbow Bridge visibility (rises gracefully when Indirect Speech begins at Ch 3!)
    const bridgeW = smoothWindow(timeSec, 35.0, 36.8, 114, 120);
    if (bridgeGroup) {
      bridgeGroup.visible = bridgeW > 0.01;
      const sc = easeOutBack(bridgeW);
      bridgeGroup.scale.set(sc, sc, 1);
    }

    // 5. Story Props Pop-in Animations
    if (iceCreamGroup) {
      const w = smoothWindow(timeSec, 9.0, 10.2, 52.8, 54.0);
      iceCreamGroup.visible = w > 0.01;
      iceCreamGroup.scale.setScalar(easeOutBack(w) * 1.15);
      iceCreamGroup.rotation.y = timeSec * 1.6;
      iceCreamGroup.position.y = 2.95 + Math.sin(timeSec * 2.8) * 0.16;
    }

    if (backpackGroup) {
      const w = smoothWindow(timeSec, 54.2, 55.4, 72.0, 73.2);
      backpackGroup.visible = w > 0.01;
      backpackGroup.scale.setScalar(easeOutBack(w) * 1.1);
      backpackGroup.rotation.y = Math.sin(timeSec * 1.8) * 0.38;
      backpackGroup.position.y = 2.6 + Math.sin(timeSec * 2.6) * 0.14;
    }

    if (jacketGroup) {
      const w = smoothWindow(timeSec, 83.2, 84.4, 93.0, 94.0);
      jacketGroup.visible = w > 0.01;
      jacketGroup.scale.setScalar(easeOutBack(w) * 1.05);
      jacketGroup.rotation.y = Math.sin(timeSec * 2.0) * 0.35;
      jacketGroup.position.y = 2.75 + Math.sin(timeSec * 2.5) * 0.14;
    }

    if (punctGroup) {
      const w = smoothWindow(timeSec, 17.2, 18.6, 34.4, 36.0);
      punctGroup.visible = w > 0.01;
      punctGroup.scale.setScalar(easeOutBack(w));
      punctGroup.position.y = Math.sin(timeSec * 3.0) * 0.14;
    }

    if (questionMarkGroup) {
      const w = smoothWindow(timeSec, 73.2, 74.4, 82.0, 83.2);
      questionMarkGroup.visible = w > 0.01;
      questionMarkGroup.scale.setScalar(easeOutBack(w));
      questionMarkGroup.rotation.y = Math.sin(timeSec * 2.5) * 0.35;
      questionMarkGroup.position.y = 6.2 + Math.sin(timeSec * 3.6) * 0.18;
    }

    // 6. Hero Storybook Board subtle lively float (leaves Rainbow Bridge badge visible below!)
    if (boardGroup) {
      boardGroup.position.y = 6.95 + Math.sin(timeSec * 1.5) * 0.06;
    }

    // 7. Character Speech Bubbles (show cleanly during dialogues, hide when board is solo)
    if (leoBubble && miaBubble) {
      leoBubble.material.opacity = Math.max(
        smoothWindow(timeSec, 9.2, 10.2, 16.4, 17.2),
        smoothWindow(timeSec, 44.5, 45.6, 53.0, 53.9),
        smoothWindow(timeSec, 74.0, 75.2, 82.2, 83.0),
        smoothWindow(timeSec, 104.5, 105.6, 113.0, 114.2)
      );
      miaBubble.material.opacity = Math.max(
        smoothWindow(timeSec, 11.2, 12.2, 16.4, 17.2),
        smoothWindow(timeSec, 46.2, 47.4, 53.0, 53.9),
        smoothWindow(timeSec, 56.5, 57.6, 72.0, 73.0),
        smoothWindow(timeSec, 95.0, 96.2, 103.5, 104.4)
      );
    }

    // 8. Celebration Rainbow Confetti Burst (t >= 104.0s!)
    const confW = smoothWindow(timeSec, 104.0, 104.8, 113.2, 114.5);
    confettiPieces.forEach((c) => {
      c.mat.opacity = confW * 0.92;
      if (confW > 0.01) {
        const dt = timeSec - 104.0;
        const y = ((c.by - dt * c.fall) % 11 + 11) % 11 + 1.5;
        c.mesh.position.set(c.bx + Math.sin(timeSec * 2.2 + c.spin) * 0.55, y, c.bz);
        c.mesh.rotation.set(timeSec * c.spin, timeSec * c.spin * 0.7, 0);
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
