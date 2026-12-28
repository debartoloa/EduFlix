export const manifest = {
  id: 'eruzione-pompei',
  title: "L'Eruzione del Vesuvio (Pompei, 79 d.C.)",
  titleEn: 'The Eruption of Vesuvius (Pompeii, 79 AD)',
  durationSec: 90,
  chapters: [
    { id: 'quiete', startSec: 0, title: 'Pompei, 79 d.C.', titleEn: 'Pompeii, 79 AD' },
    { id: 'magma', startSec: 16, title: 'Segnali Precursori', titleEn: 'Precursor Signs' },
    { id: 'pliniana', startSec: 31, title: 'Fase Pliniana', titleEn: 'Plinian Phase' },
    { id: 'lapilli', startSec: 48, title: 'Pioggia di Lapilli', titleEn: 'Pumice Fallout' },
    { id: 'piroclastico', startSec: 64, title: 'Flusso Piroclastico', titleEn: 'Pyroclastic Surge' },
    { id: 'memoria', startSec: 79, title: 'La Memoria', titleEn: 'Frozen in Time' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 7.4,
      it: 'Autunno del 79 dopo Cristo. Pompei è una città romana fiorente, viva e animata ai piedi del Vesuvio.',
      en: 'Autumn, 79 AD. Pompeii is a thriving, bustling Roman city at the foot of Mount Vesuvius.',
    },
    {
      startSec: 7.8,
      endSec: 15.6,
      it: 'Tra il Foro, i templi e le botteghe, gli abitanti non sanno che la montagna verde è in realtà un vulcano quiescente.',
      en: 'Among the Forum, temples, and shops, citizens do not realize the green mountain is a dormant volcano.',
    },
    {
      startSec: 16.2,
      endSec: 23.4,
      it: 'In profondità la camera magmatica si pressurizza: gas intrappolati e terremoti scuotono il suolo e mettono in allarme la folla.',
      en: 'Deep underground the magma chamber builds pressure: trapped gases and tremors shake the ground and alarm the crowd.',
    },
    {
      startSec: 23.8,
      endSec: 30.6,
      it: 'I cittadini si fermano e alzano lo sguardo verso la cima, mentre i primi sbuffi di vapore rompono la quiete.',
      en: 'Citizens stop and look up at the summit as the first plumes of steam shatter the calm.',
    },
    {
      startSec: 31.2,
      endSec: 39.2,
      it: "All'improvviso esplode la fase pliniana: una colonna di cenere e gas schizza fino a trenta chilometri di altezza.",
      en: 'Suddenly the Plinian phase erupts: a column of ash and gas blasts thirty kilometers into the sky.',
    },
    {
      startSec: 39.6,
      endSec: 47.6,
      it: "Plinio il Giovane la descrisse simile a un pino mediterraneo; all'interno scoppiano fulmini vulcanici e la folla fugge in preda al panico.",
      en: 'Pliny the Younger compared it to a Mediterranean pine tree; volcanic lightning cracks inside as crowds flee in panic.',
    },
    {
      startSec: 48.2,
      endSec: 55.6,
      it: 'La pressione oscura il cielo e scatena una pioggia incessante di pomice e lapilli incandescenti sui tetti della città.',
      en: 'The plume blots out the sun and unleashes a relentless hail of pumice and glowing lapilli over the rooftops.',
    },
    {
      startSec: 56.0,
      endSec: 63.6,
      it: 'Molti cercano riparo sotto i portici del Foro, mentre il peso dei detriti fa crollare travi e solai.',
      en: 'Many rush beneath the Forum porticoes for shelter as accumulating debris crushes roofs and beams.',
    },
    {
      startSec: 64.2,
      endSec: 71.4,
      it: "All'alba la colonna collassa: si genera il devastante flusso piroclastico, una nube ardente a centinaia di gradi.",
      en: 'At dawn the column collapses, unleashing a devastating pyroclastic surge hundreds of degrees hot.',
    },
    {
      startSec: 71.8,
      endSec: 78.6,
      it: 'Corre lungo i fianchi del Vesuvio a oltre cento chilometri orari, avvolgendo Pompei in pochi istanti.',
      en: 'It races down the slopes of Vesuvius at over 100 km/h, engulfing Pompeii within moments.',
    },
    {
      startSec: 79.2,
      endSec: 84.4,
      it: 'La cenere vulcanica sigilla strade, templi e vite, trasformando la tragedia in una fotografia unica della storia romana.',
      en: 'Volcanic ash seals streets, temples, and lives, turning tragedy into a timeless snapshot of Roman history.',
    },
    {
      startSec: 84.8,
      endSec: 89.6,
      it: 'Metti in pausa o muoviti liberamente in 3D per osservare il Foro, i cittadini e il cratere da ogni angolazione.',
      en: 'Pause or orbit freely in 3D to inspect the Forum, citizens, and crater from every angle.',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.38 },
    { atSec: 16.0, type: 'nuclear_lock', gain: 0.55 },
    { atSec: 21.5, type: 'pulse', gain: 0.5 },
    { atSec: 31.0, type: 'nuclear_lock', gain: 0.85 },
    { atSec: 31.3, type: 'whoosh', duration: 1.6, gain: 0.78 },
    { atSec: 39.8, type: 'photon_emit', gain: 0.55 },
    { atSec: 44.5, type: 'photon_emit', gain: 0.45 },
    { atSec: 48.0, type: 'transition', gain: 0.55 },
    { atSec: 53.0, type: 'whoosh', duration: 1.1, gain: 0.52 },
    { atSec: 64.0, type: 'nuclear_lock', gain: 0.88 },
    { atSec: 64.4, type: 'whoosh', duration: 2.2, gain: 0.85 },
    { atSec: 79.0, type: 'orbit_hum', gain: 0.48 },
    { atSec: 87.0, type: 'chime', gain: 0.32 },
  ],
  cameraKeyframes: [
    { atSec: 0, position: [6.8, 5.6, 22.8], target: [-0.8, 4.6, -12] },
    { atSec: 8, position: [-4.4, 2.5, 13.2], target: [2.6, 1.9, 2.4] },
    { atSec: 15, position: [5.4, 3.3, 14.8], target: [-1.0, 6.4, -28] },
    { atSec: 22, position: [-11.5, 7.2, 16.5], target: [0, 7.5, -44] },
    { atSec: 30, position: [2.4, 2.3, 10.4], target: [0.5, 14.5, -50] },
    { atSec: 35, position: [-18.5, 12.2, 33.5], target: [0, 22.0, -48] },
    { atSec: 43, position: [3.2, 3.0, 22.0], target: [0.8, 12.5, -36] },
    { atSec: 50, position: [-4.4, 3.1, 16.6], target: [5.2, 2.4, 2.6] },
    { atSec: 61, position: [4.8, 2.9, 18.2], target: [-1.2, 4.8, -14] },
    { atSec: 67, position: [-16.5, 10.6, 27.0], target: [0, 9.5, -34] },
    { atSec: 76, position: [7.5, 4.0, 21.5], target: [-1.0, 4.6, -12] },
    { atSec: 83, position: [-14.5, 11.5, 28.5], target: [-0.5, 6.4, -15] },
    { atSec: 90, position: [12.5, 11.2, 28.0], target: [-0.5, 6.8, -16] },
  ],
  audioTracks: [
    {
      id: 'neural-it-william',
      lang: 'it',
      label: 'William (Baritono Multi)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/william/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-giuseppe',
      lang: 'it',
      label: 'Giuseppe (Calda IT)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/giuseppe/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (Donna IT)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-brian',
      lang: 'it',
      label: 'Brian (Spot Multi)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/brian/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`),
    },
  ],
};

// ============================================================================
// Deterministic Math & Procedural Noise Utilities
// ============================================================================
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise2D(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x, y, octaves = 4) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i += 1) {
    val += amp * valueNoise2D(x * freq, y * freq);
    freq *= 2.07;
    amp *= 0.5;
  }
  return val;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smoothWindow(t, a, b, c, d) {
  if (t <= a || t >= d) return 0;
  if (t < b) return smoothstep(a, b, t);
  if (t > c) return 1 - smoothstep(c, d, t);
  return 1;
}

// ============================================================================
// High-Resolution Procedural PBR & Sprite Textures
// ============================================================================
function makeCloudSpriteTexture(THREE) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Soft billowing multi-lobe volumetric smoke puff with subtle directional self-shading
  const lobes = [
    [128, 128, 96, 0.45, 255],
    [94, 114, 72, 0.36, 245],
    [164, 118, 70, 0.36, 235],
    [118, 88, 68, 0.34, 255],
    [146, 156, 68, 0.32, 200],
    [96, 152, 62, 0.3, 195],
  ];
  lobes.forEach(([x, y, r, alpha, lum]) => {
    const g = ctx.createRadialGradient(x - r * 0.14, y - r * 0.18, r * 0.08, x, y, r);
    g.addColorStop(0, `rgba(${lum}, ${lum - 4}, ${lum - 8}, ${alpha})`);
    g.addColorStop(0.55, `rgba(${lum - 24}, ${lum - 28}, ${lum - 30}, ${alpha * 0.6})`);
    g.addColorStop(1, 'rgba(30, 26, 26, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEmberSpriteTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255, 252, 220, 1)');
  g.addColorStop(0.28, 'rgba(255, 162, 54, 0.92)');
  g.addColorStop(0.62, 'rgba(235, 58, 16, 0.42)');
  g.addColorStop(1, 'rgba(180, 20, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBasaltRoadTextures(THREE) {
  const size = 512;
  const colC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  colC.width = bumpC.width = size;
  colC.height = bumpC.height = size;
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  // Dark compacted volcanic soil in mortar gaps
  ctx.fillStyle = '#2a2521';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, size, size);

  // Polygonal Roman basoli paving stones arranged in organic staggered grid
  const cols = 8;
  const rows = 8;
  const cw = size / cols;
  const ch = size / rows;
  for (let r = -1; r <= rows; r += 1) {
    for (let col = -1; col <= cols; col += 1) {
      const seed = r * 31 + col * 17 + 5;
      const cx = (col + 0.5 + (hash(seed) - 0.5) * 0.24) * cw;
      const cy = (r + 0.5 + (hash(seed + 1) - 0.5) * 0.24) * ch;
      const rx = cw * (0.43 + hash(seed + 2) * 0.08);
      const ry = ch * (0.43 + hash(seed + 3) * 0.08);

      const sides = 6;
      const drawPoly = (targetCtx) => {
        targetCtx.beginPath();
        for (let s = 0; s < sides; s += 1) {
          const ang = (s / sides) * Math.PI * 2 + hash(seed + s * 3) * 0.35;
          const jitter = 0.84 + hash(seed + s * 7) * 0.22;
          const px = cx + Math.cos(ang) * rx * jitter;
          const py = cy + Math.sin(ang) * ry * jitter;
          if (s === 0) targetCtx.moveTo(px, py);
          else targetCtx.lineTo(px, py);
        }
        targetCtx.closePath();
      };

      const shade = 74 + Math.floor(hash(seed + 9) * 34);
      const warm = Math.floor(hash(seed + 13) * 10);
      drawPoly(ctx);
      ctx.fillStyle = `rgb(${shade + warm}, ${shade + Math.floor(warm * 0.5)}, ${shade - 4})`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(22, 18, 16, 0.82)';
      ctx.lineWidth = 4;
      ctx.stroke();

      drawPoly(bCtx);
      bCtx.fillStyle = `rgb(${165 + Math.floor(hash(seed + 11) * 65)}, ${165 + Math.floor(hash(seed + 11) * 65)}, ${165 + Math.floor(hash(seed + 11) * 65)})`;
      bCtx.fill();
      bCtx.strokeStyle = '#141414';
      bCtx.lineWidth = 5;
      bCtx.stroke();
    }
  }

  // Subtle Roman chariot wheel ruts worn pale into the basalt
  [size * 0.34, size * 0.66].forEach((rx) => {
    const g = ctx.createLinearGradient(rx - 18, 0, rx + 18, 0);
    g.addColorStop(0, 'rgba(180, 172, 160, 0)');
    g.addColorStop(0.5, 'rgba(195, 186, 172, 0.16)');
    g.addColorStop(1, 'rgba(180, 172, 160, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(rx - 18, 0, 36, size);
  });

  const map = new THREE.CanvasTexture(colC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  [map, bumpMap].forEach((tx) => {
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(3, 6);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

function makeTravertinePlazaTextures(THREE) {
  const size = 512;
  const colC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  colC.width = bumpC.width = size;
  colC.height = bumpC.height = size;
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  ctx.fillStyle = '#c8b89b';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#c8c8c8';
  bCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rw = size / cols;
  const rh = size / rows;
  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (rw * 0.5);
    for (let col = -1; col <= cols; col += 1) {
      const seed = r * 41 + col * 19;
      const x = col * rw + offset;
      const y = r * rh;
      const delta = Math.floor((hash(seed) - 0.5) * 24);
      ctx.fillStyle = `rgb(${206 + delta}, ${191 + delta}, ${164 + delta})`;
      ctx.fillRect(x + 2, y + 2, rw - 4, rh - 4);
      ctx.strokeStyle = 'rgba(72, 62, 50, 0.48)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 1, y + 1, rw - 2, rh - 2);

      bCtx.fillStyle = `rgb(${190 + delta}, ${190 + delta}, ${190 + delta})`;
      bCtx.fillRect(x + 2, y + 2, rw - 4, rh - 4);
      bCtx.strokeStyle = '#383838';
      bCtx.lineWidth = 3;
      bCtx.strokeRect(x + 1, y + 1, rw - 2, rh - 2);
    }
  }

  const map = new THREE.CanvasTexture(colC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  [map, bumpMap].forEach((tx) => {
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(5, 5);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

function makeFlutedMarbleTextures(THREE) {
  const size = 256;
  const colC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  colC.width = bumpC.width = size;
  colC.height = bumpC.height = size;
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  // 16 vertical classical flutes with warm Carrara veining
  const flutes = 16;
  const fw = size / flutes;
  for (let i = 0; i < flutes; i += 1) {
    const x = i * fw;
    const cg = ctx.createLinearGradient(x, 0, x + fw, 0);
    cg.addColorStop(0, '#c7b89e');
    cg.addColorStop(0.2, '#f2ead9');
    cg.addColorStop(0.55, '#dcd0b8');
    cg.addColorStop(0.85, '#f2ead9');
    cg.addColorStop(1, '#c0b095');
    ctx.fillStyle = cg;
    ctx.fillRect(x, 0, fw, size);

    const bg = bCtx.createLinearGradient(x, 0, x + fw, 0);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.5, '#555555');
    bg.addColorStop(1, '#ffffff');
    bCtx.fillStyle = bg;
    bCtx.fillRect(x, 0, fw, size);
  }

  // Subtle horizontal stone drum joints
  for (let y = 64; y < size; y += 64) {
    ctx.fillStyle = 'rgba(70, 58, 44, 0.25)';
    ctx.fillRect(0, y, size, 2);
    bCtx.fillStyle = '#202020';
    bCtx.fillRect(0, y, size, 2);
  }

  const map = new THREE.CanvasTexture(colC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

function makeTerracottaRoofTextures(THREE) {
  const size = 256;
  const colC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  colC.width = bumpC.width = size;
  colC.height = bumpC.height = size;
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  const cols = 10;
  const rows = 8;
  const cw = size / cols;
  const ch = size / rows;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const seed = r * 29 + c * 13;
      const v = Math.floor((hash(seed) - 0.5) * 32);
      const x = c * cw;
      const y = r * ch;
      const cg = ctx.createLinearGradient(x, y, x + cw, y);
      cg.addColorStop(0, `rgb(${135 + v}, ${62 + Math.floor(v * 0.5)}, ${38 + Math.floor(v * 0.4)})`);
      cg.addColorStop(0.5, `rgb(${182 + v}, ${88 + Math.floor(v * 0.5)}, ${52 + Math.floor(v * 0.4)})`);
      cg.addColorStop(1, `rgb(${118 + v}, ${50 + Math.floor(v * 0.5)}, ${32 + Math.floor(v * 0.4)})`);
      ctx.fillStyle = cg;
      ctx.fillRect(x, y, cw, ch);
      ctx.fillStyle = 'rgba(30, 14, 10, 0.35)';
      ctx.fillRect(x, y + ch - 3, cw, 3);

      const bg = bCtx.createLinearGradient(x, y, x + cw, y);
      bg.addColorStop(0, '#505050');
      bg.addColorStop(0.5, '#f0f0f0');
      bg.addColorStop(1, '#505050');
      bCtx.fillStyle = bg;
      bCtx.fillRect(x, y, cw, ch);
      bCtx.fillStyle = '#202020';
      bCtx.fillRect(x, y + ch - 3, cw, 3);
    }
  }

  const map = new THREE.CanvasTexture(colC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  [map, bumpMap].forEach((tx) => {
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(3, 3);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

function makePompeianPlasterTexture(THREE, upperHex, dadoHex) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Upper stucco
  ctx.fillStyle = upperHex;
  ctx.fillRect(0, 0, size, size * 0.66);
  // Lower Pompeian red/ochre dado band
  ctx.fillStyle = dadoHex;
  ctx.fillRect(0, size * 0.66, size, size * 0.34);
  // Decorative trim line
  ctx.fillStyle = 'rgba(245, 224, 178, 0.72)';
  ctx.fillRect(0, size * 0.64, size, 5);
  ctx.fillStyle = 'rgba(42, 22, 16, 0.35)';
  ctx.fillRect(0, size * 0.66 + 4, size, 3);

  // Subtle aged plaster grain
  for (let i = 0; i < 650; i += 1) {
    const px = hash(i * 4.7) * size;
    const py = hash(i * 9.3) * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,230,0.06)' : 'rgba(35,20,15,0.08)';
    ctx.fillRect(px, py, 3 + hash(i) * 8, 2 + hash(i * 2) * 6);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function makeLabelSprite(THREE, text, borderColor = '#E50914') {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '700 30px Montserrat, Inter, sans-serif';
  const tw = Math.min(520, ctx.measureText(text).width);
  const bw = tw + 56;
  const bh = 68;
  const bx = (canvas.width - bw) / 2;
  const by = (canvas.height - bh) / 2;

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 20);
  ctx.fillStyle = 'rgba(12, 12, 16, 0.86)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    opacity: 0,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(6.2, 1.32, 1);
  return { sprite, texture, material };
}

// ============================================================================
// Lesson Controller
// ============================================================================
export function createLesson({ THREE, scene, controls }) {
  const root = new THREE.Group();
  const disposables = [];
  const tGeo = (g) => { disposables.push(g); return g; };
  const tMat = (m) => { disposables.push(m); return m; };
  const tTex = (tx) => { disposables.push(tx); return tx; };

  let prevMaxPolar = null;
  let fogDay = null;
  let fogAmber = null;
  let fogAsh = null;
  let fogTwilight = null;
  let tmpFogColor = null;

  // Shaders & Lights
  let skyMat = null;
  let seaMat = null;
  let lavaMat = null;
  let sunLight = null;
  let hemiLight = null;
  let bounceLight = null;
  let craterLight = null;
  let lightningLight = null;
  let magmaLight = null;

  // Dynamic Scene Elements
  let terrainMesh = null;
  let lavaStreamMeshes = [];
  let magmaConduitGroup = null;
  let seismicRings = [];
  let ashGroundOverlay = null;
  let fountainWater = null;
  let fountainDrops = null;
  let brazierFlames = [];
  let foliageTrees = [];
  let birds = [];
  let citizens = [];

  // Volumetric Eruption Elements
  let steamWisps = [];
  let plumeSprites = [];
  let umbrellaSprites = [];
  let surgeSprites = [];
  let lightningGroups = [];
  let lavaBombs = [];
  let ashFlakes = null;
  let ashBase = [];
  let emberPoints = null;
  let emberBase = [];
  let labels = {};

  // Shared PBR textures
  let cloudTex = null;
  let emberTex = null;

  // --------------------------------------------------------------------------
  // Procedural Sky Dome (Rayleigh Day -> Volcanic Twilight + Lightning Scatter)
  // --------------------------------------------------------------------------
  function buildSkyDome() {
    const skyGeo = tGeo(new THREE.SphereGeometry(280, 48, 32));
    skyMat = tMat(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(0.55, 0.42, 0.72).normalize() },
          uPhaseAmber: { value: 0 },
          uPhaseAsh: { value: 0 },
          uPhaseTwilight: { value: 0 },
          uLightning: { value: 0 },
          uCraterGlow: { value: 0 },
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uSunDir;
          uniform float uPhaseAmber;
          uniform float uPhaseAsh;
          uniform float uPhaseTwilight;
          uniform float uLightning;
          uniform float uCraterGlow;
          uniform float uTime;
          varying vec3 vWorldPos;

          float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash21(i);
            float b = hash21(i + vec2(1.0, 0.0));
            float c = hash21(i + vec2(0.0, 1.0));
            float d = hash21(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          void main() {
            vec3 dir = normalize(vWorldPos);
            float elev = clamp(dir.y, 0.0, 1.0);

            // Day Mediterranean palette
            vec3 dayZenith = vec3(0.14, 0.42, 0.78);
            vec3 dayHorizon = vec3(0.68, 0.84, 0.96);
            vec3 skyDay = mix(dayHorizon, dayZenith, pow(elev, 0.55));

            // Sun disk & warm Mie halo
            float sunAmt = max(dot(dir, uSunDir), 0.0);
            skyDay += vec3(1.0, 0.90, 0.72) * pow(sunAmt, 12.0) * 0.42;
            skyDay += vec3(1.0, 0.97, 0.88) * smoothstep(0.9985, 0.9996, sunAmt) * 1.4;

            // Soft Mediterranean cirrus clouds
            vec2 uv = dir.xz / (elev + 0.24) * 0.55 + vec2(uTime * 0.004, -uTime * 0.002);
            float cl = noise(uv * 2.2) * 0.6 + noise(uv * 5.0) * 0.4;
            skyDay = mix(skyDay, vec3(0.97, 0.96, 0.94), smoothstep(0.56, 0.82, cl) * 0.36 * (1.0 - uPhaseAsh));

            // Pre-eruption smoky amber sky
            vec3 amberZenith = vec3(0.24, 0.16, 0.14);
            vec3 amberHorizon = vec3(0.76, 0.38, 0.18);
            vec3 skyAmber = mix(amberHorizon, amberZenith, pow(elev, 0.5));

            // Full volcanic ash darkness with glowing red horizon toward Vesuvius (-Z)
            vec3 ashZenith = vec3(0.05, 0.04, 0.05);
            vec3 ashHorizon = vec3(0.24, 0.11, 0.08);
            vec3 skyAsh = mix(ashHorizon, ashZenith, pow(elev, 0.42));

            // Somber archaeological twilight
            vec3 twZenith = vec3(0.11, 0.10, 0.13);
            vec3 twHorizon = vec3(0.38, 0.24, 0.20);
            vec3 skyTw = mix(twHorizon, twZenith, pow(elev, 0.48));

            // Directional ash front spreading from Vesuvius (-Z)
            float northFactor = clamp(-dir.z * 0.5 + 0.5, 0.0, 1.0);
            float ashMask = clamp(uPhaseAsh * 1.25 - (1.0 - northFactor) * 0.35, 0.0, 1.0);

            vec3 col = mix(skyDay, skyAmber, uPhaseAmber);
            col = mix(col, skyAsh, ashMask);
            col = mix(col, skyTw, uPhaseTwilight);

            // Fiery crater under-cloud reflection on northern sky
            float craterDir = max(dot(normalize(vec3(dir.x, dir.y * 1.6, dir.z)), normalize(vec3(0.0, 0.28, -1.0))), 0.0);
            col += vec3(1.0, 0.34, 0.08) * pow(craterDir, 4.5) * uCraterGlow * (0.45 + 0.55 * cl);

            // Volcanic lightning cloud illumination
            col += vec3(0.76, 0.86, 1.0) * pow(craterDir, 2.2) * uLightning * 0.85;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    const sky = new THREE.Mesh(skyGeo, skyMat);
    root.add(sky);
  }

  // --------------------------------------------------------------------------
  // Bay of Naples Mediterranean Sea (West horizon)
  // --------------------------------------------------------------------------
  function buildBayOfNaples() {
    const seaGeo = tGeo(new THREE.PlaneGeometry(115, 220, 24, 24));
    seaMat = tMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPhaseAsh: { value: 0 },
          uCraterGlow: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vPos;
          void main() {
            vUv = uv;
            vPos = (modelMatrix * vec4(position, 1.0)).xyz;
            gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uPhaseAsh;
          uniform float uCraterGlow;
          varying vec2 vUv;
          varying vec3 vPos;
          void main() {
            float wave = sin(vPos.x * 0.42 + uTime * 1.4) * cos(vPos.z * 0.35 - uTime * 1.1);
            vec3 dayCol = mix(vec3(0.06, 0.28, 0.48), vec3(0.16, 0.52, 0.72), wave * 0.5 + 0.5);
            vec3 ashCol = mix(vec3(0.06, 0.05, 0.07), vec3(0.22, 0.11, 0.08), (wave * 0.5 + 0.5) * (0.4 + uCraterGlow * 0.6));
            vec3 col = mix(dayCol, ashCol, uPhaseAsh);
            float glint = smoothstep(0.84, 0.99, wave) * (1.0 - uPhaseAsh * 0.75);
            col += vec3(1.0, 0.94, 0.82) * glint * 0.35;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-86, -0.35, -18);
    root.add(sea);
  }

  // --------------------------------------------------------------------------
  // High-Resolution Sculpted Mount Vesuvius & Monte Somma Heightmap Terrain
  // --------------------------------------------------------------------------
  function buildVesuviusTerrain() {
    const geo = tGeo(new THREE.PlaneGeometry(185, 145, 128, 110));
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cBase = new THREE.Color(0x4c6234); // Fertile Campanian green
    const cMid = new THREE.Color(0x63553e); // Dry olive / tuff scrub
    const cRock = new THREE.Color(0x453730); // Dark volcanic basalt
    const cRim = new THREE.Color(0x2d2320); // Scorched crater basalt
    const cTmp = new THREE.Color();

    for (let i = 0; i < pos.count; i += 1) {
      const wx = pos.getX(i);
      const wz = pos.getZ(i) - 56; // World Z of this terrain vertex
      pos.setZ(i, wz);

      // Distance from Vesuvius summit center (0, -52)
      const dx = wx;
      const dz = wz + 52;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const angle = Math.atan2(dz, dx);

      // Analytical stratovolcano profile with sharper eroded ravines & rugged crags
      const cone = Math.max(0, 1 - dist / 46);
      const ravine =
        (Math.sin(angle * 13 + fbm2D(wx * 0.08, wz * 0.08, 2) * 2.8) * 1.65 +
          Math.cos(angle * 23) * 0.55) *
        smoothstep(4, 20, dist) *
        (1 - smoothstep(28, 45, dist));
      const detail = (fbm2D(wx * 0.11, wz * 0.11, 5) - 0.5) * 4.8 * smoothstep(2, 15, dist);
      let h = Math.pow(cone, 1.48) * 29.5 + ravine + detail;

      // Deep central caldera bowl at summit (dist < 6.4)
      if (dist < 6.8) {
        const bowl = 1 - smoothstep(1.2, 6.8, dist);
        h -= bowl * 6.4;
        // Jagged crater rim teeth
        h += Math.sin(angle * 7) * 0.65 * (1 - bowl);
      }

      // Historic Monte Somma shoulder ridge curving east/north-east
      const sDx = (wx - 22) * 0.72;
      const sDz = (wz + 56) * 1.05;
      const sDist = Math.sqrt(sDx * sDx + sDz * sDz);
      const somma = Math.pow(Math.max(0, 1 - sDist / 29), 1.65) * 18.5;
      h = Math.max(h, somma + (fbm2D(wx * 0.1 + 10, wz * 0.1, 3) - 0.5) * 2.4);

      // Gentle foothills rolling west/east but flattened cleanly for Pompeii Forum (wz > -22)
      const cityFlat = smoothstep(-26, -15, wz);
      const coastalDrop = smoothstep(-28, -42, wx);
      h = lerp(Math.max(0, h), 0, cityFlat);
      h = lerp(h, -0.5, coastalDrop * smoothstep(-32, 10, wz));

      pos.setY(i, h);

      // Elevation & slope vertex coloring
      const nVar = (fbm2D(wx * 0.16, wz * 0.16, 2) - 0.5) * 0.14;
      if (h < 6.5) {
        cTmp.copy(cBase).lerp(cMid, clamp01(h / 6.5 + nVar));
      } else if (h < 16.5) {
        cTmp.copy(cMid).lerp(cRock, clamp01((h - 6.5) / 10 + nVar));
      } else {
        cTmp.copy(cRock).lerp(cRim, clamp01((h - 16.5) / 9 + nVar));
      }
      colors[i * 3] = cTmp.r;
      colors[i * 3 + 1] = cTmp.g;
      colors[i * 3 + 2] = cTmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Procedural rock strata & vineyard slope bump map for rugged volcanic relief
    const vBumpC = document.createElement('canvas');
    vBumpC.width = vBumpC.height = 512;
    const vbCtx = vBumpC.getContext('2d');
    vbCtx.fillStyle = '#808080';
    vbCtx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1400; i += 1) {
      const rx = hash(i * 4.1) * 512;
      const ry = hash(i * 7.3) * 512;
      const shade = Math.floor(70 + hash(i * 2.9) * 140);
      vbCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
      vbCtx.fillRect(rx, ry, 2 + hash(i) * 10, 8 + hash(i * 3) * 26);
    }
    const vBumpTex = tTex(new THREE.CanvasTexture(vBumpC));
    vBumpTex.wrapS = vBumpTex.wrapT = THREE.RepeatWrapping;
    vBumpTex.repeat.set(8, 8);

    const mat = tMat(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        bumpMap: vBumpTex,
        bumpScale: 0.48,
        roughness: 0.92,
        metalness: 0.04,
      })
    );
    terrainMesh = new THREE.Mesh(geo, mat);
    terrainMesh.receiveShadow = true;
    terrainMesh.castShadow = true;
    root.add(terrainMesh);

    // Animated Turbulent Lava Crater Pool + Upper Flank Lava Fissures (GLSL)
    lavaMat = tMat(
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uIntensity;
          varying vec2 vUv;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
          }

          void main() {
            vec2 uv = vUv * 5.0;
            float n = noise(uv + vec2(uTime * 0.35, -uTime * 0.45)) * 0.6 +
                      noise(uv * 2.3 - vec2(uTime * 0.5, uTime * 0.25)) * 0.4;
            float radial = 1.0 - smoothstep(0.32, 0.5, length(vUv - 0.5));
            vec3 crust = vec3(0.18, 0.04, 0.02);
            vec3 molten = vec3(1.0, 0.32, 0.04);
            vec3 whiteHot = vec3(1.0, 0.92, 0.52);
            vec3 col = mix(crust, molten, smoothstep(0.32, 0.65, n));
            col = mix(col, whiteHot, smoothstep(0.68, 0.92, n));
            gl_FragColor = vec4(col * (1.2 + uIntensity * 0.8), radial * uIntensity);
          }
        `,
      })
    );

    const craterPool = new THREE.Mesh(tGeo(new THREE.CircleGeometry(5.6, 36)), lavaMat);
    craterPool.rotation.x = -Math.PI / 2;
    craterPool.position.set(0, 22.8, -52);
    root.add(craterPool);

    // 3 glowing lava fissures running down upper southern gullies
    const streamAngles = [-0.28, 0.08, 0.38];
    streamAngles.forEach((ang, idx) => {
      const pts = [];
      for (let s = 0; s <= 12; s += 1) {
        const u = s / 12;
        const r = 4.6 + u * 16;
        const x = Math.sin(ang + Math.sin(u * 6 + idx) * 0.08) * r;
        const z = -52 + Math.cos(ang) * r;
        const y = lerp(23.2, 11.4, Math.pow(u, 0.9)) + 0.35;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = tGeo(new THREE.TubeGeometry(curve, 24, 0.34, 8, false));
      const sm = tMat(
        new THREE.MeshBasicMaterial({
          color: 0xff5a14,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const mesh = new THREE.Mesh(tubeGeo, sm);
      root.add(mesh);
      lavaStreamMeshes.push(mesh);
    });

    // Subterranean Magma Chamber & Pressurized Conduit (Chapter 2 visualization)
    magmaConduitGroup = new THREE.Group();
    const chamberGeo = tGeo(new THREE.SphereGeometry(9.5, 28, 20));
    const chamberMat = tMat(
      new THREE.MeshBasicMaterial({
        color: 0xff3b08,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const chamber = new THREE.Mesh(chamberGeo, chamberMat);
    chamber.scale.set(1.5, 0.65, 1.0);
    chamber.position.set(0, 2.2, -38);
    const conduitGeo = tGeo(new THREE.CylinderGeometry(1.4, 3.6, 20, 20, 1, true));
    const conduit = new THREE.Mesh(conduitGeo, chamberMat);
    conduit.position.set(0, 11.5, -45);
    conduit.rotation.x = -0.32;
    magmaConduitGroup.add(chamber, conduit);
    magmaConduitGroup.userData = { mat: chamberMat };
    root.add(magmaConduitGroup);

    // Expanding Seismic Shockwave Rings on ground (Chapter 2)
    for (let i = 0; i < 3; i += 1) {
      const rGeo = tGeo(new THREE.RingGeometry(0.8, 1.45, 48));
      const rMat = tMat(
        new THREE.MeshBasicMaterial({
          color: 0xff6b2b,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 0.25, -36);
      root.add(ring);
      seismicRings.push({ mesh: ring, mat: rMat, offset: i * 1.1 });
    }
  }

  // --------------------------------------------------------------------------
  // Authentic Ancient Pompeii Forum, Temple, Colonnade, Thermopolium, Arch & Aqueduct
  // --------------------------------------------------------------------------
  function buildPompeiiCity() {
    const basalt = makeBasaltRoadTextures(THREE);
    const travertine = makeTravertinePlazaTextures(THREE);
    const fluted = makeFlutedMarbleTextures(THREE);
    const roof = makeTerracottaRoofTextures(THREE);
    tTex(basalt.map); tTex(basalt.bumpMap);
    tTex(travertine.map); tTex(travertine.bumpMap);
    tTex(fluted.map); tTex(fluted.bumpMap);
    tTex(roof.map); tTex(roof.bumpMap);

    const marbleMat = tMat(new THREE.MeshStandardMaterial({ color: 0xeae0cc, roughness: 0.56, metalness: 0.04 }));
    const warmStoneMat = tMat(new THREE.MeshStandardMaterial({ color: 0xd4c2a3, roughness: 0.72 }));
    const flutedMat = tMat(
      new THREE.MeshStandardMaterial({
        map: fluted.map,
        bumpMap: fluted.bumpMap,
        bumpScale: 0.16,
        roughness: 0.52,
      })
    );
    const roofMat = tMat(
      new THREE.MeshStandardMaterial({
        map: roof.map,
        bumpMap: roof.bumpMap,
        bumpScale: 0.22,
        roughness: 0.76,
      })
    );
    const pompeianRedMat = tMat(new THREE.MeshStandardMaterial({ color: 0x8f2920, roughness: 0.72 }));
    const bronzeMat = tMat(new THREE.MeshStandardMaterial({ color: 0x9c7640, roughness: 0.34, metalness: 0.78 }));
    const woodMat = tMat(new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 }));

    // Extended Campanian plain ground
    const plainMat = tMat(new THREE.MeshStandardMaterial({ color: 0x556439, roughness: 0.96 }));
    const plain = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(260, 240)), plainMat);
    plain.rotation.x = -Math.PI / 2;
    plain.position.set(0, -0.06, 0);
    plain.receiveShadow = true;
    root.add(plain);

    // Forum Travertine Plaza
    const plazaMat = tMat(
      new THREE.MeshStandardMaterial({
        map: travertine.map,
        bumpMap: travertine.bumpMap,
        bumpScale: 0.08,
        roughness: 0.82,
      })
    );
    const plaza = new THREE.Mesh(tGeo(new THREE.BoxGeometry(30, 0.16, 36)), plazaMat);
    plaza.position.set(0, 0.02, 2);
    plaza.receiveShadow = true;
    root.add(plaza);

    // Via dell'Abbondanza Basalt Road cutting cleanly North-South
    const roadMat = tMat(
      new THREE.MeshStandardMaterial({
        map: basalt.map,
        bumpMap: basalt.bumpMap,
        bumpScale: 0.18,
        roughness: 0.88,
      })
    );
    const road = new THREE.Mesh(tGeo(new THREE.BoxGeometry(6.2, 0.18, 46)), roadMat);
    road.position.set(2.4, 0.04, 3);
    road.receiveShadow = true;
    root.add(road);

    // Raised Roman sidewalks & iconic Pompeii stepping stones (passi pedonali)
    [-0.95, 5.75].forEach((sx) => {
      const curb = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.85, 0.3, 40)), warmStoneMat);
      curb.position.set(sx, 0.14, 3);
      curb.receiveShadow = true;
      curb.castShadow = true;
      root.add(curb);
    });
    [9.2, -3.5].forEach((sz) => {
      for (let k = -1; k <= 1; k += 1) {
        const stone = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.28, 8)), warmStoneMat);
        stone.scale.set(1.35, 1, 0.82);
        stone.position.set(2.4 + k * 1.55, 0.16, sz);
        stone.castShadow = true;
        stone.receiveShadow = true;
        root.add(stone);
      }
    });

    // Ash blanket settling gradually over streets and Forum
    const ashOverlayMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x524d4c,
        roughness: 1.0,
        transparent: true,
        opacity: 0,
      })
    );
    ashGroundOverlay = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(140, 140)), ashOverlayMat);
    ashGroundOverlay.rotation.x = -Math.PI / 2;
    ashGroundOverlay.position.set(0, 0.22, -4);
    ashGroundOverlay.receiveShadow = true;
    root.add(ashGroundOverlay);

    // ------------------------------------------------------------------------
    // Hero Temple of Jupiter (Capitolium)
    // ------------------------------------------------------------------------
    const temple = new THREE.Group();
    temple.position.set(-9.5, 0, -4.2);
    temple.rotation.y = 0.28;

    const podium = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.6, 1.7, 13.8)), warmStoneMat);
    podium.position.y = 0.85;
    podium.castShadow = true;
    podium.receiveShadow = true;
    temple.add(podium);

    const podiumCornice = new THREE.Mesh(tGeo(new THREE.BoxGeometry(11.1, 0.26, 14.3)), marbleMat);
    podiumCornice.position.y = 1.72;
    podiumCornice.castShadow = true;
    podiumCornice.receiveShadow = true;
    temple.add(podiumCornice);

    // 7-step Marble Staircase
    for (let s = 0; s < 7; s += 1) {
      const step = new THREE.Mesh(tGeo(new THREE.BoxGeometry(7.2, 0.25, 0.46)), marbleMat);
      step.position.set(0, 0.12 + s * 0.24, 7.1 + (6 - s) * 0.42);
      step.castShadow = true;
      step.receiveShadow = true;
      temple.add(step);
    }

    // Flanking Staircase Cheek Walls + Bronze Fire Braziers!
    [-4.35, 4.35].forEach((bx) => {
      const cheek = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.3, 1.7, 3.0)), warmStoneMat);
      cheek.position.set(bx, 0.85, 8.3);
      cheek.castShadow = true;
      cheek.receiveShadow = true;
      temple.add(cheek);

      const bowl = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.46, 0.22, 0.45, 14)), bronzeMat);
      bowl.position.set(bx, 2.02, 9.1);
      bowl.castShadow = true;
      temple.add(bowl);

      const flameMat = tMat(
        new THREE.SpriteMaterial({
          map: emberTex,
          color: 0xffa63d,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const flame = new THREE.Sprite(flameMat);
      flame.position.set(bx, 2.55, 9.1);
      flame.scale.set(1.15, 1.45, 1);
      temple.add(flame);
      brazierFlames.push(flame);
    });

    // 10 Fluted Corinthian-style Columns (base + fluted shaft + sculpted tiered capital)
    const shaftGeo = tGeo(new THREE.CylinderGeometry(0.36, 0.42, 5.8, 20));
    const basePlinthGeo = tGeo(new THREE.BoxGeometry(1.08, 0.26, 1.08));
    const baseTorusGeo = tGeo(new THREE.TorusGeometry(0.42, 0.1, 10, 20));
    const capBellGeo = tGeo(new THREE.CylinderGeometry(0.56, 0.36, 0.56, 16));
    const capAbacusGeo = tGeo(new THREE.BoxGeometry(1.16, 0.18, 1.16));

    const colCoords = [
      [-4.1, 5.8], [-1.38, 5.8], [1.38, 5.8], [4.1, 5.8],
      [-4.1, 2.8], [4.1, 2.8],
      [-4.1, -0.2], [4.1, -0.2],
      [-4.1, -3.2], [4.1, -3.2],
    ];
    colCoords.forEach(([cx, cz]) => {
      const baseP = new THREE.Mesh(basePlinthGeo, marbleMat);
      baseP.position.set(cx, 1.98, cz);
      const baseT = new THREE.Mesh(baseTorusGeo, marbleMat);
      baseT.rotation.x = Math.PI / 2;
      baseT.position.set(cx, 2.15, cz);
      const shaft = new THREE.Mesh(shaftGeo, flutedMat);
      shaft.position.set(cx, 5.05, cz);
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      const capB = new THREE.Mesh(capBellGeo, marbleMat);
      capB.position.set(cx, 8.15, cz);
      const capA = new THREE.Mesh(capAbacusGeo, marbleMat);
      capA.position.set(cx, 8.5, cz);
      temple.add(baseP, baseT, shaft, capB, capA);
    });

    // Temple Inner Cella with Pompeian Crimson Portal Frame
    const cellaMat = tMat(
      new THREE.MeshStandardMaterial({
        map: tTex(makePompeianPlasterTexture(THREE, '#e6dac4', '#8e2b21')),
        roughness: 0.78,
      })
    );
    const cella = new THREE.Mesh(tGeo(new THREE.BoxGeometry(7.2, 6.4, 8.2)), cellaMat);
    cella.position.set(0, 5.05, -2.2);
    cella.castShadow = true;
    cella.receiveShadow = true;
    temple.add(cella);

    const doorFrame = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.6, 4.4, 0.35)), marbleMat);
    doorFrame.position.set(0, 4.05, 1.98);
    const doorVoid = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.9, 3.85, 0.4)), tMat(new THREE.MeshStandardMaterial({ color: 0x160f0d, roughness: 0.95 })));
    doorVoid.position.set(0, 3.85, 2.02);
    temple.add(doorFrame, doorVoid);

    // Entablature (Architrave + Crimson Frieze + Dentil Cornice)
    const architrave = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.2, 0.5, 13.4)), marbleMat);
    architrave.position.set(0, 8.84, 0.1);
    const frieze = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.0, 0.56, 13.2)), pompeianRedMat);
    frieze.position.set(0, 9.35, 0.1);
    const cornice = new THREE.Mesh(tGeo(new THREE.BoxGeometry(11.0, 0.32, 14.2)), marbleMat);
    cornice.position.set(0, 9.78, 0.1);
    cornice.castShadow = true;
    temple.add(architrave, frieze, cornice);

    // Triangular Sculpted Pediment & Tiled Roof
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-5.4, 0);
    pedShape.lineTo(0, 2.65);
    pedShape.lineTo(5.4, 0);
    pedShape.closePath();
    const pedGeo = tGeo(new THREE.ExtrudeGeometry(pedShape, { depth: 13.6, bevelEnabled: false }));
    const pediment = new THREE.Mesh(pedGeo, marbleMat);
    pediment.position.set(0, 9.92, -6.7);
    pediment.castShadow = true;
    temple.add(pediment);

    // Terracotta Pitched Roof Slopes overhanging pediment
    const slopeGeo = tGeo(new THREE.BoxGeometry(6.35, 0.24, 14.6));
    const slopeAngle = Math.atan2(2.65, 5.4);
    const leftSlope = new THREE.Mesh(slopeGeo, roofMat);
    leftSlope.position.set(-2.78, 11.35, 0.1);
    leftSlope.rotation.z = slopeAngle;
    leftSlope.castShadow = true;
    leftSlope.receiveShadow = true;
    const rightSlope = new THREE.Mesh(slopeGeo, roofMat);
    rightSlope.position.set(2.78, 11.35, 0.1);
    rightSlope.rotation.z = -slopeAngle;
    rightSlope.castShadow = true;
    rightSlope.receiveShadow = true;
    temple.add(leftSlope, rightSlope);

    // Bronze Emblem on Pediment Tympanum + Ridge Acroterion
    const emblem = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.68, 0.12, 10, 24)), bronzeMat);
    emblem.position.set(0, 11.05, 6.96);
    const acroterion = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.32, 0.95, 6)), bronzeMat);
    acroterion.position.set(0, 13.15, 7.1);
    temple.add(emblem, acroterion);
    root.add(temple);

    // ------------------------------------------------------------------------
    // Triumphal Arch (Arco di Germanico) Framing Mount Vesuvius
    // ------------------------------------------------------------------------
    const archGroup = new THREE.Group();
    archGroup.position.set(2.4, 0, -14.2);

    const archShape = new THREE.Shape();
    archShape.moveTo(-4.8, 0);
    archShape.lineTo(-4.8, 7.2);
    archShape.lineTo(4.8, 7.2);
    archShape.lineTo(4.8, 0);
    archShape.lineTo(2.45, 0);
    archShape.lineTo(2.45, 3.6);
    archShape.absarc(0, 3.6, 2.45, 0, Math.PI, false);
    archShape.lineTo(-2.45, 0);
    archShape.closePath();

    const archGeo = tGeo(new THREE.ExtrudeGeometry(archShape, { depth: 2.3, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }));
    const archMesh = new THREE.Mesh(archGeo, warmStoneMat);
    archMesh.position.z = -1.15;
    archMesh.castShadow = true;
    archMesh.receiveShadow = true;
    archGroup.add(archMesh);

    const archAttic = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.1, 1.35, 2.7)), marbleMat);
    archAttic.position.y = 7.9;
    archAttic.castShadow = true;
    const archTopTrim = new THREE.Mesh(tGeo(new THREE.BoxGeometry(10.5, 0.28, 3.0)), marbleMat);
    archTopTrim.position.y = 8.7;
    // Bronze quadriga / civic trophy silhouette atop the Arch
    const trophyBase = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.8, 0.55, 1.4)), marbleMat);
    trophyBase.position.y = 9.1;
    const statueTorso = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.28, 0.34, 1.4, 12)), bronzeMat);
    statueTorso.position.y = 10.05;
    const statueHead = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.24, 12, 12)), bronzeMat);
    statueHead.position.y = 10.95;
    archGroup.add(archAttic, archTopTrim, trophyBase, statueTorso, statueHead);
    root.add(archGroup);

    // ------------------------------------------------------------------------
    // Two-Story East Forum Colonnade Portico (Shelter in Chapter 4!)
    // ------------------------------------------------------------------------
    const portico = new THREE.Group();
    portico.position.set(11.6, 0, -0.5);

    const pFloor = new THREE.Mesh(tGeo(new THREE.BoxGeometry(4.6, 0.36, 22)), marbleMat);
    pFloor.position.y = 0.18;
    pFloor.receiveShadow = true;
    portico.add(pFloor);

    const pBackWallMat = tMat(
      new THREE.MeshStandardMaterial({
        map: tTex(makePompeianPlasterTexture(THREE, '#d8be98', '#8d2d22')),
        roughness: 0.82,
      })
    );
    const pBackWall = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.55, 8.2, 22)), pBackWallMat);
    pBackWall.position.set(2.05, 4.1, 0);
    pBackWall.castShadow = true;
    pBackWall.receiveShadow = true;
    portico.add(pBackWall);

    const pColGeo = tGeo(new THREE.CylinderGeometry(0.26, 0.3, 4.1, 14));
    const pUpperColGeo = tGeo(new THREE.CylinderGeometry(0.2, 0.23, 2.75, 12));
    for (let i = 0; i < 8; i += 1) {
      const cz = -9.6 + i * 2.74;
      const col = new THREE.Mesh(pColGeo, flutedMat);
      col.position.set(-1.9, 2.4, cz);
      col.castShadow = true;
      col.receiveShadow = true;
      const upCol = new THREE.Mesh(pUpperColGeo, marbleMat);
      upCol.position.set(-1.9, 6.22, cz);
      upCol.castShadow = true;
      portico.add(col, upCol);
    }

    const pMidBeam = new THREE.Mesh(tGeo(new THREE.BoxGeometry(4.7, 0.52, 22.2)), marbleMat);
    pMidBeam.position.set(0, 4.65, 0);
    pMidBeam.castShadow = true;
    pMidBeam.receiveShadow = true;
    const pBalustrade = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.18, 0.9, 21.8)), warmStoneMat);
    pBalustrade.position.set(-1.9, 5.25, 0);
    const pUpperBeam = new THREE.Mesh(tGeo(new THREE.BoxGeometry(4.6, 0.42, 22.2)), marbleMat);
    pUpperBeam.position.set(0, 7.72, 0);
    pUpperBeam.castShadow = true;
    const pRoof = new THREE.Mesh(tGeo(new THREE.BoxGeometry(5.6, 0.26, 22.8)), roofMat);
    pRoof.position.set(-0.05, 8.12, 0);
    pRoof.rotation.z = 0.11;
    pRoof.castShadow = true;
    pRoof.receiveShadow = true;
    portico.add(pMidBeam, pBalustrade, pUpperBeam, pRoof);
    root.add(portico);

    // ------------------------------------------------------------------------
    // Authentic Pompeian Thermopolium (Street Tavern) & Market Stall
    // ------------------------------------------------------------------------
    const thermo = new THREE.Group();
    thermo.position.set(8.2, 0, 7.4);

    const counterMat = tMat(
      new THREE.MeshStandardMaterial({
        map: tTex(makePompeianPlasterTexture(THREE, '#c94331', '#6e1e16')),
        roughness: 0.72,
      })
    );
    const cFront = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.75, 1.08, 3.6)), counterMat);
    cFront.position.set(-0.9, 0.62, 0);
    cFront.castShadow = true;
    cFront.receiveShadow = true;
    const cSide = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.2, 1.08, 0.75)), counterMat);
    cSide.position.set(0.15, 0.62, 1.42);
    cSide.castShadow = true;
    const cTopF = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.84, 0.1, 3.7)), marbleMat);
    cTopF.position.set(-0.9, 1.18, 0);
    const cTopS = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.3, 0.1, 0.84)), marbleMat);
    cTopS.position.set(0.15, 1.18, 1.42);
    thermo.add(cFront, cSide, cTopF, cTopS);

    // Sunken terracotta dolia openings & standing amphorae
    const terraPotMat = tMat(new THREE.MeshStandardMaterial({ color: 0xb85e36, roughness: 0.68 }));
    [-1.1, -0.2, 0.7].forEach((dz) => {
      const rim = new THREE.Mesh(tGeo(new THREE.TorusGeometry(0.22, 0.055, 8, 16)), terraPotMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(-0.9, 1.24, dz);
      thermo.add(rim);
    });
    for (let a = 0; a < 4; a += 1) {
      const amp = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.08, 0.18, 0.68, 10)), terraPotMat);
      amp.position.set(0.65 - a * 0.34, 0.44, -1.65 + (a % 2) * 0.22);
      amp.castShadow = true;
      thermo.add(amp);
    }

    // Wooden pergola posts & striped crimson/cream awning
    [[-1.2, -1.7], [-1.2, 1.7], [1.2, -1.7], [1.2, 1.7]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.07, 0.08, 2.75, 8)), woodMat);
      post.position.set(px, 1.45, pz);
      post.castShadow = true;
      thermo.add(post);
    });
    const awningMat = tMat(new THREE.MeshStandardMaterial({ color: 0x9b2c23, roughness: 0.9, side: THREE.DoubleSide }));
    const awning = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(3.1, 4.1)), awningMat);
    awning.rotation.x = -Math.PI / 2;
    awning.rotation.y = 0.18;
    awning.position.set(0, 2.84, 0);
    awning.castShadow = true;
    thermo.add(awning);
    root.add(thermo);

    // ------------------------------------------------------------------------
    // Carved Public Fountain (Fontana Pubblica) with Animated Water Jet
    // ------------------------------------------------------------------------
    const fountain = new THREE.Group();
    fountain.position.set(-2.2, 0, 6.4);

    const basinWallMat = tMat(new THREE.MeshStandardMaterial({ color: 0x5c5854, roughness: 0.78 }));
    const bNorth = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.6, 0.85, 0.24)), basinWallMat);
    bNorth.position.set(0, 0.5, -1.1);
    const bSouth = new THREE.Mesh(tGeo(new THREE.BoxGeometry(2.6, 0.85, 0.24)), basinWallMat);
    bSouth.position.set(0, 0.5, 1.1);
    const bWest = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.24, 0.85, 2.4)), basinWallMat);
    bWest.position.set(-1.18, 0.5, 0);
    const bEast = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.24, 0.85, 2.4)), basinWallMat);
    bEast.position.set(1.18, 0.5, 0);
    const stele = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.68, 1.68, 0.36)), warmStoneMat);
    stele.position.set(0, 0.92, -1.25);
    stele.castShadow = true;
    const spout = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.06, 0.08, 0.34, 8)), bronzeMat);
    spout.rotation.x = Math.PI / 2;
    spout.position.set(0, 1.32, -1.0);

    const waterMat = tMat(new THREE.MeshStandardMaterial({ color: 0x26829b, roughness: 0.12, metalness: 0.25 }));
    fountainWater = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(2.15, 2.0)), waterMat);
    fountainWater.rotation.x = -Math.PI / 2;
    fountainWater.position.set(0, 0.78, 0);

    // Sparkling water jet particles
    const dropPos = new Float32Array(24 * 3);
    const dropGeo = tGeo(new THREE.BufferGeometry());
    dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
    const dropMat = tMat(new THREE.PointsMaterial({ color: 0xd8f3ff, size: 0.14, transparent: true, opacity: 0.88 }));
    fountainDrops = new THREE.Points(dropGeo, dropMat);
    fountain.add(bNorth, bSouth, bWest, bEast, stele, spout, fountainWater, fountainDrops);
    root.add(fountain);

    // ------------------------------------------------------------------------
    // Surrounding Pompeian Domus & Tabernae Houses
    // ------------------------------------------------------------------------
    const plasterPresets = [
      makePompeianPlasterTexture(THREE, '#e4cea8', '#983526'),
      makePompeianPlasterTexture(THREE, '#d8ae7e', '#6f321e'),
      makePompeianPlasterTexture(THREE, '#e2d5be', '#b86c36'),
      makePompeianPlasterTexture(THREE, '#cfa078', '#7d261d'),
    ].map((tx) => tTex(tx));

    const buildDomus = (x, z, w, h, d, presetIdx, rotY = 0) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      const wMat = tMat(new THREE.MeshStandardMaterial({ map: plasterPresets[presetIdx % plasterPresets.length], roughness: 0.84 }));
      const body = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w, h, d)), wMat);
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      // Pitched Roman tiled roof
      const rSlope = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w * 0.58, 0.2, d + 0.7)), roofMat);
      rSlope.position.set(-w * 0.25, h + 0.55, 0);
      rSlope.rotation.z = 0.36;
      rSlope.castShadow = true;
      const rSlope2 = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w * 0.58, 0.2, d + 0.7)), roofMat);
      rSlope2.position.set(w * 0.25, h + 0.55, 0);
      rSlope2.rotation.z = -0.36;
      rSlope2.castShadow = true;
      g.add(rSlope, rSlope2);

      // Arched entrance & upper shuttered windows
      const darkMat = tMat(new THREE.MeshStandardMaterial({ color: 0x1b120e, roughness: 0.95 }));
      const door = new THREE.Mesh(tGeo(new THREE.BoxGeometry(Math.min(1.5, w * 0.26), Math.min(2.4, h * 0.52), 0.16)), darkMat);
      door.position.set(0, Math.min(1.2, h * 0.26), d / 2 + 0.03);
      g.add(door);

      if (h >= 4.2) {
        [-w * 0.24, w * 0.24].forEach((wx) => {
          const win = new THREE.Mesh(tGeo(new THREE.BoxGeometry(0.85, 0.95, 0.15)), darkMat);
          win.position.set(wx, h * 0.7, d / 2 + 0.03);
          const sill = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.05, 0.12, 0.28)), woodMat);
          sill.position.set(wx, h * 0.7 - 0.5, d / 2 + 0.08);
          g.add(win, sill);
        });
      }
      return g;
    };

    root.add(buildDomus(-15.5, 6.2, 6.8, 4.6, 6.8, 0, 0.2));
    root.add(buildDomus(-14.2, 14.5, 6.2, 4.1, 5.8, 2, 0.1));
    root.add(buildDomus(17.8, -5.5, 7.2, 5.1, 7.0, 1, -0.15));
    root.add(buildDomus(17.2, 6.8, 6.4, 4.4, 6.5, 3, -0.08));
    root.add(buildDomus(15.6, 15.6, 6.2, 4.2, 5.8, 0, -0.18));
    root.add(buildDomus(-17.8, -13.5, 7.6, 5.0, 6.8, 3, 0.34));
    root.add(buildDomus(13.8, -15.8, 7.0, 4.8, 6.4, 2, -0.26));
    root.add(buildDomus(-6.8, -18.5, 6.0, 3.8, 5.6, 1, 0.12));

    // ------------------------------------------------------------------------
    // Distant Roman Aqueduct Arcade Crossing the Plain Toward Vesuvius
    // ------------------------------------------------------------------------
    const aqueduct = new THREE.Group();
    aqueduct.position.set(-6, 0, -25.5);
    aqueduct.rotation.y = 0.09;
    const aqPillarGeo = tGeo(new THREE.BoxGeometry(1.1, 6.4, 1.3));
    const aqArchGeo = tGeo(new THREE.TorusGeometry(2.1, 0.48, 8, 16, Math.PI));
    for (let i = -5; i <= 5; i += 1) {
      const px = i * 5.2;
      const pil = new THREE.Mesh(aqPillarGeo, warmStoneMat);
      pil.position.set(px, 3.2, 0);
      pil.castShadow = true;
      pil.receiveShadow = true;
      aqueduct.add(pil);
      if (i < 5) {
        const ar = new THREE.Mesh(aqArchGeo, warmStoneMat);
        ar.position.set(px + 2.6, 4.8, 0);
        aqueduct.add(ar);
      }
    }
    const channel = new THREE.Mesh(tGeo(new THREE.BoxGeometry(58, 1.35, 1.55)), warmStoneMat);
    channel.position.set(0, 7.25, 0);
    channel.castShadow = true;
    aqueduct.add(channel);
    root.add(aqueduct);

    // ------------------------------------------------------------------------
    // Sculpted Mediterranean Stone Pines & Swaying Tuscan Cypresses
    // ------------------------------------------------------------------------
    const barkMat = tMat(new THREE.MeshStandardMaterial({ color: 0x5c3e2c, roughness: 0.94 }));
    const pineMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2a522a, roughness: 0.86 }));
    const cypressMat = tMat(new THREE.MeshStandardMaterial({ color: 0x1e4022, roughness: 0.88 }));

    const addStonePine = (x, z, s = 1) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.scale.setScalar(s);
      const trunk = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.16, 0.28, 4.2, 10)), barkMat);
      trunk.position.y = 2.1;
      trunk.rotation.z = 0.05;
      trunk.castShadow = true;
      g.add(trunk);

      const canopyGroup = new THREE.Group();
      canopyGroup.position.set(0.12, 4.2, 0);
      [
        [0, 0.35, 0, 1.9, 0.52],
        [-1.0, 0.1, 0.7, 1.35, 0.44],
        [1.1, 0.18, -0.5, 1.4, 0.46],
        [0.2, 0.55, 0.9, 1.25, 0.42],
      ].forEach(([cx, cy, cz, rx, ry]) => {
        const puff = new THREE.Mesh(tGeo(new THREE.DodecahedronGeometry(1, 1)), pineMat);
        puff.position.set(cx, cy, cz);
        puff.scale.set(rx, ry, rx * 0.94);
        puff.castShadow = true;
        canopyGroup.add(puff);
      });
      g.add(canopyGroup);
      root.add(g);
      foliageTrees.push({ pivot: canopyGroup, phase: hash(x + z) * 6.28, swayAmp: 0.05 });
    };

    const addCypress = (x, z, s = 1) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.scale.setScalar(s);
      const t = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.08, 0.14, 1.4, 8)), barkMat);
      t.position.y = 0.7;
      const body = new THREE.Mesh(tGeo(new THREE.ConeGeometry(0.68, 5.4, 10)), cypressMat);
      body.position.y = 3.8;
      body.castShadow = true;
      g.add(t, body);
      root.add(g);
      foliageTrees.push({ pivot: g, phase: hash(x * 2 + z) * 6.28, swayAmp: 0.07 });
    };

    addStonePine(-17.5, 0.5, 1.15);
    addStonePine(19.5, 0.2, 1.22);
    addStonePine(-12.5, -18.5, 1.08);
    addStonePine(9.2, -19.2, 1.12);
    addStonePine(-22.0, -9.2, 1.3);
    addStonePine(22.8, -11.5, 1.18);

    [
      [-15.2, -5.5, 1.05], [-16.0, -7.8, 0.92], [15.4, -10.4, 1.1],
      [16.2, -12.6, 0.95], [-4.8, -14.8, 0.88], [8.8, -14.2, 0.94],
      [-20.5, 11.2, 1.05], [20.5, 11.4, 1.0],
    ].forEach(([x, z, s]) => addCypress(x, z, s));

    // Soaring Mediterranean Birds (peaceful in Ch. 1, bolting in Ch. 2!)
    const wingGeo = tGeo(new THREE.PlaneGeometry(0.55, 0.18));
    const birdMat = tMat(new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide }));
    for (let i = 0; i < 9; i += 1) {
      const bg = new THREE.Group();
      const lw = new THREE.Mesh(wingGeo, birdMat);
      lw.position.x = -0.26;
      const rw = new THREE.Mesh(wingGeo, birdMat);
      rw.position.x = 0.26;
      bg.add(lw, rw);
      root.add(bg);
      birds.push({
        group: bg,
        lw,
        rw,
        angle: (i / 9) * Math.PI * 2,
        radius: 10 + hash(i * 5.1) * 14,
        alt: 12 + hash(i * 3.3) * 7,
        phase: i * 1.1,
      });
    }
  }

  // --------------------------------------------------------------------------
  // 26 Articulated Expressive Roman Citizens (Multi-Joint Rigs & Choreography)
  // --------------------------------------------------------------------------
  function buildRomanCitizens() {
    const shared = {
      hips: tGeo(new THREE.CylinderGeometry(0.22, 0.24, 0.24, 12)),
      torso: tGeo(new THREE.CylinderGeometry(0.24, 0.21, 0.56, 12)),
      skirt: tGeo(new THREE.CylinderGeometry(0.23, 0.34, 0.66, 12)),
      stola: tGeo(new THREE.CylinderGeometry(0.22, 0.38, 0.92, 14)),
      togaSash: tGeo(new THREE.BoxGeometry(0.46, 0.56, 0.32)),
      clavus: tGeo(new THREE.BoxGeometry(0.08, 0.58, 0.35)),
      cape: tGeo(new THREE.PlaneGeometry(0.54, 0.88)),
      head: tGeo(new THREE.SphereGeometry(0.185, 14, 14)),
      hair: tGeo(new THREE.SphereGeometry(0.195, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58)),
      bun: tGeo(new THREE.SphereGeometry(0.09, 10, 10)),
      upperArm: tGeo(new THREE.CylinderGeometry(0.062, 0.055, 0.29, 8)),
      foreArm: tGeo(new THREE.CylinderGeometry(0.052, 0.044, 0.27, 8)),
      upperLeg: tGeo(new THREE.CylinderGeometry(0.082, 0.068, 0.36, 8)),
      lowerLeg: tGeo(new THREE.CylinderGeometry(0.064, 0.052, 0.36, 8)),
      helmet: tGeo(new THREE.SphereGeometry(0.205, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56)),
      crest: tGeo(new THREE.BoxGeometry(0.07, 0.22, 0.38)),
      spear: tGeo(new THREE.CylinderGeometry(0.024, 0.024, 2.25, 6)),
      amphora: tGeo(new THREE.CylinderGeometry(0.06, 0.16, 0.56, 10)),
    };

    const bronzeMat = tMat(new THREE.MeshStandardMaterial({ color: 0xb08a4e, roughness: 0.32, metalness: 0.78 }));
    const crestMat = tMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.58 }));
    const terraMat = tMat(new THREE.MeshStandardMaterial({ color: 0xc26337, roughness: 0.68 }));

    const createRig = (spec) => {
      const g = new THREE.Group();
      g.scale.setScalar(spec.scale);

      const tunicMat = tMat(new THREE.MeshStandardMaterial({ color: spec.tunic, roughness: 0.78 }));
      const accentMat = tMat(new THREE.MeshStandardMaterial({ color: spec.accent, roughness: 0.72, side: THREE.DoubleSide }));
      const skinMat = tMat(new THREE.MeshStandardMaterial({ color: spec.skin || 0xe2ae86, roughness: 0.66 }));
      const hairMat = tMat(new THREE.MeshStandardMaterial({ color: spec.hair || 0x2b1c14, roughness: 0.86 }));

      const bodyPivot = new THREE.Group();
      bodyPivot.position.y = 0.74;
      g.add(bodyPivot);

      // Torso & Clothing by Roman role
      const torso = new THREE.Mesh(shared.torso, spec.role === 'guard' ? bronzeMat : tunicMat);
      torso.position.y = 0.34;
      torso.castShadow = true;
      bodyPivot.add(torso);

      if (spec.role === 'matrona') {
        const stola = new THREE.Mesh(shared.stola, tunicMat);
        stola.position.y = -0.2;
        stola.castShadow = true;
        const palla = new THREE.Mesh(shared.togaSash, accentMat);
        palla.position.set(0.02, 0.36, 0.03);
        palla.rotation.z = 0.36;
        bodyPivot.add(stola, palla);
      } else {
        const skirt = new THREE.Mesh(shared.skirt, spec.role === 'senator' ? tunicMat : accentMat);
        skirt.position.y = -0.06;
        skirt.castShadow = true;
        bodyPivot.add(skirt);
        if (spec.role === 'senator') {
          const sash = new THREE.Mesh(shared.togaSash, tunicMat);
          sash.position.set(0.03, 0.36, 0.04);
          sash.rotation.z = 0.42;
          const stripe = new THREE.Mesh(shared.clavus, crestMat);
          stripe.position.set(-0.08, 0.36, 0.06);
          stripe.rotation.z = 0.35;
          bodyPivot.add(sash, stripe);
        }
      }

      // Flowing cape / cloak pivot on shoulders
      let capePivot = null;
      if (spec.role === 'guard' || spec.role === 'senator' || spec.role === 'matrona') {
        capePivot = new THREE.Group();
        capePivot.position.set(0, 0.6, -0.18);
        const capeMesh = new THREE.Mesh(shared.cape, accentMat);
        capeMesh.position.y = -0.44;
        capeMesh.castShadow = true;
        capePivot.add(capeMesh);
        bodyPivot.add(capePivot);
      }

      // Head & Hair / Helmet
      const headPivot = new THREE.Group();
      headPivot.position.y = 0.8;
      const head = new THREE.Mesh(shared.head, skinMat);
      head.castShadow = true;
      headPivot.add(head);
      if (spec.role === 'guard') {
        const helm = new THREE.Mesh(shared.helmet, bronzeMat);
        helm.position.y = 0.05;
        const crest = new THREE.Mesh(shared.crest, crestMat);
        crest.position.y = 0.28;
        headPivot.add(helm, crest);
      } else {
        const hair = new THREE.Mesh(shared.hair, hairMat);
        hair.position.set(0, 0.05, -0.02);
        headPivot.add(hair);
        if (spec.role === 'matrona') {
          const bun = new THREE.Mesh(shared.bun, hairMat);
          bun.position.set(0, 0.04, -0.2);
          headPivot.add(bun);
        }
      }
      bodyPivot.add(headPivot);

      // Articulated Left & Right Arms (Shoulder + Elbow)
      const makeArm = (side) => {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.28, 0.56, 0);
        const upper = new THREE.Mesh(shared.upperArm, tunicMat);
        upper.position.y = -0.14;
        upper.castShadow = true;
        shoulder.add(upper);

        const elbow = new THREE.Group();
        elbow.position.y = -0.28;
        const fore = new THREE.Mesh(shared.foreArm, skinMat);
        fore.position.y = -0.13;
        elbow.add(fore);
        shoulder.add(elbow);
        bodyPivot.add(shoulder);
        return { shoulder, elbow };
      };
      const leftArm = makeArm(-1);
      const rightArm = makeArm(1);

      if (spec.role === 'guard') {
        const spear = new THREE.Mesh(shared.spear, bronzeMat);
        spear.position.set(0.05, -0.05, 0.14);
        spear.rotation.x = 0.2;
        rightArm.elbow.add(spear);
      } else if (spec.role === 'merchant') {
        const amp = new THREE.Mesh(shared.amphora, terraMat);
        amp.position.set(0.06, -0.1, 0.18);
        amp.rotation.x = 0.5;
        rightArm.elbow.add(amp);
      }

      // Articulated Legs (Hip + Knee)
      const makeLeg = (side) => {
        const hip = new THREE.Group();
        hip.position.set(side * 0.11, 0.72, 0);
        const upper = new THREE.Mesh(shared.upperLeg, skinMat);
        upper.position.y = -0.18;
        upper.castShadow = true;
        hip.add(upper);

        const knee = new THREE.Group();
        knee.position.y = -0.36;
        const lower = new THREE.Mesh(shared.lowerLeg, skinMat);
        lower.position.y = -0.18;
        knee.add(lower);
        hip.add(knee);
        g.add(hip);
        return { hip, knee };
      };
      const leftLeg = makeLeg(-1);
      const rightLeg = makeLeg(1);

      return { group: g, bodyPivot, headPivot, capePivot, leftArm, rightArm, leftLeg, rightLeg };
    };

    // 26 Citizens with tailored Forum choreography (talking, strolling, tending tavern, sheltering!)
    const specs = [
      // Conversing pair near Fountain
      { x: -0.2, z: 6.2, role: 'senator', tunic: 0xf4f0e6, accent: 0x991b1b, scale: 1.04, mode: 'talk', face: -1.35, shelter: false, fx: 0.22, fz: 0.95 },
      { x: 0.9, z: 6.0, role: 'matrona', tunic: 0x0f766e, accent: 0xf5d0a9, scale: 0.96, mode: 'talk', face: 1.75, shelter: true, sx: 10.6, sz: 4.2, fx: 0.45, fz: 0.8 },
      // Thermopolium tavern keeper + customers
      { x: 8.6, z: 7.4, role: 'merchant', tunic: 0xb45309, accent: 0xfde68a, scale: 1.0, mode: 'talk', face: -1.55, shelter: true, sx: 10.9, sz: 6.5, fx: 0.2, fz: 0.75 },
      { x: 6.4, z: 7.2, role: 'citizen', tunic: 0xd97706, accent: 0x78350f, scale: 0.98, mode: 'talk', face: 1.5, shelter: true, sx: 10.8, sz: 7.8, fx: 0.25, fz: 0.82 },
      { x: 6.2, z: 8.3, role: 'matrona', tunic: 0x9f1239, accent: 0xfef3c7, scale: 0.94, mode: 'talk', face: 1.1, shelter: true, sx: 10.6, sz: 8.9, fx: 0.18, fz: 0.85 },
      // Guards at Temple steps & Triumphal Arch
      { x: -3.4, z: 1.8, role: 'guard', tunic: 0x8f2920, accent: 0xb91c1c, scale: 1.08, mode: 'guard', face: 0.35, shelter: false, fx: -0.15, fz: 0.92 },
      { x: -1.6, z: -2.2, role: 'guard', tunic: 0x8f2920, accent: 0xb91c1c, scale: 1.07, mode: 'guard', face: 0.25, shelter: false, fx: 0.1, fz: 0.95 },
      { x: 5.2, z: -9.8, role: 'guard', tunic: 0x8f2920, accent: 0xb91c1c, scale: 1.06, mode: 'guard', face: 0.0, shelter: true, sx: 10.6, sz: -7.0, fx: 0.2, fz: 0.95 },
      { x: -0.2, z: -9.8, role: 'guard', tunic: 0x8f2920, accent: 0xb91c1c, scale: 1.06, mode: 'guard', face: 0.15, shelter: false, fx: -0.22, fz: 0.96 },
      // Walking merchants & citizens on Via dell'Abbondanza
      { x: 2.2, z: 1.5, role: 'merchant', tunic: 0xa16207, accent: 0xfef3c7, scale: 1.0, mode: 'walk', walkR: 2.6, shelter: false, fx: 0.12, fz: 0.98 },
      { x: 3.1, z: -3.2, role: 'senator', tunic: 0xf8f6f0, accent: 0x991b1b, scale: 1.05, mode: 'walk', walkR: 2.2, shelter: true, sx: 10.8, sz: -2.5, fx: 0.35, fz: 0.86 },
      { x: 1.5, z: 10.6, role: 'matrona', tunic: 0x1d4ed8, accent: 0xf1f5f9, scale: 0.95, mode: 'walk', walkR: 2.1, shelter: false, fx: -0.18, fz: 0.95 },
      { x: 2.1, z: 11.4, role: 'child', tunic: 0x65a30d, accent: 0xfef08a, scale: 0.68, mode: 'walk', walkR: 1.8, shelter: false, fx: -0.14, fz: 0.96 },
      { x: 4.4, z: 3.6, role: 'citizen', tunic: 0x475569, accent: 0xe2e8f0, scale: 1.01, mode: 'walk', walkR: 2.4, shelter: true, sx: 10.7, sz: 1.8, fx: 0.4, fz: 0.8 },
      { x: -4.2, z: 9.8, role: 'matrona', tunic: 0x7e22ce, accent: 0xf5d0fe, scale: 0.94, mode: 'walk', walkR: 1.9, shelter: false, fx: -0.25, fz: 0.92 },
      { x: -3.4, z: 10.4, role: 'child', tunic: 0xea580c, accent: 0xffedd5, scale: 0.66, mode: 'walk', walkR: 1.8, shelter: false, fx: -0.22, fz: 0.94 },
      { x: 7.4, z: -1.4, role: 'merchant', tunic: 0x7c2d12, accent: 0xfde68a, scale: 1.02, mode: 'walk', walkR: 2.0, shelter: true, sx: 10.8, sz: -0.5, fx: 0.25, fz: 0.88 },
      { x: 8.1, z: 2.2, role: 'citizen', tunic: 0x0e7490, accent: 0xcffafe, scale: 0.97, mode: 'talk', face: -1.1, shelter: true, sx: 10.6, sz: 0.8, fx: 0.2, fz: 0.86 },
      { x: -5.8, z: 4.5, role: 'senator', tunic: 0xf1ede2, accent: 0x991b1b, scale: 1.05, mode: 'walk', walkR: 1.8, shelter: false, fx: 0.08, fz: 0.94 },
      { x: 0.4, z: -5.8, role: 'merchant', tunic: 0xb45309, accent: 0xfffbeb, scale: 1.0, mode: 'walk', walkR: 2.3, shelter: false, fx: 0.05, fz: 1.02 },
      { x: 3.6, z: 13.8, role: 'matrona', tunic: 0xbe123c, accent: 0xffe4e6, scale: 0.95, mode: 'walk', walkR: 1.7, shelter: false, fx: 0.14, fz: 0.88 },
      { x: -1.2, z: 13.2, role: 'citizen', tunic: 0x3f6212, accent: 0xecfccb, scale: 1.0, mode: 'walk', walkR: 2.0, shelter: false, fx: -0.1, fz: 0.9 },
      { x: 5.5, z: -5.2, role: 'merchant', tunic: 0x92400e, accent: 0xfef3c7, scale: 0.99, mode: 'walk', walkR: 2.1, shelter: true, sx: 10.8, sz: -4.8, fx: 0.3, fz: 0.88 },
      { x: 2.7, z: 4.8, role: 'child', tunic: 0x0284c7, accent: 0xe0f2fe, scale: 0.7, mode: 'walk', walkR: 2.0, shelter: false, fx: 0.16, fz: 0.96 },
      { x: -6.5, z: 11.4, role: 'merchant', tunic: 0x854d0e, accent: 0xfef9c3, scale: 1.01, mode: 'talk', face: 0.7, shelter: false, fx: -0.12, fz: 0.86 },
      { x: 9.2, z: -6.4, role: 'matrona', tunic: 0x9a3412, accent: 0xffedd5, scale: 0.95, mode: 'walk', walkR: 1.6, shelter: true, sx: 10.7, sz: -6.2, fx: 0.15, fz: 0.84 },
    ];

    specs.forEach((spec, idx) => {
      const rig = createRig(spec);
      rig.group.position.set(spec.x, 0.12, spec.z);
      root.add(rig.group);
      citizens.push({
        ...rig,
        ...spec,
        phase: idx * 0.77,
      });
    });
  }

  // --------------------------------------------------------------------------
  // Volumetric Plinian Ash Column, Umbrella, Forked Lightning, Bombs & Surge
  // --------------------------------------------------------------------------
  function buildVolcanicPhenomena() {
    // 1. Pre-eruption white steam wisps rising from crater (Chapter 2)
    for (let i = 0; i < 16; i += 1) {
      const sm = tMat(
        new THREE.SpriteMaterial({
          map: cloudTex,
          color: 0xd8dce0,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      const sp = new THREE.Sprite(sm);
      root.add(sp);
      steamWisps.push({ sprite: sp, mat: sm, offset: (i / 16) * 5.0, drift: (hash(i * 6.7) - 0.5) * 4.5 });
    }

    // 2. Volumetric Plinian Eruption Column (84 layered billowing sprites!)
    for (let i = 0; i < 84; i += 1) {
      const heightNorm = i / 83;
      const col = new THREE.Color();
      if (heightNorm < 0.24) {
        col.setHex(0xd9480f).lerp(new THREE.Color(0x542c22), heightNorm / 0.24);
      } else {
        col.setHex(0x473a38).lerp(new THREE.Color(0x252022), (heightNorm - 0.24) / 0.76);
      }
      const sm = tMat(
        new THREE.SpriteMaterial({
          map: cloudTex,
          color: col,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      const sp = new THREE.Sprite(sm);
      root.add(sp);
      plumeSprites.push({
        sprite: sp,
        mat: sm,
        baseColor: col.clone(),
        heightNorm,
        seed: hash(i * 11.3),
        angle: hash(i * 4.9) * Math.PI * 2,
      });
    }

    // 3. Pliny's Iconic Mediterranean Pine-Tree Umbrella Canopy (72 sprites)
    for (let i = 0; i < 72; i += 1) {
      const ring = (i % 4) / 3;
      const col = new THREE.Color(0x2b2526).lerp(new THREE.Color(0x181517), ring);
      const sm = tMat(
        new THREE.SpriteMaterial({
          map: cloudTex,
          color: col,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      const sp = new THREE.Sprite(sm);
      root.add(sp);
      umbrellaSprites.push({
        sprite: sp,
        mat: sm,
        baseColor: col.clone(),
        angle: (i / 72) * Math.PI * 2 + hash(i * 3.1) * 0.4,
        ring,
        seed: hash(i * 15.7),
      });
    }

    // 4. Multi-Branch Forked Volcanic Lightning Bolts
    const coreBoltMat = tMat(new THREE.LineBasicMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0 }));
    const glowBoltMat = tMat(new THREE.LineBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0 }));
    for (let b = 0; b < 6; b += 1) {
      const g = new THREE.Group();
      const baseX = (b - 2.5) * 4.4;
      let cx = baseX;
      let cy = 25 + (b % 3) * 3.2;
      let cz = -48 + (hash(b * 7.1) - 0.5) * 8;
      const mainPts = [new THREE.Vector3(cx, cy, cz)];
      for (let s = 1; s <= 10; s += 1) {
        cx += (hash(b * 23 + s * 5) - 0.5) * 3.8;
        cy += 2.1 + hash(b * 11 + s) * 0.8;
        cz += (hash(b * 17 + s * 3) - 0.5) * 2.8;
        mainPts.push(new THREE.Vector3(cx, cy, cz));

        // Add jagged secondary fork branch
        if (s === 4 || s === 7) {
          const fPts = [new THREE.Vector3(cx, cy, cz)];
          let fx = cx;
          let fy = cy;
          let fz = cz;
          for (let k = 0; k < 4; k += 1) {
            fx += (s === 4 ? -1 : 1) * (1.2 + hash(b * 9 + k) * 1.4);
            fy += 0.7 - k * 0.45;
            fz += (hash(b * 13 + k) - 0.5) * 1.5;
            fPts.push(new THREE.Vector3(fx, fy, fz));
          }
          g.add(new THREE.Line(tGeo(new THREE.BufferGeometry().setFromPoints(fPts)), glowBoltMat));
        }
      }
      g.add(new THREE.Line(tGeo(new THREE.BufferGeometry().setFromPoints(mainPts)), coreBoltMat));
      root.add(g);
      lightningGroups.push({ group: g, triggerAt: [39.7, 42.1, 44.5, 51.2, 66.2, 70.4][b] });
    }
    lightningGroups.coreMat = coreBoltMat;
    lightningGroups.glowMat = glowBoltMat;

    // 5. Incandescent Arcing Lava Bombs with Glowing Trails (32 bombs)
    const bombGeo = tGeo(new THREE.SphereGeometry(0.28, 8, 8));
    const bombCoreMat = tMat(new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0 }));
    for (let i = 0; i < 32; i += 1) {
      const g = new THREE.Group();
      const core = new THREE.Mesh(bombGeo, bombCoreMat);
      const glow = new THREE.Sprite(
        tMat(
          new THREE.SpriteMaterial({
            map: emberTex,
            color: 0xff621a,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      );
      glow.scale.set(2.2, 2.2, 1);
      g.add(core, glow);
      root.add(g);
      lavaBombs.push({
        group: g,
        glowMat: glow.material,
        angle: hash(i * 5.7) * Math.PI * 2,
        speed: 4.5 + hash(i * 8.3) * 8.5,
        vy: 12 + hash(i * 3.9) * 11,
        offset: hash(i * 14.1) * 3.6,
      });
    }
    lavaBombs.coreMat = bombCoreMat;

    // 6. Dual-Layer Falling Ash/Lapilli & Swirling Glowing Embers (1,600 particles)
    const ashCount = 1100;
    const ashPos = new Float32Array(ashCount * 3);
    for (let i = 0; i < ashCount; i += 1) {
      const bx = (hash(i * 2.1) - 0.5) * 95;
      const by = hash(i * 3.7) * 52;
      const bz = (hash(i * 5.3) - 0.5) * 95 - 10;
      ashPos[i * 3] = bx;
      ashPos[i * 3 + 1] = by;
      ashPos[i * 3 + 2] = bz;
      ashBase.push({ x: bx, y: by, z: bz, fall: 3.4 + hash(i * 7.3) * 5.6, drift: (hash(i * 13.7) - 0.5) * 2.4 });
    }
    const ashGeo = tGeo(new THREE.BufferGeometry());
    ashGeo.setAttribute('position', new THREE.BufferAttribute(ashPos, 3));
    const ashMat = tMat(
      new THREE.PointsMaterial({
        color: 0xb8b2ad,
        size: 0.34,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    ashFlakes = new THREE.Points(ashGeo, ashMat);
    root.add(ashFlakes);

    const embCount = 500;
    const embPos = new Float32Array(embCount * 3);
    for (let i = 0; i < embCount; i += 1) {
      const bx = (hash(i * 4.3 + 10) - 0.5) * 78;
      const by = hash(i * 6.1 + 10) * 44;
      const bz = (hash(i * 8.9 + 10) - 0.5) * 76 - 6;
      embPos[i * 3] = bx;
      embPos[i * 3 + 1] = by;
      embPos[i * 3 + 2] = bz;
      emberBase.push({ x: bx, y: by, z: bz, fall: 4.5 + hash(i * 9.7) * 7.2, swirl: (hash(i * 15.1) - 0.5) * 3.2 });
    }
    const embGeo = tGeo(new THREE.BufferGeometry());
    embGeo.setAttribute('position', new THREE.BufferAttribute(embPos, 3));
    const embMat = tMat(
      new THREE.PointsMaterial({
        map: emberTex,
        color: 0xff8c38,
        size: 0.85,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    emberPoints = new THREE.Points(embGeo, embMat);
    root.add(emberPoints);

    // 7. Volumetric Rolling Pyroclastic Surge (110 turbulent billowing ash/ember clouds!)
    for (let i = 0; i < 110; i += 1) {
      const isGlowingCore = i % 4 === 0;
      const col = isGlowingCore ? new THREE.Color(0xd9480f) : new THREE.Color(0x282120);
      const sm = tMat(
        new THREE.SpriteMaterial({
          map: cloudTex,
          color: col,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: isGlowingCore ? THREE.AdditiveBlending : THREE.NormalBlending,
        })
      );
      const sp = new THREE.Sprite(sm);
      root.add(sp);
      surgeSprites.push({
        sprite: sp,
        mat: sm,
        isGlowingCore,
        lane: (hash(i * 6.3) - 0.5) * 52,
        lag: hash(i * 12.9) * 16,
        seed: hash(i * 19.3),
      });
    }
  }

  function init() {
    if (controls) {
      prevMaxPolar = controls.maxPolarAngle;
      controls.maxPolarAngle = Math.PI * 0.492;
    }

    cloudTex = tTex(makeCloudSpriteTexture(THREE));
    emberTex = tTex(makeEmberSpriteTexture(THREE));

    fogDay = new THREE.Color(0x9bc4e6);
    fogAmber = new THREE.Color(0x6e3a21);
    fogAsh = new THREE.Color(0x1b1516);
    fogTwilight = new THREE.Color(0x2d2426);
    tmpFogColor = new THREE.Color();

    scene.background = fogDay.clone();
    scene.fog = new THREE.FogExp2(0x9bc4e6, 0.0052);

    // Cinema Lighting Rig with Real Soft Shadows
    hemiLight = new THREE.HemisphereLight(0xd8eeff, 0x7b6950, 0.92);
    sunLight = new THREE.DirectionalLight(0xfff1d6, 2.55);
    sunLight.position.set(36, 42, 32);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 140;
    sunLight.shadow.camera.left = -36;
    sunLight.shadow.camera.right = 36;
    sunLight.shadow.camera.top = 36;
    sunLight.shadow.camera.bottom = -36;
    sunLight.shadow.bias = -0.0005;

    bounceLight = new THREE.DirectionalLight(0xf6c992, 0.48);
    bounceLight.position.set(-28, 12, -24);

    craterLight = new THREE.PointLight(0xff4a12, 0, 150, 1.25);
    craterLight.position.set(0, 27, -48);

    lightningLight = new THREE.PointLight(0xd8ecff, 0, 180, 1.0);
    lightningLight.position.set(0, 38, -44);

    magmaLight = new THREE.PointLight(0xff3300, 0, 48, 1.4);
    magmaLight.position.set(0, 5, -36);

    root.add(hemiLight, sunLight, bounceLight, craterLight, lightningLight, magmaLight);

    buildSkyDome();
    buildBayOfNaples();
    buildVesuviusTerrain();
    buildPompeiiCity();
    buildRomanCitizens();
    buildVolcanicPhenomena();

    // High-DPI Contextual 3D Labels
    labels.vesuvio = makeLabelSprite(THREE, 'MONTE VESUVIO • 79 d.C.', '#E50914');
    labels.vesuvio.sprite.position.set(0, 29.5, -50);

    labels.forum = makeLabelSprite(THREE, 'FORO DI POMPEI • TEMPIO DI GIOVE', '#38BDF8');
    labels.forum.sprite.position.set(-9.5, 15.2, -4.2);

    labels.magma = makeLabelSprite(THREE, 'CAMERA MAGMATICA IN PRESSIONE', '#F97316');
    labels.magma.sprite.position.set(0, 14.5, -36);

    labels.plinian = makeLabelSprite(THREE, 'COLONNA PLINIANA (~30 km)', '#F59E0B');
    labels.plinian.sprite.position.set(0, 44.0, -44);

    labels.lapilli = makeLabelSprite(THREE, 'PIOGGIA DI POMICE E LAPILLI', '#FB923C');
    labels.lapilli.sprite.position.set(2.4, 9.8, 4.0);

    labels.surge = makeLabelSprite(THREE, 'FLUSSO PIROCLASTICO (~500 °C • >100 km/h)', '#EF4444');
    labels.surge.sprite.position.set(0, 13.5, -20);

    Object.values(labels).forEach((l) => root.add(l.sprite));
    scene.add(root);
  }

  function update(timeSec) {
    // 1. Atmospheric Sky, Fog & Sunlight Progression
    const toAmber = smoothstep(26, 38, timeSec);
    const toAsh = smoothstep(42, 58, timeSec);
    const toTwilight = smoothstep(79, 88, timeSec);
    const eruptIntensity = smoothstep(30.4, 32.5, timeSec) * (1 - 0.5 * toTwilight);

    // Multi-flash volcanic lightning envelope
    let flashTotal = 0;
    lightningGroups.forEach((lg) => {
      const f = smoothWindow(timeSec, lg.triggerAt, lg.triggerAt + 0.06, lg.triggerAt + 0.22, lg.triggerAt + 0.42);
      lg.group.visible = f > 0.01;
      flashTotal = Math.max(flashTotal, f);
    });
    if (lightningGroups.coreMat) lightningGroups.coreMat.opacity = flashTotal;
    if (lightningGroups.glowMat) lightningGroups.glowMat.opacity = flashTotal * 0.72;
    if (lightningLight) lightningLight.intensity = flashTotal * 220;

    if (skyMat) {
      skyMat.uniforms.uPhaseAmber.value = toAmber;
      skyMat.uniforms.uPhaseAsh.value = toAsh;
      skyMat.uniforms.uPhaseTwilight.value = toTwilight;
      skyMat.uniforms.uLightning.value = flashTotal;
      skyMat.uniforms.uCraterGlow.value = eruptIntensity * (0.85 + Math.sin(timeSec * 6.5) * 0.15);
      skyMat.uniforms.uTime.value = timeSec;
    }
    if (seaMat) {
      seaMat.uniforms.uTime.value = timeSec;
      seaMat.uniforms.uPhaseAsh.value = toAsh;
      seaMat.uniforms.uCraterGlow.value = eruptIntensity;
    }

    tmpFogColor.copy(fogDay).lerp(fogAmber, toAmber).lerp(fogAsh, toAsh).lerp(fogTwilight, toTwilight);
    if (scene.background) scene.background.copy(tmpFogColor);
    if (scene.fog) {
      scene.fog.color.copy(tmpFogColor);
      const surgeThick = smoothWindow(timeSec, 65.5, 74, 79, 86);
      scene.fog.density = lerp(0.0046, 0.0155, toAsh) + surgeThick * 0.014;
    }

    if (sunLight) sunLight.intensity = lerp(2.55, 0.36, toAsh) + toTwilight * 0.34;
    if (hemiLight) hemiLight.intensity = lerp(0.92, 0.32, toAsh) + toTwilight * 0.24;
    if (craterLight) craterLight.intensity = eruptIntensity * (155 + Math.sin(timeSec * 8.4) * 28);

    // 2. Subtle Seismic & Blast Tremor (applied to root so OrbitControls stays rock steady)
    const quake =
      smoothWindow(timeSec, 16.5, 19.5, 29.5, 31.0) * 0.12 +
      smoothWindow(timeSec, 31.0, 31.6, 39.0, 44.0) * 0.24 +
      smoothWindow(timeSec, 64.0, 65.5, 75.0, 78.5) * 0.2;
    root.position.x = Math.sin(timeSec * 37) * quake;
    root.position.y = Math.cos(timeSec * 43) * quake * 0.45;

    // 3. Lava Pool, Fissures, Magma Conduit & Seismic Shockwaves
    const magmaW = smoothWindow(timeSec, 16.0, 19.0, 29.5, 33.0);
    if (lavaMat) {
      lavaMat.uniforms.uTime.value = timeSec;
      lavaMat.uniforms.uIntensity.value = Math.max(magmaW * 0.6, eruptIntensity);
    }
    lavaStreamMeshes.forEach((m, idx) => {
      const flowW = smoothstep(32 + idx * 1.5, 39 + idx * 1.5, timeSec) * (1 - 0.55 * toTwilight);
      m.material.opacity = flowW * (0.72 + Math.sin(timeSec * 5.2 + idx) * 0.18);
    });
    if (magmaConduitGroup) {
      const pulse = 1 + Math.sin(timeSec * 4.2) * 0.07;
      magmaConduitGroup.scale.setScalar(pulse);
      magmaConduitGroup.userData.mat.opacity = magmaW * 0.52;
    }
    if (magmaLight) magmaLight.intensity = magmaW * 68;

    seismicRings.forEach((sr) => {
      if (magmaW <= 0.01) {
        sr.mat.opacity = 0;
        return;
      }
      const cyc = ((timeSec + sr.offset) % 3.2) / 3.2;
      sr.mesh.scale.setScalar(2 + cyc * 32);
      sr.mat.opacity = magmaW * (1 - cyc) * 0.65;
    });

    // 4. Brazier Flames, Fountain Water Jet, Wind-Swept Trees & Birds
    brazierFlames.forEach((fl, i) => {
      const flick = 0.88 + Math.sin(timeSec * 14 + i * 2.1) * 0.16;
      fl.scale.set(1.05 * flick, 1.45 * flick, 1);
      fl.material.opacity = 1 - smoothstep(72, 78, timeSec);
    });
    if (fountainDrops) {
      const attr = fountainDrops.geometry.attributes.position;
      for (let i = 0; i < 24; i += 1) {
        const u = ((timeSec * 1.8 + i / 24) % 1);
        attr.setXYZ(i, (hash(i * 3.1) - 0.5) * 0.08, 1.32 - u * u * 0.62, -0.84 + u * 0.72);
      }
      attr.needsUpdate = true;
      fountainDrops.material.opacity = 0.88 * (1 - smoothstep(70, 77, timeSec));
    }

    const windPower = 1 + smoothWindow(timeSec, 31, 35, 78, 84) * 3.4;
    foliageTrees.forEach((tr) => {
      tr.pivot.rotation.z = Math.sin(timeSec * (1.2 + windPower * 0.6) + tr.phase) * tr.swayAmp * windPower;
      tr.pivot.rotation.x = smoothWindow(timeSec, 64, 68, 77, 82) * 0.24;
    });

    birds.forEach((b) => {
      const bolt = smoothstep(16.0, 29.0, timeSec);
      const visible = timeSec < 31;
      b.group.visible = visible;
      if (!visible) return;
      const ang = b.angle + timeSec * 0.34;
      const bx = Math.cos(ang) * b.radius - bolt * 42;
      const bz = -6 + Math.sin(ang) * b.radius + bolt * 36;
      const by = b.alt + Math.sin(timeSec * 1.8 + b.phase) * 0.9 + bolt * 10;
      b.group.position.set(bx, by, bz);
      b.group.rotation.y = bolt > 0.1 ? -0.75 : -ang;
      const flap = Math.sin(timeSec * (9.5 + bolt * 9) + b.phase) * 0.55;
      b.lw.rotation.z = flap;
      b.rw.rotation.z = -flap;
    });

    // 5. Pre-eruption Steam Wisps (Chapter 2)
    const steamW = smoothWindow(timeSec, 21.0, 24.5, 31.0, 32.5);
    steamWisps.forEach((sw) => {
      const cyc = ((timeSec * 0.65 + sw.offset) % 5.0) / 5.0;
      sw.sprite.position.set(sw.drift * cyc, 23.2 + cyc * 14, -52 + Math.sin(timeSec + sw.offset) * 1.5);
      const sc = 3.8 + cyc * 7.5;
      sw.sprite.scale.set(sc, sc, 1);
      sw.mat.opacity = steamW * Math.sin(cyc * Math.PI) * 0.62;
    });

    // 6. Volumetric Plinian Eruption Column & Pine Umbrella Canopy
    const plumeGrowth = smoothstep(30.8, 41.5, timeSec);
    const plumeFade = 1 - 0.35 * toTwilight;

    plumeSprites.forEach((p) => {
      const rise = ((p.heightNorm + timeSec * 0.045) % 1.0);
      const appear = smoothstep(rise * 0.78, rise * 0.78 + 0.18, plumeGrowth);
      const y = 23.0 + rise * 28.5;
      const swirlAngle = p.angle + timeSec * 0.22 + rise * 2.4;
      const spread = (1.6 + Math.pow(rise, 1.35) * 6.8) * (0.7 + p.seed * 0.5);
      p.sprite.position.set(Math.cos(swirlAngle) * spread, y, -52 + Math.sin(swirlAngle) * spread * 0.85);
      const sc = (7.2 + rise * 14.5) * (0.78 + p.seed * 0.42);
      p.sprite.scale.set(sc, sc * 0.86, 1);
      p.mat.rotation = p.seed * 6.28 + timeSec * (0.12 * (p.seed > 0.5 ? 1 : -1));

      // Flash tint on lightning or crater fire glow at base
      if (flashTotal > 0.1 && rise > 0.35) {
        p.mat.color.copy(p.baseColor).lerp(new THREE.Color(0xcbd5e1), flashTotal * 0.65);
      } else {
        p.mat.color.copy(p.baseColor);
      }
      p.mat.opacity = appear * plumeFade * 0.78;
    });

    const umbGrowth = smoothstep(35.0, 45.5, timeSec);
    umbrellaSprites.forEach((u) => {
      const ang = u.angle + timeSec * 0.025;
      const rad = (7.5 + u.ring * 29.0) * umbGrowth;
      u.sprite.position.set(
        Math.cos(ang) * rad,
        49.0 + (1 - u.ring) * 3.8 + Math.sin(timeSec * 0.7 + u.seed * 6) * 0.9,
        -50 + Math.sin(ang) * rad * 0.78
      );
      const sc = (13.5 + u.ring * 14.0) * (0.75 + u.seed * 0.45);
      u.sprite.scale.set(sc * 1.35, sc * 0.72, 1);
      u.mat.rotation = u.seed * 6.28 + timeSec * 0.05;
      u.mat.opacity = umbGrowth * plumeFade * 0.74;
    });

    // 7. Arcing Lava Bombs
    const bombW = smoothWindow(timeSec, 31.2, 33.0, 62.0, 66.5);
    if (lavaBombs.coreMat) lavaBombs.coreMat.opacity = bombW;
    lavaBombs.forEach((b) => {
      if (bombW <= 0.01) {
        b.group.visible = false;
        return;
      }
      b.group.visible = true;
      const cyc = (timeSec + b.offset) % 3.6;
      const x = Math.cos(b.angle) * b.speed * cyc;
      const z = -52 + Math.sin(b.angle) * b.speed * cyc;
      const y = 23.4 + b.vy * cyc - 4.9 * cyc * cyc;
      b.group.position.set(x, Math.max(0, y), z);
      const vis = y > 3.5 ? bombW : 0;
      b.glowMat.opacity = vis * 0.92;
    });

    // 8. Falling Ash Flakes & Incandescent Swirling Embers
    const ashW = Math.max(
      smoothWindow(timeSec, 43.0, 49.0, 88.0, 91.0) * 0.82,
      smoothWindow(timeSec, 64.0, 66.0, 79.0, 84.0) * 0.95
    );
    if (ashFlakes) {
      ashFlakes.material.opacity = ashW;
      const attr = ashFlakes.geometry.attributes.position;
      for (let i = 0; i < ashBase.length; i += 1) {
        const p = ashBase[i];
        const y = ((p.y - timeSec * p.fall) % 52 + 52) % 52;
        const x = p.x + Math.sin(timeSec * 0.75 + i) * p.drift;
        attr.setXYZ(i, x, y, p.z);
      }
      attr.needsUpdate = true;
    }

    const embW = Math.max(
      smoothWindow(timeSec, 46.5, 50.0, 64.0, 68.0) * 0.85,
      smoothWindow(timeSec, 64.0, 66.0, 79.5, 86.0) * 0.95
    );
    if (emberPoints) {
      emberPoints.material.opacity = embW;
      const attr = emberPoints.geometry.attributes.position;
      for (let i = 0; i < emberBase.length; i += 1) {
        const p = emberBase[i];
        const y = ((p.y - timeSec * p.fall) % 44 + 44) % 44;
        const x = p.x + Math.sin(timeSec * 1.4 + i) * p.swirl;
        const z = p.z + (timeSec > 64 ? ((timeSec - 64) * 3.5) % 40 : 0);
        attr.setXYZ(i, x, y, z > 32 ? z - 64 : z);
      }
      attr.needsUpdate = true;
    }

    // 9. Volumetric Pyroclastic Surge Racing Downhill into Pompeii (Chapter 5)
    const surgeProg = smoothstep(64.0, 78.2, timeSec);
    const surgeOp = smoothWindow(timeSec, 64.0, 65.8, 78.2, 82.5);
    surgeSprites.forEach((s) => {
      const z = lerp(-46, 26, surgeProg) - s.lag;
      const slopeProg = clamp01((z + 46) / 36);
      const y = Math.max(2.6, lerp(21.0, 3.0, slopeProg)) + Math.sin(timeSec * 2.5 + s.seed * 8) * 1.1;
      const x = s.lane * (0.35 + slopeProg * 0.85);
      s.sprite.position.set(x, y, z);
      const sc = (9.5 + slopeProg * 11.5) * (0.72 + s.seed * 0.55);
      s.sprite.scale.set(sc * 1.25, sc * 0.82, 1);
      s.mat.rotation = s.seed * 6.28 + timeSec * (s.seed > 0.5 ? 0.32 : -0.32);
      s.mat.opacity = surgeOp * (s.isGlowingCore ? 0.56 : 0.84);
    });

    // Ash ground accumulation
    if (ashGroundOverlay) {
      ashGroundOverlay.material.opacity =
        smoothstep(49, 70, timeSec) * 0.48 + smoothstep(74, 84, timeSec) * 0.42;
    }

    // 10. Expressive Articulated Roman Citizens Choreography
    citizens.forEach((c) => {
      if (timeSec >= 76.5) {
        c.group.visible = false;
        return;
      }
      c.group.visible = true;

      if (timeSec < 16.0) {
        // Chapter 1: Vibrant everyday Pompeii Forum life
        c.bodyPivot.position.y = 0.74;
        c.bodyPivot.rotation.x = 0;
        if (c.mode === 'talk') {
          c.group.position.set(c.x, 0.12, c.z);
          c.group.rotation.y = c.face;
          const gest = Math.sin(timeSec * 2.4 + c.phase);
          c.rightArm.shoulder.rotation.set(-0.55 + gest * 0.28, 0, 0.12);
          c.rightArm.elbow.rotation.set(-0.85 + Math.cos(timeSec * 3.1 + c.phase) * 0.25, 0, 0);
          c.leftArm.shoulder.rotation.set(-0.22 - gest * 0.12, 0, -0.08);
          c.leftArm.elbow.rotation.set(-0.45, 0, 0);
          c.headPivot.rotation.set(Math.sin(timeSec * 1.8 + c.phase) * 0.08, Math.cos(timeSec * 1.1 + c.phase) * 0.18, 0);
          c.leftLeg.hip.rotation.x = 0; c.leftLeg.knee.rotation.x = 0;
          c.rightLeg.hip.rotation.x = 0; c.rightLeg.knee.rotation.x = 0;
        } else if (c.mode === 'guard') {
          c.group.position.set(c.x, 0.12, c.z);
          c.group.rotation.y = c.face;
          c.headPivot.rotation.set(0, Math.sin(timeSec * 0.7 + c.phase) * 0.3, 0);
          c.rightArm.shoulder.rotation.set(-0.35, 0, 0.05);
          c.rightArm.elbow.rotation.set(-0.45, 0, 0);
          c.leftArm.shoulder.rotation.set(0.05, 0, -0.05);
          c.leftArm.elbow.rotation.set(-0.2, 0, 0);
          c.leftLeg.hip.rotation.x = 0; c.leftLeg.knee.rotation.x = 0;
          c.rightLeg.hip.rotation.x = 0; c.rightLeg.knee.rotation.x = 0;
        } else {
          // Smooth walking loop along Forum path with articulated knee bend
          const a = timeSec * 0.32 + c.phase;
          const r = c.walkR || 2.0;
          const nx = c.x + Math.sin(a) * r * 0.65;
          const nz = c.z + Math.cos(a) * r;
          const vx = Math.cos(a) * r * 0.65;
          const vz = -Math.sin(a) * r;
          c.group.position.set(nx, 0.12, nz);
          c.group.rotation.y = Math.atan2(vx, vz);

          const w = timeSec * 3.8 + c.phase;
          const sL = Math.sin(w);
          const sR = -sL;
          c.leftLeg.hip.rotation.x = sL * 0.42;
          c.leftLeg.knee.rotation.x = Math.max(0, -sL * 0.58);
          c.rightLeg.hip.rotation.x = sR * 0.42;
          c.rightLeg.knee.rotation.x = Math.max(0, -sR * 0.58);
          c.leftArm.shoulder.rotation.x = sR * 0.34;
          c.leftArm.elbow.rotation.x = -0.35;
          c.rightArm.shoulder.rotation.x = sL * 0.34;
          c.rightArm.elbow.rotation.x = -0.35;
          c.headPivot.rotation.set(0, Math.sin(timeSec * 0.9 + c.phase) * 0.15, 0);
        }
        if (c.capePivot) c.capePivot.rotation.x = 0.08 + Math.sin(timeSec * 2 + c.phase) * 0.04;
      } else if (timeSec < 31.0) {
        // Chapter 2: Tremors hit! Stop, steady balance, turn toward Vesuvius & point upward!
        const a16 = 16.0 * 0.32 + c.phase;
        const r = c.walkR || 2.0;
        const px = c.mode === 'walk' ? c.x + Math.sin(a16) * r * 0.65 : c.x;
        const pz = c.mode === 'walk' ? c.z + Math.cos(a16) * r : c.z;
        c.group.position.set(px, 0.12, pz);
        c.group.rotation.y = Math.PI + Math.sin(c.phase) * 0.25; // Facing Mount Vesuvius (-Z)
        c.bodyPivot.position.y = 0.72;
        c.bodyPivot.rotation.x = -0.08;
        c.headPivot.rotation.set(-0.48 + Math.sin(timeSec * 2.8 + c.phase) * 0.06, 0, 0);
        // Pointing skyward in alarm
        c.rightArm.shoulder.rotation.set(-1.75 + Math.sin(timeSec * 3.5 + c.phase) * 0.12, 0, 0.2);
        c.rightArm.elbow.rotation.set(-0.22, 0, 0);
        c.leftArm.shoulder.rotation.set(-0.45, 0, -0.25);
        c.leftArm.elbow.rotation.set(-0.65, 0, 0);
        c.leftLeg.hip.rotation.x = -0.1; c.leftLeg.knee.rotation.x = 0.16;
        c.rightLeg.hip.rotation.x = 0.12; c.rightLeg.knee.rotation.x = 0.12;
        if (c.capePivot) c.capePivot.rotation.x = 0.14;
      } else {
        // Chapter 3-5: Fleeing frantically OR sheltering crouched under East Colonnade!
        const fleeT = timeSec - 31.0;
        const a16 = 16.0 * 0.32 + c.phase;
        const r = c.walkR || 2.0;
        const startX = c.mode === 'walk' ? c.x + Math.sin(a16) * r * 0.65 : c.x;
        const startZ = c.mode === 'walk' ? c.z + Math.cos(a16) * r : c.z;

        if (c.shelter && timeSec >= 44.0) {
          // Sprint into East Colonnade shelter and crouch shielding head
          const arrive = smoothstep(44.0, 50.5, timeSec);
          const midX = startX + c.fx * 6.5;
          const midZ = startZ + c.fz * 6.5;
          const tx = lerp(midX, c.sx, arrive);
          const tz = lerp(midZ, c.sz, arrive);
          c.group.position.set(tx, 0.16, tz);

          if (arrive < 0.96) {
            c.group.rotation.y = Math.atan2(c.sx - midX, c.sz - midZ);
            const run = timeSec * 11.5 + c.phase;
            c.leftLeg.hip.rotation.x = Math.sin(run) * 0.72;
            c.leftLeg.knee.rotation.x = Math.max(0, -Math.sin(run) * 1.05);
            c.rightLeg.hip.rotation.x = -Math.sin(run) * 0.72;
            c.rightLeg.knee.rotation.x = Math.max(0, Math.sin(run) * 1.05);
            c.bodyPivot.position.y = 0.74;
            c.bodyPivot.rotation.x = 0.24;
          } else {
            // Crouched sheltering under colonnade roof!
            c.group.rotation.y = -Math.PI * 0.62;
            c.bodyPivot.position.y = 0.56;
            c.bodyPivot.rotation.x = 0.45;
            c.leftLeg.hip.rotation.x = -0.68; c.leftLeg.knee.rotation.x = 1.1;
            c.rightLeg.hip.rotation.x = -0.58; c.rightLeg.knee.rotation.x = 1.0;
          }
          // Shielding head with both forearms
          c.leftArm.shoulder.rotation.set(-2.3, 0, -0.35);
          c.leftArm.elbow.rotation.set(-1.1, 0, 0);
          c.rightArm.shoulder.rotation.set(-2.4, 0, 0.35);
          c.rightArm.elbow.rotation.set(-1.1, 0, 0);
          c.headPivot.rotation.set(0.35, 0, 0);
          if (c.capePivot) c.capePivot.rotation.x = 0.42;
        } else {
          // Sprinting southward away from Vesuvius!
          const distT = Math.min(26, fleeT);
          const nx = startX + c.fx * distT * 0.72;
          const nz = startZ + c.fz * distT * 1.05;
          c.group.position.set(nx, 0.12, nz);
          c.group.rotation.y = Math.atan2(c.fx * 0.72, c.fz * 1.05);

          const run = timeSec * 11.0 + c.phase;
          const sL = Math.sin(run);
          const sR = -sL;
          c.bodyPivot.position.y = 0.74 + Math.abs(sL) * 0.05;
          c.bodyPivot.rotation.x = 0.24;
          c.leftLeg.hip.rotation.x = sL * 0.76;
          c.leftLeg.knee.rotation.x = Math.max(0, -sL * 1.15);
          c.rightLeg.hip.rotation.x = sR * 0.76;
          c.rightLeg.knee.rotation.x = Math.max(0, -sR * 1.15);

          // Once lapilli start falling (>44s), raise arms to shield head!
          if (timeSec >= 44.0) {
            c.leftArm.shoulder.rotation.set(-2.25 + sR * 0.14, 0, -0.28);
            c.leftArm.elbow.rotation.set(-0.95, 0, 0);
            c.rightArm.shoulder.rotation.set(-2.35 + sL * 0.14, 0, 0.28);
            c.rightArm.elbow.rotation.set(-0.95, 0, 0);
          } else {
            c.leftArm.shoulder.rotation.set(sR * 0.85, 0, -0.1);
            c.leftArm.elbow.rotation.set(-0.95, 0, 0);
            c.rightArm.shoulder.rotation.set(sL * 0.85, 0, 0.1);
            c.rightArm.elbow.rotation.set(-0.95, 0, 0);
          }
          // Periodic terrified glance back over shoulder
          const lookBack = Math.sin(timeSec * 1.6 + c.phase) > 0.55 ? 0.95 : 0;
          c.headPivot.rotation.set(0.15, lookBack, 0);
          if (c.capePivot) c.capePivot.rotation.x = 0.58 + Math.sin(run) * 0.18;
        }
      }
    });

    // 11. Contextual 3D Labels
    labels.vesuvio.material.opacity = smoothWindow(timeSec, 0.8, 1.8, 13.8, 15.5);
    labels.forum.material.opacity = Math.max(
      smoothWindow(timeSec, 4.2, 5.2, 14.5, 15.8),
      smoothWindow(timeSec, 80.2, 81.8, 88.2, 89.6)
    );
    labels.magma.material.opacity = smoothWindow(timeSec, 17.5, 19.0, 28.5, 30.2);
    labels.plinian.material.opacity = smoothWindow(timeSec, 33.0, 34.5, 46.2, 47.8);
    labels.lapilli.material.opacity = smoothWindow(timeSec, 49.0, 50.4, 62.0, 63.6);
    labels.surge.material.opacity = smoothWindow(timeSec, 65.2, 66.6, 77.2, 78.6);
  }

  function dispose() {
    if (controls && prevMaxPolar !== null) {
      controls.maxPolarAngle = prevMaxPolar;
    }
    scene.remove(root);
    Object.values(labels).forEach((l) => {
      l.texture?.dispose();
      l.material?.dispose();
    });
    disposables.forEach((d) => {
      if (d && typeof d.dispose === 'function') d.dispose();
    });
    disposables.length = 0;
  }

  return { init, update, dispose };
}
