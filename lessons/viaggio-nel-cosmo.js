export const manifest = {
  id: 'viaggio-nel-cosmo',
  title: 'Viaggio nel Cosmo: Via Lattea, Pianeti e Buchi Neri',
  titleEn: 'Journey Through the Cosmos: Milky Way, Planets & Black Holes',
  durationSec: 124,
  chapters: [
    { id: 'via-lattea', startSec: 0, title: 'La Via Lattea', titleEn: 'The Milky Way' },
    { id: 'sistema-solare', startSec: 19, title: 'Il Sistema Solare', titleEn: 'The Solar System' },
    { id: 'rocciosi', startSec: 38, title: 'Pianeti Rocciosi', titleEn: 'Rocky Planets' },
    { id: 'giganti', startSec: 58, title: 'Giganti e Asteroidi', titleEn: 'Giants & Asteroids' },
    { id: 'buchi-neri', startSec: 79, title: 'I Buchi Neri', titleEn: 'Black Holes' },
    { id: 'sagittarius-a', startSec: 99, title: 'Sagittarius A*', titleEn: 'Sagittarius A*' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 9.2,
      it: 'Immagina di allontanarti dalla Terra fino a vedere la nostra casa intera nello spazio: benvenuto nella Via Lattea, la nostra galassia!',
      en: 'Imagine zooming away from Earth until you see our entire cosmic home: welcome to the Milky Way, our galaxy!',
    },
    {
      startSec: 9.8,
      endSec: 18.6,
      it: 'È una gigantesca spirale barrata larga circa centomila anni luce, con oltre cento miliardi di stelle. Noi abitiamo in periferia, nel Braccio di Orione!',
      en: 'It is a giant barred spiral about one hundred thousand light-years wide, with over one hundred billion stars. We live out in the Orion Arm!',
    },
    {
      startSec: 19.4,
      endSec: 28.0,
      it: 'Avviciniamoci al Braccio di Orione per scoprire il nostro Sistema Solare, nato circa quattro virgola sei miliardi di anni fa.',
      en: 'Let us fly into the Orion Arm to explore our Solar System, born around four point six billion years ago.',
    },
    {
      startSec: 28.6,
      endSec: 37.8,
      it: 'Al centro brilla il Sole: da solo concentra quasi tutta la massa del sistema, il novantanove virgola ottantasei percento, e tiene legati otto pianeti con la sua gravità!',
      en: "At the center shines the Sun: alone it holds ninety-nine point eight six percent of the system's mass, keeping eight planets bound by gravity!",
    },
    {
      startSec: 38.6,
      endSec: 47.8,
      it: 'Vicino al Sole troviamo i quattro pianeti rocciosi: Mercurio è il più piccolo, mentre Venere è il più caldo di tutti a causa di uno spaventoso effetto serra!',
      en: 'Close to the Sun are the four rocky planets: Mercury is the smallest, while Venus is the hottest of all due to an extreme greenhouse effect!',
    },
    {
      startSec: 48.4,
      endSec: 57.6,
      it: "Poi c'è la nostra Terra, unica con oceani d'acqua liquida e vita, e Marte, il pianeta rosso colorato dalla ruggine del ferro.",
      en: 'Next comes our Earth, unique with liquid oceans and life, and Mars, the red planet tinted by iron oxide rust.',
    },
    {
      startSec: 58.4,
      endSec: 68.0,
      it: 'Oltre la fascia degli asteroidi brillano i giganti: Giove, il più grande con la sua Grande Macchia Rossa, e Saturno con i suoi spettacolari anelli di ghiaccio e roccia!',
      en: 'Beyond the asteroid belt shine the giants: Jupiter, the largest with its Great Red Spot, and Saturn with its stunning rings of ice and rock!',
    },
    {
      startSec: 68.6,
      endSec: 78.2,
      it: 'Ancora più lontano orbitano i giganti di ghiaccio: Urano, che rotola inclinato quasi su un fianco, e Nettuno, spazzato da venti velocissimi.',
      en: 'Even farther out orbit the ice giants: Uranus, tilted nearly onto its side, and Neptune, swept by supersonic winds.',
    },
    {
      startSec: 79.0,
      endSec: 88.6,
      it: 'Ora viaggiamo verso i corpi più estremi del cosmo: i buchi neri! Qui la gravità è così intensa che curva lo spazio-tempo e non lascia fuggire neanche la luce.',
      en: 'Now let us travel to the most extreme objects in the cosmos: black holes! Gravity here is so intense that it bends spacetime and traps even light.',
    },
    {
      startSec: 89.2,
      endSec: 98.8,
      it: 'Il confine senza ritorno si chiama orizzonte degli eventi. Attorno brilla un disco di accrescimento di gas incandescente piegato dalla lente gravitazionale!',
      en: 'The point of no return is called the event horizon. Around it glows a fiery accretion disk warped by gravitational lensing!',
    },
    {
      startSec: 99.6,
      endSec: 109.2,
      it: "E i buchi neri non sono aspirapolvere: se ti trovi a distanza sicura, puoi orbitare normalmente. Al centro della nostra Via Lattea ce n'è uno gigantesco: Sagittarius A star!",
      en: 'And black holes are not vacuum cleaners: from a safe distance, you orbit normally. At the center of our Milky Way sits a supermassive one: Sagittarius A star!',
    },
    {
      startSec: 109.8,
      endSec: 120.2,
      it: "Ha oltre quattro milioni di volte la massa del Sole ed è stato fotografato per la prima volta! Ora metti in pausa ed esplora liberamente l'universo in 3D!",
      en: 'It holds over four million times the mass of our Sun and has even been photographed! Now pause and explore the universe freely in 3D!',
    },
  ],
  sfxCues: [
    { atSec: 0.3, type: 'chime', gain: 0.42 },
    { atSec: 11.0, type: 'orbit_hum', gain: 0.4 },
    { atSec: 19.2, type: 'transition', gain: 0.46 },
    { atSec: 29.0, type: 'pulse', gain: 0.44 },
    { atSec: 38.4, type: 'transition', gain: 0.45 },
    { atSec: 45.8, type: 'whoosh', duration: 0.85, gain: 0.42 },
    { atSec: 51.6, type: 'photon_emit', gain: 0.44 },
    { atSec: 58.2, type: 'transition', gain: 0.46 },
    { atSec: 62.5, type: 'nuclear_lock', gain: 0.46 },
    { atSec: 69.5, type: 'orbit_hum', gain: 0.38 },
    { atSec: 78.8, type: 'transition', gain: 0.48 },
    { atSec: 84.0, type: 'whoosh', duration: 1.0, gain: 0.46 },
    { atSec: 90.5, type: 'nuclear_lock', gain: 0.5 },
    { atSec: 99.4, type: 'transition', gain: 0.46 },
    { atSec: 109.5, type: 'photon_emit', gain: 0.48 },
    { atSec: 119.5, type: 'chime', gain: 0.42 },
  ],
  cameraKeyframes: [
    // Ch 1: Milky Way barred spiral -> dive toward Orion Arm marker
    { atSec: 0.0, position: [0, 15.5, 25.0], target: [0, 0, 0] },
    { atSec: 9.5, position: [12.0, 6.2, 16.5], target: [4.2, 0, 3.6] },
    { atSec: 18.2, position: [7.2, 3.4, 8.8], target: [4.2, 0, 3.6] },
    // Ch 2: Heliocentric Solar System reveal -> Sun plasma close-up
    { atSec: 20.2, position: [0, 13.5, 24.5], target: [0, 0, 0] },
    { atSec: 29.0, position: [5.4, 3.2, 9.6], target: [0, 0, 0] },
    { atSec: 37.2, position: [-5.8, 5.2, 13.6], target: [0, 0, 0] },
    // Ch 3: Sunlit close-up tour of Rocky Planets (Mercury -> Venus -> Earth+Moon -> Mars)
    { atSec: 38.6, position: [2.2, 2.8, 5.2], target: [4.2, 0.1, 0.2] },
    { atSec: 41.2, position: [1.7, 1.27, 2.59], target: [3.6, 0.09, -0.18] },
    { atSec: 45.2, position: [2.05, 1.48, 3.59], target: [4.96, 0.15, 0.6] },
    { atSec: 50.8, position: [3.94, 1.59, 3.52], target: [6.59, 0.18, -0.26] },
    { atSec: 55.4, position: [6.26, 1.43, 2.09], target: [8.07, 0.13, -1.47] },
    // Ch 4: Asteroid Belt -> Jupiter -> Saturn Rings -> Uranus (98 deg) -> Neptune
    { atSec: 59.4, position: [7.6, 3.2, 6.2], target: [9.8, 0, 0] },
    { atSec: 62.6, position: [6.47, 2.47, 6.66], target: [11.59, 0.42, 0.46] },
    { atSec: 66.4, position: [11.26, 2.19, 4.0], target: [14.66, 0.35, -2.07] },
    { atSec: 71.8, position: [14.0, 1.85, 5.6], target: [17.74, 0.25, 1.42] },
    { atSec: 76.4, position: [17.55, 1.82, 2.99], target: [20.53, 0.24, -1.65] },
    { atSec: 78.6, position: [13.5, 5.8, 12.0], target: [4.0, 0, 0] },
    // Ch 5: Black Hole reveal -> grazing accretion disk -> gravitational lensing arc
    { atSec: 80.6, position: [0, 4.8, 15.6], target: [0, 0, 0] },
    { atSec: 89.5, position: [8.4, 2.3, 10.8], target: [0, 0, 0] },
    { atSec: 97.6, position: [-6.8, 5.0, 11.8], target: [0, 0, 0] },
    // Ch 6: Safe orbiting star -> epic pull-back revealing Sagittarius A* at Milky Way core
    { atSec: 101.2, position: [5.2, 4.4, 15.2], target: [0, 0, 0] },
    { atSec: 111.5, position: [0, 13.0, 22.8], target: [0, 0, 0] },
    { atSec: 124.0, position: [-12.5, 15.5, 26.5], target: [0, 0, 0] },
  ],
  // Narrator voices: Kokoro Nicola (default) & Kokoro Sara (Mastered)
  audioTracks: [
    {
      id: 'neural-it-nicola',
      lang: 'it',
      label: 'Nicola (Kokoro IT • Maestro)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/viaggio-nel-cosmo/it/william/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-sara',
      lang: 'it',
      label: 'Sara (Kokoro IT • Maestra)',
      files: Array.from(
        { length: 12 },
        (_, i) => `./lessons/audio/viaggio-nel-cosmo/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
  ],
};

// ===========================================================================
// Deterministic Helpers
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

function smoothWindow(t, a, b, c, d) {
  if (t <= a || t >= d) return 0;
  if (t < b) return easeOutCubic((t - a) / Math.max(0.001, b - a));
  if (t > c) return 1 - easeOutCubic((t - c) / Math.max(0.001, d - c));
  return 1;
}

// ===========================================================================
// Procedural Celestial Textures & 3D Spherical Noise (Zero-Seam PBR)
// ===========================================================================
function hash3(ix, iy, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise3(x, y, z) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const x00 = n000 + (n100 - n000) * ux;
  const x10 = n010 + (n110 - n010) * ux;
  const x01 = n001 + (n101 - n001) * ux;
  const x11 = n011 + (n111 - n011) * ux;
  const y0 = x00 + (x10 - x00) * uy;
  const y1 = x01 + (x11 - x01) * uy;
  return y0 + (y1 - y0) * uz;
}

function fbm3(x, y, z, octaves = 4, lacunarity = 2.05, gain = 0.5) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * noise3(x * freq, y * freq, z * freq);
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return sum / norm;
}

function ridged3(x, y, z, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i += 1) {
    const n = 1 - Math.abs(noise3(x * freq, y * freq, z * freq) * 2 - 1);
    sum += amp * n * n;
    norm += amp;
    freq *= 2.1;
    amp *= 0.5;
  }
  return sum / norm;
}

function mixRgb(a, b, t) {
  const k = clamp01(t);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

function sampleRamp(stops, t) {
  const k = clamp01(t);
  for (let i = 0; i < stops.length - 1; i += 1) {
    const [p0, c0] = stops[i];
    const [p1, c1] = stops[i + 1];
    if (k <= p1) {
      return mixRgb(c0, c1, (k - p0) / Math.max(0.0001, p1 - p0));
    }
  }
  return stops[stops.length - 1][1];
}

function makeSpherePBR(THREE, width, height, sampler, opts = {}) {
  const { withBump = false, withRough = false } = opts;
  const colC = document.createElement('canvas');
  colC.width = width;
  colC.height = height;
  const colCtx = colC.getContext('2d');
  const colImg = colCtx.createImageData(width, height);
  const colData = colImg.data;

  let bumpC = null;
  let bumpCtx = null;
  let bumpImg = null;
  let bumpData = null;
  if (withBump) {
    bumpC = document.createElement('canvas');
    bumpC.width = width;
    bumpC.height = height;
    bumpCtx = bumpC.getContext('2d');
    bumpImg = bumpCtx.createImageData(width, height);
    bumpData = bumpImg.data;
  }

  let roughC = null;
  let roughCtx = null;
  let roughImg = null;
  let roughData = null;
  if (withRough) {
    roughC = document.createElement('canvas');
    roughC.width = width;
    roughC.height = height;
    roughCtx = roughC.getContext('2d');
    roughImg = roughCtx.createImageData(width, height);
    roughData = roughImg.data;
  }

  const out = { r: 0, g: 0, b: 0, a: 255, bump: 128, rough: 210 };
  for (let y = 0; y < height; y += 1) {
    const v = (y + 0.5) / height;
    const lat = (0.5 - v) * Math.PI;
    const cosLat = Math.cos(lat);
    const sy = Math.sin(lat);
    for (let x = 0; x < width; x += 1) {
      const u = (x + 0.5) / width;
      const lon = u * Math.PI * 2;
      const sx = cosLat * Math.cos(lon);
      const sz = cosLat * Math.sin(lon);
      out.a = 255;
      out.bump = 128;
      out.rough = 210;
      sampler(sx, sy, sz, u, v, lat, lon, out);
      const idx = (y * width + x) * 4;
      colData[idx] = clamp01(out.r / 255) * 255;
      colData[idx + 1] = clamp01(out.g / 255) * 255;
      colData[idx + 2] = clamp01(out.b / 255) * 255;
      colData[idx + 3] = clamp01(out.a / 255) * 255;
      if (bumpData) {
        const bv = clamp01(out.bump / 255) * 255;
        bumpData[idx] = bv;
        bumpData[idx + 1] = bv;
        bumpData[idx + 2] = bv;
        bumpData[idx + 3] = 255;
      }
      if (roughData) {
        const rv = clamp01(out.rough / 255) * 255;
        roughData[idx] = rv;
        roughData[idx + 1] = rv;
        roughData[idx + 2] = rv;
        roughData[idx + 3] = 255;
      }
    }
  }

  colCtx.putImageData(colImg, 0, 0);
  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  let bumpMap = null;
  if (bumpCtx) {
    bumpCtx.putImageData(bumpImg, 0, 0);
    bumpMap = new THREE.CanvasTexture(bumpC);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  }

  let roughnessMap = null;
  if (roughCtx) {
    roughCtx.putImageData(roughImg, 0, 0);
    roughnessMap = new THREE.CanvasTexture(roughC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  }

  return { map, bumpMap, roughnessMap };
}

function makeCraterList(count, seed, minRad = 0.05, maxRad = 0.24) {
  const craters = [];
  for (let i = 0; i < count; i += 1) {
    const u = hash(seed + i * 3.17);
    const v = hash(seed + i * 7.31);
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const rad = minRad + Math.pow(hash(seed + i * 11.43), 2.1) * (maxRad - minRad);
    craters.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
      r: rad,
      rays: hash(seed + i * 17.1) > 0.84,
      depth: 0.45 + hash(seed + i * 5.9) * 0.55,
    });
  }
  return craters;
}

function evalCraters(sx, sy, sz, craters) {
  let height = 0;
  let ejecta = 0;
  for (let i = 0; i < craters.length; i += 1) {
    const c = craters[i];
    const dx = sx - c.x;
    const dy = sy - c.y;
    const dz = sz - c.z;
    const d2 = dx * dx + dy * dy + dz * dz;
    const lim = c.r * (c.rays ? 2.4 : 1.45);
    if (d2 > lim * lim) continue;
    const d = Math.sqrt(d2) / c.r;
    if (d < 1.0) {
      // Parabolic bowl + tiny central peak on larger craters
      const bowl = (d * d - 1.0) * 0.85;
      const peak = c.r > 0.14 ? Math.exp(-d * d * 18) * 0.24 : 0;
      height += (bowl + peak) * c.depth;
    } else if (d < 1.38) {
      const rimT = (d - 1.0) / 0.38;
      const rim = Math.sin(rimT * Math.PI) * 0.36;
      height += rim * c.depth;
      ejecta += (1 - rimT) * 0.22;
    }
    if (c.rays && d > 0.9 && d < 2.35) {
      const rayFade = 1 - (d - 0.9) / 1.45;
      ejecta += rayFade * rayFade * 0.18;
    }
  }
  return { height, ejecta };
}

function makeRadialGlowTexture(THREE, inner, mid, outer) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 126);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMercuryPBR(THREE) {
  const craters = makeCraterList(58, 13.7, 0.045, 0.23);
  return makeSpherePBR(
    THREE,
    384,
    192,
    (sx, sy, sz, u, v, lat, lon, out) => {
      const base = fbm3(sx * 3.1 + 2.1, sy * 3.1 - 1.4, sz * 3.1 + 0.7, 5);
      const fine = ridged3(sx * 9.5, sy * 9.5, sz * 9.5, 3);
      const cr = evalCraters(sx, sy, sz, craters);
      const h = clamp01(base * 0.65 + fine * 0.22 + cr.height * 0.38 + 0.12);
      const c = sampleRamp(
        [
          [0.0, [74, 71, 68]],
          [0.35, [118, 114, 108]],
          [0.68, [162, 156, 146]],
          [1.0, [212, 206, 196]],
        ],
        clamp01(h + cr.ejecta * 0.55)
      );
      out.r = c[0];
      out.g = c[1];
      out.b = c[2];
      out.bump = clamp01(0.5 + cr.height * 0.55 + (base - 0.5) * 0.45 + (fine - 0.5) * 0.25) * 255;
    },
    { withBump: true }
  );
}

function makeVenusPBR(THREE) {
  return makeSpherePBR(
    THREE,
    384,
    192,
    (sx, sy, sz, u, v, lat, lon, out) => {
      // Super-rotating chevron/Y-wave sulfuric cloud deck
      const chevron = Math.abs(sy) * 1.45;
      const wx = sx * 2.4 + Math.cos(lon + chevron) * 0.45;
      const wz = sz * 2.4 + Math.sin(lon + chevron) * 0.45;
      const warp = fbm3(wx, sy * 4.8, wz, 4);
      const bands = fbm3(sx * 1.6 + warp * 1.15, sy * 6.5 + warp * 0.85, sz * 1.6 - warp * 1.1, 5);
      const streak = Math.sin(sy * 14.0 + warp * 5.4) * 0.5 + 0.5;
      const t = clamp01(bands * 0.72 + streak * 0.28 - Math.pow(Math.abs(sy), 2.4) * 0.18);
      const c = sampleRamp(
        [
          [0.0, [148, 86, 30]],
          [0.32, [202, 138, 62]],
          [0.62, [238, 196, 122]],
          [0.86, [250, 232, 182]],
          [1.0, [255, 246, 218]],
        ],
        t
      );
      out.r = c[0];
      out.g = c[1];
      out.b = c[2];
      out.bump = clamp01(0.35 + bands * 0.5 + streak * 0.15) * 255;
    },
    { withBump: true }
  );
}

function makeEarthPBR(THREE) {
  return makeSpherePBR(
    THREE,
    512,
    256,
    (sx, sy, sz, u, v, lat, lon, out) => {
      const absLat = Math.abs(sy);
      // Domain-warped organic continents
      const w1 = fbm3(sx * 1.45 + 4.2, sy * 1.45 - 2.1, sz * 1.45 + 1.3, 3);
      const cont = fbm3(sx * 2.15 + w1 * 0.95, sy * 2.15 - w1 * 0.65, sz * 2.15 + w1 * 0.85, 5);
      const ridge = ridged3(sx * 5.8 + 1.1, sy * 5.8 - 0.7, sz * 5.8 + 2.3, 4);
      const moist = fbm3(sx * 3.4 - 5.0, sy * 3.4 + 2.7, sz * 3.4 - 1.9, 4);

      const seaLevel = 0.505;
      const polarIce = absLat > 0.82 - (cont - 0.5) * 0.16;

      if (polarIce) {
        const shade = 0.88 + 0.12 * ridge;
        out.r = 236 * shade;
        out.g = 245 * shade;
        out.b = 255 * shade;
        out.bump = 165 + ridge * 35;
        out.rough = 135;
        return;
      }

      if (cont < seaLevel) {
        // Deep ocean -> vibrant turquoise coastal shelf
        const depth = clamp01((seaLevel - cont) / 0.24);
        const shelf = clamp01(1 - (seaLevel - cont) / 0.045);
        let c = mixRgb([14, 72, 146], [5, 22, 62], Math.pow(depth, 0.72));
        c = mixRgb(c, [24, 148, 178], shelf * 0.72);
        out.r = c[0];
        out.g = c[1];
        out.b = c[2];
        out.bump = 96;
        out.rough = 58; // glossy specular ocean
      } else {
        const elev = clamp01((cont - seaLevel) / 0.34);
        const mountain = clamp01(elev * 0.65 + ridge * elev * 0.95);
        // Subtropical desert belt around |lat| ~ 0.22..0.52 when dry
        const desertBelt = Math.exp(-Math.pow((absLat - 0.34) / 0.22, 2));
        const aridity = clamp01(desertBelt * 0.85 + (0.56 - moist) * 0.9);

        let land = mixRgb([30, 88, 42], [68, 118, 52], clamp01(moist * 1.25));
        land = mixRgb(land, [196, 162, 108], clamp01(aridity * 1.15));
        // Boreal tundra near high latitudes
        if (absLat > 0.62) {
          land = mixRgb(land, [118, 124, 104], clamp01((absLat - 0.62) / 0.22));
        }
        // Alpine rock & snow peaks
        if (mountain > 0.45) {
          land = mixRgb(land, [122, 114, 104], clamp01((mountain - 0.45) / 0.28));
        }
        if (mountain > 0.74) {
          land = mixRgb(land, [242, 248, 255], clamp01((mountain - 0.74) / 0.18));
        }

        out.r = land[0];
        out.g = land[1];
        out.b = land[2];
        out.bump = clamp01(0.45 + elev * 0.28 + mountain * 0.32) * 255;
        out.rough = 218; // matte land
      }
    },
    { withBump: true, withRough: true }
  );
}

function makeCloudTexture(THREE) {
  return makeSpherePBR(THREE, 512, 256, (sx, sy, sz, u, v, lat, lon, out) => {
    const swirl = fbm3(sx * 2.2 - 3.1, sy * 2.8 + 1.4, sz * 2.2 + 2.5, 3);
    const c1 = fbm3(sx * 3.8 + swirl * 1.45, sy * 4.9 - swirl * 0.85, sz * 3.8 + swirl * 1.25, 5);
    const wisps = ridged3(sx * 7.2 + swirl, sy * 7.2, sz * 7.2 - swirl, 3);
    const density = clamp01((c1 * 0.78 + wisps * 0.22 - 0.49) * 3.4);
    const alpha = Math.pow(density, 1.15);
    out.r = 250;
    out.g = 252;
    out.b = 255;
    out.a = alpha * 235;
  }).map;
}

function makeMoonPBR(THREE) {
  const craters = makeCraterList(46, 89.3, 0.05, 0.24);
  return makeSpherePBR(
    THREE,
    256,
    128,
    (sx, sy, sz, u, v, lat, lon, out) => {
      const maria = fbm3(sx * 1.9 + 1.2, sy * 1.9 - 0.8, sz * 1.9 + 3.4, 4);
      const detail = fbm3(sx * 8.5, sy * 8.5, sz * 8.5, 3);
      const cr = evalCraters(sx, sy, sz, craters);
      const isMare = clamp01((0.47 - maria) * 4.5);
      let lum = lerp(182, 92, isMare) + (detail - 0.5) * 28 + cr.height * 38 + cr.ejecta * 55;
      lum = Math.max(48, Math.min(238, lum));
      out.r = lum;
      out.g = lum * 0.99;
      out.b = lum * 0.97;
      out.bump = clamp01(0.5 + cr.height * 0.55 + (detail - 0.5) * 0.3) * 255;
    },
    { withBump: true }
  );
}

function makeMarsPBR(THREE) {
  const craters = makeCraterList(42, 41.2, 0.045, 0.2);
  return makeSpherePBR(
    THREE,
    512,
    256,
    (sx, sy, sz, u, v, lat, lon, out) => {
      const absLat = Math.abs(sy);
      const base = fbm3(sx * 2.5 - 1.7, sy * 2.5 + 2.3, sz * 2.5 - 0.9, 5);
      const ridge = ridged3(sx * 6.5, sy * 6.5, sz * 6.5, 4);
      const cr = evalCraters(sx, sy, sz, craters);

      // Equatorial canyon scar inspired by Valles Marineris
      const canyon =
        Math.exp(-Math.pow((sy + 0.12 - Math.sin(lon * 2) * 0.04) / 0.045, 2)) *
        Math.exp(-Math.pow((lon - 2.4) / 0.55, 2));

      const polarCap = absLat > 0.885 - (base - 0.5) * 0.07;
      if (polarCap) {
        out.r = 242;
        out.g = 236;
        out.b = 232;
        out.bump = 175;
        return;
      }

      const shade = clamp01(base * 0.75 + ridge * 0.2 + cr.height * 0.22 - canyon * 0.42);
      const c = sampleRamp(
        [
          [0.0, [78, 34, 22]],
          [0.28, [138, 56, 30]],
          [0.58, [196, 94, 48]],
          [0.84, [224, 138, 84]],
          [1.0, [240, 174, 124]],
        ],
        shade
      );
      out.r = c[0];
      out.g = c[1];
      out.b = c[2];
      out.bump = clamp01(0.5 + (base - 0.5) * 0.42 + (ridge - 0.5) * 0.35 + cr.height * 0.45 - canyon * 0.45) * 255;
    },
    { withBump: true }
  );
}

function makeJupiterPBR(THREE) {
  return makeSpherePBR(
    THREE,
    512,
    256,
    (sx, sy, sz, u, v, lat, lon, out) => {
      // Fluid turbulent jet-stream domain warping
      const w1 = fbm3(sx * 2.6 + 1.5, sy * 7.5, sz * 2.6 - 1.2, 4);
      const w2 = fbm3(sx * 5.2 + w1 * 1.4, sy * 15.0 + w1 * 1.2, sz * 5.2 - w1 * 1.4, 4);
      const warpedLat = sy + (w1 - 0.5) * 0.14 + (w2 - 0.5) * 0.055;

      // Multi-harmonic zonal belt profile
      const band =
        0.5 +
        0.26 * Math.sin(warpedLat * 16.5) +
        0.16 * Math.cos(warpedLat * 29.0 + w1 * 2.8) +
        0.11 * Math.sin(warpedLat * 46.0 - w2 * 3.2);

      let c = sampleRamp(
        [
          [0.0, [118, 56, 32]],
          [0.24, [174, 98, 54]],
          [0.46, [218, 168, 118]],
          [0.72, [242, 224, 194]],
          [0.9, [202, 146, 98]],
          [1.0, [142, 82, 46]],
        ],
        clamp01(band)
      );

      // Subtle bluish-slate equatorial festoons
      const festoon = clamp01((w2 - 0.58) * 3.8) * Math.exp(-Math.pow((sy - 0.12) / 0.12, 2));
      c = mixRgb(c, [118, 134, 152], festoon * 0.45);

      // Polar dusky smoky-tan hoods
      const polar = clamp01((Math.abs(sy) - 0.72) / 0.28);
      c = mixRgb(c, [108, 98, 86], polar * 0.72);

      // Great Red Spot (positioned cleanly on sunlit face in Southern Tropical Belt)
      const spotLon = 1.65;
      let dLon = lon - spotLon;
      if (dLon > Math.PI) dLon -= Math.PI * 2;
      if (dLon < -Math.PI) dLon += Math.PI * 2;
      const dLat = sy + 0.34;
      const ex = dLon / 0.34;
      const ey = dLat / 0.145;
      const dist = Math.hypot(ex, ey);
      if (dist < 1.35) {
        const ang = Math.atan2(ey, ex) + (1.35 - dist) * 3.4;
        const swirl = 0.5 + 0.5 * Math.sin(ang * 3.0 + dist * 10.0 + w2 * 3.0);
        if (dist < 1.0) {
          const core = mixRgb([188, 54, 28], [228, 108, 62], swirl * 0.65 + dist * 0.35);
          const blend = smoothWindow(1 - dist, 0.0, 0.28, 1.0, 1.1);
          c = mixRgb(c, core, blend);
        } else {
          // Bright pale collar rim around the storm
          const rim = 1 - (dist - 1.0) / 0.35;
          c = mixRgb(c, [246, 232, 206], rim * 0.5);
        }
      }

      out.r = c[0];
      out.g = c[1];
      out.b = c[2];
      out.bump = clamp01(0.45 + band * 0.35 + (w2 - 0.5) * 0.2) * 255;
    },
    { withBump: true }
  );
}

function makeSaturnPBR(THREE) {
  return makeSpherePBR(
    THREE,
    512,
    256,
    (sx, sy, sz, u, v, lat, lon, out) => {
      const w1 = fbm3(sx * 2.0 + 3.2, sy * 6.5, sz * 2.0 - 2.1, 3);
      const w2 = fbm3(sx * 4.5, sy * 14.0 + w1, sz * 4.5, 3);
      const wl = sy + (w1 - 0.5) * 0.055;
      const band =
        0.52 +
        0.24 * Math.sin(wl * 15.0) +
        0.14 * Math.cos(wl * 28.0 + w2 * 1.4) +
        0.08 * Math.sin(wl * 42.0);
      let c = sampleRamp(
        [
          [0.0, [164, 134, 86]],
          [0.3, [206, 178, 122]],
          [0.58, [234, 214, 166]],
          [0.82, [248, 236, 198]],
          [1.0, [224, 198, 144]],
        ],
        clamp01(band)
      );
      // Iconic muted teal-olive polar hexagon hood
      const polar = clamp01((Math.abs(sy) - 0.78) / 0.22);
      c = mixRgb(c, [122, 132, 124], polar * 0.65);

      out.r = c[0];
      out.g = c[1];
      out.b = c[2];
      out.bump = clamp01(0.48 + band * 0.25) * 255;
    },
    { withBump: true }
  );
}

function makeUranusPBR(THREE) {
  return makeSpherePBR(THREE, 384, 192, (sx, sy, sz, u, v, lat, lon, out) => {
    const haze = fbm3(sx * 2.2, sy * 5.0, sz * 2.2, 3);
    const band = 0.5 + 0.16 * Math.sin(sy * 9.0 + haze * 1.1) + 0.12 * (haze - 0.5);
    let c = sampleRamp(
      [
        [0.0, [74, 196, 214]],
        [0.45, [124, 224, 236]],
        [0.8, [172, 240, 246]],
        [1.0, [206, 248, 252]],
      ],
      clamp01(band + clamp01((sy - 0.35) * 0.65) * 0.35)
    );
    out.r = c[0];
    out.g = c[1];
    out.b = c[2];
  });
}

function makeNeptunePBR(THREE) {
  return makeSpherePBR(THREE, 384, 192, (sx, sy, sz, u, v, lat, lon, out) => {
    const w1 = fbm3(sx * 2.5 - 1.1, sy * 7.2, sz * 2.5 + 1.7, 4);
    const wl = sy + (w1 - 0.5) * 0.08;
    const band = 0.5 + 0.24 * Math.sin(wl * 14.0) + 0.14 * Math.cos(wl * 26.0 + w1 * 2.2);
    let c = sampleRamp(
      [
        [0.0, [20, 44, 136]],
        [0.35, [34, 78, 192]],
        [0.7, [56, 114, 228]],
        [1.0, [96, 158, 248]],
      ],
      clamp01(band)
    );

    // High-altitude white methane cirrus streaks
    const cirrus = clamp01((fbm3(sx * 3.0, sy * 19.0 + w1 * 2.0, sz * 3.0, 3) - 0.68) * 5.5);
    c = mixRgb(c, [224, 242, 255], cirrus * 0.72);

    // Great Dark Spot
    let dLon = lon - 2.1;
    if (dLon > Math.PI) dLon -= Math.PI * 2;
    if (dLon < -Math.PI) dLon += Math.PI * 2;
    const dist = Math.hypot(dLon / 0.28, (sy + 0.24) / 0.13);
    if (dist < 1.0) {
      c = mixRgb(c, [14, 28, 92], (1 - dist * dist) * 0.82);
    } else if (dist < 1.25 && sy > -0.24) {
      // Bright companion scooter cloud
      c = mixRgb(c, [216, 238, 255], (1 - (dist - 1.0) / 0.25) * 0.52);
    }

    out.r = c[0];
    out.g = c[1];
    out.b = c[2];
  });
}

function makeSaturnRingsTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 32);
  for (let x = 0; x < 1024; x += 1) {
    const u = x / 1024;
    let alpha = 0;
    let col = [228, 206, 166];

    if (u > 0.04 && u < 0.22) {
      // Inner C Ring (translucent smoky ice)
      const k = (u - 0.04) / 0.18;
      alpha = (0.14 + 0.22 * k) * (0.78 + 0.22 * Math.sin(u * 210));
      col = [168, 152, 128];
    } else if (u >= 0.22 && u < 0.59) {
      // Dense bright B Ring with fine ringlets
      const k = (u - 0.22) / 0.37;
      const ringlets = 0.74 + 0.16 * Math.sin(u * 185) + 0.1 * Math.cos(u * 420);
      alpha = (0.68 + 0.24 * Math.sin(k * Math.PI)) * ringlets;
      col = mixRgb([214, 186, 140], [248, 234, 202], 0.5 + 0.5 * Math.sin(u * 62));
    } else if (u >= 0.59 && u < 0.655) {
      // Sharp Cassini Division
      alpha = 0.045;
      col = [92, 84, 72];
    } else if (u >= 0.655 && u < 0.93) {
      // Silvery-cream A Ring with Encke Gap
      const ringlets = 0.78 + 0.22 * Math.sin(u * 260) * Math.cos(u * 95);
      alpha = 0.62 * ringlets;
      col = mixRgb([204, 190, 162], [234, 222, 198], 0.5 + 0.5 * Math.cos(u * 80));
      if (u > 0.855 && u < 0.872) alpha *= 0.08; // Encke gap
    } else if (u > 0.955 && u < 0.975) {
      // Thin outer F Ring
      alpha = 0.28;
      col = [232, 224, 206];
    }

    ctx.fillStyle = `rgba(${Math.round(col[0])},${Math.round(col[1])},${Math.round(col[2])},${clamp01(alpha)})`;
    ctx.fillRect(x, 0, 1, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeAtmosphereMaterial(THREE, colorHex, intensity = 0.85, power = 3.2) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
    },
    vertexShader: `
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(-vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), uPower);
        // Bright sunlit limb scattering + gentle wrap into twilight terminator
        float daySide = smoothstep(-0.32, 0.55, dot(N, sunDir));
        float alpha = fresnel * (0.22 + 0.78 * daySide) * uIntensity;
        gl_FragColor = vec4(uColor * (0.85 + 0.35 * daySide), clamp(alpha, 0.0, 0.92));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

function makeLabelSprite(THREE, text, border = '#38bdf8', sub = '') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = sub ? 148 : 108;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.beginPath();
  ctx.roundRect(12, 12, c.width - 24, c.height - 24, 24);
  ctx.fillStyle = 'rgba(10, 14, 28, 0.86)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px Montserrat, "Segoe UI", sans-serif';
  ctx.fillText(text, c.width / 2, sub ? 54 : c.height / 2 + 2);
  if (sub) {
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 28px Inter, "Segoe UI", sans-serif';
    ctx.fillText(sub, c.width / 2, 102);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ===========================================================================
// 3D Lesson Factory — Cosmos Documentary CGI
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

  // Dynamic handles
  let skyMat = null;
  let bgStars = null;

  // Macro-group 1: Milky Way Barred Spiral
  let galaxyGroup = null;
  let galaxyPoints = null;
  let orionMarker = null;
  let coreLabelSprite = null;

  // Macro-group 2: Solar System
  let solarGroup = null;
  let sunMat = null;
  let sunCoronaShellMat = null;
  let sunCorona = null;
  let sunLight = null;
  let planets = [];
  let earthClouds = null;
  let moonPivot = null;
  let asteroidMesh = null;

  // Macro-group 3: Cinematic Black Hole & Sagittarius A*
  let bhGroup = null;
  let diskMat = null;
  let lensArcMat = null;
  let spacetimeGrid = null;
  let safeStarOrbit = null;
  let bhLight = null;
  let bhLabelSprite = null;

  function init() {
    prevBackground = scene.background;
    prevFog = scene.fog;

    scene.background = new THREE.Color('#040714');
    scene.fog = new THREE.FogExp2('#060a1a', 0.0042);

    // -----------------------------------------------------------------------
    // 1. Deep-Space Nebula GLSL Sky Dome + Parallax Starfield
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
          float h21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
              mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          void main() {
            vec3 d = normalize(vDir);
            vec2 uv = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)));
            float band = exp(-pow(d.y * 2.8 + sin(uv.x * 1.4) * 0.35, 2.0));
            float n1 = noise(uv * 3.2 + vec2(uTime * 0.004, 0.0));
            float n2 = noise(uv * 7.4 - vec2(0.0, uTime * 0.003));
            float neb = band * (n1 * 0.65 + n2 * 0.35);

            vec3 base = vec3(0.015, 0.025, 0.065);
            vec3 indigo = vec3(0.08, 0.14, 0.34);
            vec3 violet = vec3(0.24, 0.11, 0.36);
            vec3 gold = vec3(0.45, 0.28, 0.14);

            vec3 col = base + indigo * neb * 0.9 + violet * smoothstep(0.35, 0.85, neb) * 0.55;
            col += gold * smoothstep(0.55, 0.95, neb * n2) * 0.35;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    root.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(165, 32, 24)), skyMat));

    const starTex = trackTex(makeRadialGlowTexture(THREE, 'rgba(255,255,255,1)', 'rgba(200,225,255,0.45)', 'rgba(180,210,255,0)'));
    const bgCount = 1400;
    const bgPos = new Float32Array(bgCount * 3);
    const bgCol = new Float32Array(bgCount * 3);
    const starCols = [new THREE.Color('#ffffff'), new THREE.Color('#bae6fd'), new THREE.Color('#fef08a'), new THREE.Color('#fbcfe8')];
    for (let i = 0; i < bgCount; i += 1) {
      const theta = hash(i * 3.7) * Math.PI * 2;
      const phi = Math.acos(2 * hash(i * 5.3) - 1);
      const r = 75 + hash(i * 7.9) * 65;
      bgPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      bgPos[i * 3 + 1] = r * Math.cos(phi);
      bgPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const c = starCols[i % starCols.length];
      bgCol[i * 3] = c.r;
      bgCol[i * 3 + 1] = c.g;
      bgCol[i * 3 + 2] = c.b;
    }
    const bgGeo = trackGeo(new THREE.BufferGeometry());
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    bgGeo.setAttribute('color', new THREE.BufferAttribute(bgCol, 3));
    bgStars = new THREE.Points(
      bgGeo,
      trackMat(
        new THREE.PointsMaterial({
          map: starTex,
          size: 0.72,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    root.add(bgStars);

    // Global soft fill & rim light so dark sides of planets stay legible like CGI documentaries
    root.add(new THREE.AmbientLight('#27365e', 0.3));
    const cosmicRim = new THREE.DirectionalLight('#60a5fa', 0.55);
    cosmicRim.position.set(-22, 14, -20);
    root.add(cosmicRim);

    // -----------------------------------------------------------------------
    // 2. MACRO-GROUP 1: Milky Way Barred Spiral (3,000 Points + Orion Arm Marker)
    // -----------------------------------------------------------------------
    galaxyGroup = new THREE.Group();
    const galCount = 3000;
    const galPos = new Float32Array(galCount * 3);
    const galCol = new Float32Array(galCount * 3);
    const coreColor = new THREE.Color('#ffe09a');
    const armColor = new THREE.Color('#7dd3fc');
    const outerColor = new THREE.Color('#a78bfa');
    const tmpCol = new THREE.Color();

    for (let i = 0; i < galCount; i += 1) {
      const isBar = i < 420;
      let x = 0;
      let y = 0;
      let z = 0;
      let distNorm = 0;

      if (isBar) {
        // Central golden galactic bar
        const u = (hash(i * 2.3) - 0.5) * 6.4;
        const v = (hash(i * 4.7) - 0.5) * 1.9;
        const rot = 0.45;
        x = u * Math.cos(rot) - v * Math.sin(rot);
        z = u * Math.sin(rot) + v * Math.cos(rot);
        y = (hash(i * 8.1) - 0.5) * 0.9 * (1 - Math.abs(u) / 4.2);
        distNorm = Math.min(1, Math.hypot(x, z) / 14);
      } else {
        const armIdx = i % 4;
        const radius = 1.6 + Math.pow(hash(i * 3.1), 0.78) * 13.5;
        const spin = radius * 0.42;
        const baseAng = (armIdx * Math.PI * 2) / 4;
        const scatter = (hash(i * 6.7) - 0.5) * (0.48 + radius * 0.04);
        const ang = baseAng + spin + scatter;
        x = Math.cos(ang) * radius;
        z = Math.sin(ang) * radius;
        y = (hash(i * 9.3) - 0.5) * (1.35 / (1 + radius * 0.16));
        distNorm = clamp01(radius / 15.0);
      }

      galPos[i * 3] = x;
      galPos[i * 3 + 1] = y;
      galPos[i * 3 + 2] = z;

      if (distNorm < 0.35) {
        tmpCol.copy(coreColor).lerp(armColor, distNorm / 0.35);
      } else {
        tmpCol.copy(armColor).lerp(outerColor, (distNorm - 0.35) / 0.65);
      }
      galCol[i * 3] = tmpCol.r;
      galCol[i * 3 + 1] = tmpCol.g;
      galCol[i * 3 + 2] = tmpCol.b;
    }

    const galGeo = trackGeo(new THREE.BufferGeometry());
    galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
    galGeo.setAttribute('color', new THREE.BufferAttribute(galCol, 3));
    galaxyPoints = new THREE.Points(
      galGeo,
      trackMat(
        new THREE.PointsMaterial({
          map: starTex,
          size: 0.48,
          vertexColors: true,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    galaxyGroup.add(galaxyPoints);

    // Galactic core warm volumetric glow
    const coreGlowTex = trackTex(makeRadialGlowTexture(THREE, 'rgba(255,240,185,0.95)', 'rgba(251,146,60,0.45)', 'rgba(251,146,60,0)'));
    const coreGlow = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: coreGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    );
    coreGlow.scale.set(9.5, 9.5, 1);
    galaxyGroup.add(coreGlow);

    // Orion Arm marker ("Braccio di Orione — Noi siamo qui!")
    orionMarker = new THREE.Group();
    orionMarker.position.set(4.2, 0.15, 3.6);
    const orionRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.95, 0.05, 10, 32)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.9 }))
    );
    orionRing.rotation.x = Math.PI * 0.5;
    const orionDot = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.18, 12, 10)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#fde047' }))
    );
    const orionLbl = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: trackTex(makeLabelSprite(THREE, 'Braccio di Orione', '#38bdf8', 'Sistema Solare (~26.000 a.l.)')), transparent: true }))
    );
    orionLbl.position.set(0, 1.55, 0);
    orionLbl.scale.set(4.6, 1.35, 1);
    orionMarker.add(orionRing, orionDot, orionLbl);
    galaxyGroup.add(orionMarker);

    // Sagittarius A* core label (used in Ch 6 finale)
    coreLabelSprite = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: trackTex(makeLabelSprite(THREE, 'Sagittarius A*', '#f59e0b', '> 4 milioni di masse solari')), transparent: true }))
    );
    coreLabelSprite.position.set(0, 4.4, 0);
    coreLabelSprite.scale.set(5.4, 1.55, 1);
    coreLabelSprite.visible = false;
    galaxyGroup.add(coreLabelSprite);

    root.add(galaxyGroup);

    // -----------------------------------------------------------------------
    // 3. MACRO-GROUP 2: Solar System (Photoreal GLSL Sun + 8 PBR Planets + 240 Instanced Asteroids)
    // -----------------------------------------------------------------------
    solarGroup = new THREE.Group();

    // High-detail GLSL Sun photosphere: 3D FBM granulation, domain-warped plasma, sunspots & limb darkening
    sunMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDir;
          varying vec3 vPos;
          void main() {
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPos.xyz);
            vPos = normalize(position);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          varying vec3 vPos;

          float hash31(vec3 p) {
            p = fract(p * vec3(0.1031, 0.1030, 0.0973));
            p += dot(p, p.yxz + 33.33);
            return fract((p.x + p.y) * p.z);
          }

          float vnoise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(
                mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
                mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
                f.y
              ),
              mix(
                mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
                mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
                f.y
              ),
              f.z
            );
          }

          float fbm(vec3 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 5; i++) {
              v += a * vnoise(p);
              p = p * 2.08 + vec3(17.1, 31.7, 11.3);
              a *= 0.5;
            }
            return v;
          }

          void main() {
            // Slow solar differential rotation
            float ang = uTime * 0.07;
            mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
            vec3 p = vPos;
            p.xz = rot * p.xz;

            // Domain-warped convective granulation
            vec3 q = vec3(
              fbm(p * 3.8 + vec3(uTime * 0.09, 0.0, 0.0)),
              fbm(p * 3.8 + vec3(0.0, -uTime * 0.08, 4.2)),
              fbm(p * 3.8 + vec3(2.7, 0.0, uTime * 0.07))
            );
            float gran = fbm(p * 7.8 + q * 1.9 + vec3(0.0, uTime * 0.11, 0.0));
            float fineCells = vnoise(p * 24.0 + q * 3.2 - uTime * 0.25);
            float plasma = clamp(gran * 0.72 + fineCells * 0.28, 0.0, 1.0);

            // Active bright faculae & dark magnetic sunspots (umbra + penumbra)
            float spotField = fbm(p * 3.4 + q * 0.55);
            float penumbra = smoothstep(0.34, 0.25, spotField);
            float umbra = smoothstep(0.28, 0.20, spotField);
            float faculae = smoothstep(0.68, 0.88, gran);

            // Physical solar color palette + limb darkening
            vec3 umbraCol = vec3(0.16, 0.03, 0.005);
            vec3 deepOrange = vec3(0.84, 0.22, 0.02);
            vec3 solarGold = vec3(1.0, 0.62, 0.14);
            vec3 hotWhite = vec3(1.0, 0.97, 0.84);

            vec3 col = mix(deepOrange, solarGold, smoothstep(0.22, 0.62, plasma));
            col = mix(col, hotWhite, smoothstep(0.56, 0.92, plasma + faculae * 0.24));

            // Blend sunspots
            col = mix(col, vec3(0.42, 0.10, 0.015), penumbra * 0.75);
            col = mix(col, umbraCol, umbra * 0.92);

            // Limb darkening (bright blazing disk center -> deeper orange-crimson rim)
            float ndv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
            float limbDark = pow(ndv, 0.42);
            vec3 limbTint = mix(vec3(0.95, 0.34, 0.05), vec3(1.0, 0.98, 0.92), limbDark);
            col *= limbTint * (0.68 + 0.48 * limbDark);

            // Incandescent chromospheric rim flare
            float rim = pow(1.0 - ndv, 3.2);
            col += vec3(1.0, 0.52, 0.14) * rim * 0.95;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    const sunMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(2.15, 56, 42)), sunMat);
    solarGroup.add(sunMesh);

    // Animated GLSL chromosphere & coronal streamers shell around the Sun
    sunCoronaShellMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDir;
          varying vec3 vPos;
          void main() {
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPos.xyz);
            vPos = normalize(position);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          varying vec3 vPos;
          void main() {
            float ndv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
            float rim = pow(1.0 - ndv, 2.8);
            float wave1 = sin(vPos.x * 9.0 + uTime * 1.1) * cos(vPos.y * 8.0 - uTime * 0.85) * sin(vPos.z * 9.0 + uTime * 0.7);
            float wave2 = sin(vPos.x * 16.0 - uTime * 1.6 + vPos.y * 12.0);
            float prominence = 0.65 + 0.35 * (wave1 * 0.65 + wave2 * 0.35);
            vec3 col = mix(vec3(1.0, 0.36, 0.06), vec3(1.0, 0.85, 0.42), rim);
            gl_FragColor = vec4(col, clamp(rim * prominence * 0.82, 0.0, 0.9));
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
      })
    );
    const sunCoronaShell = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(2.42, 42, 32)), sunCoronaShellMat);
    solarGroup.add(sunCoronaShell);

    const sunGlowTex = trackTex(
      makeRadialGlowTexture(THREE, 'rgba(255,248,214,0.88)', 'rgba(255,152,48,0.34)', 'rgba(255,90,15,0)')
    );
    sunCorona = new THREE.Sprite(
      trackMat(
        new THREE.SpriteMaterial({
          map: sunGlowTex,
          transparent: true,
          opacity: 0.88,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    sunCorona.scale.set(9.4, 9.4, 1);
    solarGroup.add(sunCorona);

    sunLight = new THREE.PointLight('#fff0d2', 4.2, 85, 0.48);
    solarGroup.add(sunLight);

    // 8 Planets configuration (orbital phases mathematically aligned to cameraKeyframes close-ups!)
    const planetDefs = [
      {
        name: 'Mercurio',
        sub: 'Il più piccolo',
        r: 0.28,
        orbit: 3.6,
        speed: 0.045,
        phase: -0.194,
        focusWindow: [39.0, 43.4],
        pbr: () => makeMercuryPBR(THREE),
        bumpScale: 0.032,
        roughness: 0.94,
        border: '#94a3b8',
      },
      {
        name: 'Venere',
        sub: '465 °C • Effetto serra',
        r: 0.46,
        orbit: 5.0,
        speed: 0.036,
        phase: -0.1392,
        focusWindow: [43.2, 48.2],
        pbr: () => makeVenusPBR(THREE),
        bumpScale: 0.01,
        roughness: 0.72,
        atmo: { color: '#ffd27a', intensity: 0.88, power: 2.6, scale: 1.065 },
        border: '#f59e0b',
      },
      {
        name: 'Terra',
        sub: 'Acqua liquida e vita',
        r: 0.56,
        orbit: 6.6,
        speed: 0.028,
        phase: -0.3984,
        focusWindow: [48.2, 53.6],
        pbr: () => makeEarthPBR(THREE),
        bumpScale: 0.026,
        roughness: 0.92,
        atmo: { color: '#58b8ff', intensity: 0.95, power: 2.9, scale: 1.06 },
        border: '#38bdf8',
        isEarth: true,
      },
      {
        name: 'Marte',
        sub: 'Il pianeta rosso',
        r: 0.42,
        orbit: 8.2,
        speed: 0.022,
        phase: -0.5628,
        focusWindow: [53.4, 58.2],
        pbr: () => makeMarsPBR(THREE),
        bumpScale: 0.036,
        roughness: 0.92,
        atmo: { color: '#ff9b6a', intensity: 0.48, power: 3.4, scale: 1.045 },
        border: '#f97316',
      },
      {
        name: 'Giove',
        sub: 'Grande Macchia Rossa',
        r: 1.32,
        orbit: 11.6,
        speed: 0.016,
        phase: -0.3536,
        focusWindow: [60.2, 64.8],
        pbr: () => makeJupiterPBR(THREE),
        bumpScale: 0.012,
        roughness: 0.74,
        atmo: { color: '#ffcf96', intensity: 0.42, power: 3.6, scale: 1.038 },
        border: '#fb923c',
      },
      {
        name: 'Saturno',
        sub: 'Anelli di ghiaccio e roccia',
        r: 1.08,
        orbit: 14.8,
        speed: 0.013,
        phase: -0.5092,
        focusWindow: [64.6, 69.2],
        pbr: () => makeSaturnPBR(THREE),
        bumpScale: 0.008,
        roughness: 0.76,
        atmo: { color: '#ffe8b6', intensity: 0.38, power: 3.6, scale: 1.038 },
        border: '#fde047',
        hasRings: true,
      },
      {
        name: 'Urano',
        sub: 'Inclinato di 98°',
        r: 0.78,
        orbit: 17.8,
        speed: 0.01,
        phase: -0.258,
        focusWindow: [69.0, 74.2],
        pbr: () => makeUranusPBR(THREE),
        bumpScale: 0,
        roughness: 0.68,
        atmo: { color: '#7ceeff', intensity: 0.75, power: 2.8, scale: 1.055 },
        border: '#22d3ee',
        tiltDeg: 98,
      },
      {
        name: 'Nettuno',
        sub: 'Venti supersonici',
        r: 0.76,
        orbit: 20.6,
        speed: 0.008,
        phase: -0.3872,
        focusWindow: [74.0, 78.6],
        pbr: () => makeNeptunePBR(THREE),
        bumpScale: 0,
        roughness: 0.64,
        atmo: { color: '#589eff', intensity: 0.85, power: 2.7, scale: 1.058 },
        border: '#60a5fa',
      },
    ];

    const saturnRingTex = trackTex(makeSaturnRingsTexture(THREE));
    const cloudTex = trackTex(makeCloudTexture(THREE));

    planetDefs.forEach((pd) => {
      // Thin luminous orbital track
      const orbRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(pd.orbit, 0.018, 6, 96)),
        trackMat(new THREE.MeshBasicMaterial({ color: pd.border, transparent: true, opacity: 0.24 }))
      );
      orbRing.rotation.x = Math.PI * 0.5;
      solarGroup.add(orbRing);

      const pivot = new THREE.Group();
      const bodyGrp = new THREE.Group();

      const pbr = pd.pbr();
      trackTex(pbr.map);
      if (pbr.bumpMap) trackTex(pbr.bumpMap);
      if (pbr.roughnessMap) trackTex(pbr.roughnessMap);

      const matOpts = {
        map: pbr.map,
        roughness: pd.roughness,
        metalness: pd.isEarth ? 0.08 : 0.03,
      };
      if (pbr.bumpMap && pd.bumpScale > 0) {
        matOpts.bumpMap = pbr.bumpMap;
        matOpts.bumpScale = pd.bumpScale;
      }
      if (pbr.roughnessMap) {
        matOpts.roughnessMap = pbr.roughnessMap;
      }
      const pMat = trackMat(new THREE.MeshStandardMaterial(matOpts));
      const sphere = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(pd.r, 48, 36)), pMat);
      bodyGrp.add(sphere);

      // Photoreal sunlit-limb Fresnel atmospheric scattering shell
      if (pd.atmo) {
        const atmoMesh = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(pd.r * pd.atmo.scale, 40, 30)),
          trackMat(makeAtmosphereMaterial(THREE, pd.atmo.color, pd.atmo.intensity, pd.atmo.power))
        );
        bodyGrp.add(atmoMesh);
      }

      if (pd.isEarth) {
        earthClouds = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(pd.r * 1.022, 40, 30)),
          trackMat(
            new THREE.MeshStandardMaterial({
              map: cloudTex,
              transparent: true,
              opacity: 0.88,
              roughness: 0.9,
              metalness: 0.0,
              depthWrite: false,
            })
          )
        );
        bodyGrp.add(earthClouds);

        moonPivot = new THREE.Group();
        const moonPbr = makeMoonPBR(THREE);
        trackTex(moonPbr.map);
        if (moonPbr.bumpMap) trackTex(moonPbr.bumpMap);
        const moon = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(0.135, 28, 22)),
          trackMat(
            new THREE.MeshStandardMaterial({
              map: moonPbr.map,
              bumpMap: moonPbr.bumpMap,
              bumpScale: 0.018,
              roughness: 0.95,
              metalness: 0.02,
            })
          )
        );
        moon.position.x = 1.05;
        moonPivot.add(moon);
        bodyGrp.add(moonPivot);
      }

      if (pd.hasRings) {
        const ringGeo = trackGeo(new THREE.RingGeometry(pd.r * 1.3, pd.r * 2.42, 96));
        // Map UVs radially from inner to outer radius so high-res banded ring texture wraps cleanly
        const uv = ringGeo.attributes.uv;
        const pos = ringGeo.attributes.position;
        for (let i = 0; i < pos.count; i += 1) {
          const dist = Math.hypot(pos.getX(i), pos.getY(i));
          const u = clamp01((dist - pd.r * 1.3) / (pd.r * 2.42 - pd.r * 1.3));
          uv.setXY(i, u, 0.5);
        }
        const rings = new THREE.Mesh(
          ringGeo,
          trackMat(
            new THREE.MeshStandardMaterial({
              map: saturnRingTex,
              transparent: true,
              side: THREE.DoubleSide,
              roughness: 0.72,
              metalness: 0.04,
              depthWrite: false,
            })
          )
        );
        rings.rotation.x = Math.PI * 0.5 - 0.42;
        bodyGrp.add(rings);
      }

      if (pd.tiltDeg) {
        sphere.rotation.z = (pd.tiltDeg * Math.PI) / 180;
        const uRing = new THREE.Mesh(
          trackGeo(new THREE.RingGeometry(pd.r * 1.36, pd.r * 1.56, 64)),
          trackMat(new THREE.MeshBasicMaterial({ color: '#c4f5fc', transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false }))
        );
        uRing.rotation.y = Math.PI * 0.5;
        uRing.rotation.z = (pd.tiltDeg * Math.PI) / 180;
        bodyGrp.add(uRing);
      }

      // Clean floating label sprite scaled proportionally to planet radius
      const lblW = 1.8 + pd.r * 1.65;
      const lbl = new THREE.Sprite(
        trackMat(new THREE.SpriteMaterial({ map: trackTex(makeLabelSprite(THREE, pd.name, pd.border, pd.sub)), transparent: true }))
      );
      lbl.position.y = pd.r + 0.52 + pd.r * 0.35;
      lbl.scale.set(lblW, lblW * 0.3, 1);
      bodyGrp.add(lbl);

      pivot.add(bodyGrp);
      solarGroup.add(pivot);
      planets.push({ def: pd, pivot, bodyGrp, sphere, label: lbl });
    });

    // Asteroid Belt between Mars (7.9) and Jupiter (11.4): 240 rocks in 1 InstancedMesh!
    const astCount = 240;
    const astGeo = trackGeo(new THREE.DodecahedronGeometry(0.11, 0));
    const astMat = trackMat(new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.92, metalness: 0.1 }));
    asteroidMesh = new THREE.InstancedMesh(astGeo, astMat, astCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < astCount; i += 1) {
      const ang = hash(i * 4.1) * Math.PI * 2;
      const rad = 8.95 + hash(i * 6.3) * 1.45;
      const y = (hash(i * 8.7) - 0.5) * 0.62;
      dummy.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
      dummy.rotation.set(hash(i * 2.1) * 6, hash(i * 3.3) * 6, hash(i * 5.7) * 6);
      const sx = 0.65 + hash(i * 7.1) * 1.1;
      const sy = 0.55 + hash(i * 9.1) * 0.9;
      const sz = 0.65 + hash(i * 11.3) * 1.1;
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      asteroidMesh.setMatrixAt(i, dummy.matrix);
    }
    asteroidMesh.instanceMatrix.needsUpdate = true;
    solarGroup.add(asteroidMesh);

    solarGroup.visible = false;
    root.add(solarGroup);

    // -----------------------------------------------------------------------
    // 4. MACRO-GROUP 3: Cinematic Black Hole & Sagittarius A* (GLSL Disk + Lensing + Spacetime Funnel)
    // -----------------------------------------------------------------------
    bhGroup = new THREE.Group();

    // Pure black Event Horizon sphere
    const horizon = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(2.05, 36, 28)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#000000' }))
    );
    bhGroup.add(horizon);

    // Thin incandescent photon ring around event horizon
    const photonRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.12, 0.065, 14, 64)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#fff7ed', transparent: true, opacity: 0.95 }))
    );
    bhGroup.add(photonRing);

    // Swirling GLSL Accretion Disk shader
    const diskShaderSrc = {
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r < 0.34 || r > 1.0) discard;
          float ang = atan(p.y, p.x);
          float swirl = sin(ang * 4.0 - uTime * 2.6 + r * 14.0) * 0.5 + 0.5;
          float streak = sin(ang * 11.0 - uTime * 4.2 + r * 26.0) * 0.5 + 0.5;
          float radial = smoothstep(0.34, 0.44, r) * (1.0 - smoothstep(0.68, 1.0, r));
          float doppler = 0.72 + 0.38 * cos(ang + 0.7);

          vec3 hot = vec3(1.0, 0.97, 0.85);
          vec3 mid = vec3(1.0, 0.52, 0.12);
          vec3 outer = vec3(0.58, 0.10, 0.04);
          float heat = clamp((1.0 - (r - 0.34) / 0.66) * 0.8 + swirl * 0.28 + streak * 0.18, 0.0, 1.0);
          vec3 col = mix(outer, mid, smoothstep(0.12, 0.62, heat));
          col = mix(col, hot, smoothstep(0.62, 0.96, heat));
          col *= doppler;

          float alpha = radial * (0.65 + swirl * 0.35);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    };
    diskMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: diskShaderSrc.vertexShader,
        fragmentShader: diskShaderSrc.fragmentShader,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const mainDisk = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(13.2, 13.2)), diskMat);
    mainDisk.rotation.x = Math.PI * 0.5 - 0.14;
    bhGroup.add(mainDisk);

    // Gravitational Lensing Upper & Lower Warped Halo (Interstellar silhouette!)
    lensArcMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: diskShaderSrc.vertexShader,
        fragmentShader: diskShaderSrc.fragmentShader,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const lensArc = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.8, 8.8)), lensArcMat);
    lensArc.rotation.y = 0.08;
    bhGroup.add(lensArc);

    // Subtle relativistic polar jets
    const jetMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#818cf8',
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const jetTop = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.95, 11.5, 16, 1, true)), jetMat);
    jetTop.position.y = 7.4;
    jetTop.rotation.x = Math.PI;
    const jetBot = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.95, 11.5, 16, 1, true)), jetMat);
    jetBot.position.y = -7.4;
    bhGroup.add(jetTop, jetBot);

    // Warped Spacetime Curvature Grid (gravity funnel underneath)
    const gridGeo = trackGeo(new THREE.PlaneGeometry(24, 24, 34, 34));
    gridGeo.rotateX(-Math.PI * 0.5);
    const gPos = gridGeo.attributes.position;
    for (let i = 0; i < gPos.count; i += 1) {
      const gx = gPos.getX(i);
      const gz = gPos.getZ(i);
      const dist = Math.hypot(gx, gz);
      const dip = -4.8 / (dist * 0.55 + 0.95);
      gPos.setY(i, -2.2 + dip);
    }
    spacetimeGrid = new THREE.Mesh(
      gridGeo,
      trackMat(new THREE.MeshBasicMaterial({ color: '#38bdf8', wireframe: true, transparent: true, opacity: 0.26 }))
    );
    bhGroup.add(spacetimeGrid);

    // Safe orbiting bright blue-white star (Ch 6 myth-buster: black holes don't suck everything!)
    safeStarOrbit = new THREE.Group();
    const safeTrack = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(7.4, 0.03, 8, 72)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.42 }))
    );
    safeTrack.rotation.x = Math.PI * 0.5;
    const safeStar = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.36, 16, 14)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#e0f2fe' }))
    );
    safeStar.position.x = 7.4;
    const safeHalo = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: starTex, color: '#7dd3fc', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    );
    safeHalo.scale.set(2.4, 2.4, 1);
    safeStar.add(safeHalo);
    safeStarOrbit.add(safeTrack, safeStar);
    safeStarOrbit.rotation.z = 0.22;
    bhGroup.add(safeStarOrbit);

    bhLight = new THREE.PointLight('#ff9e44', 2.8, 36, 1.3);
    bhGroup.add(bhLight);

    bhLabelSprite = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: trackTex(makeLabelSprite(THREE, 'Orizzonte degli Eventi', '#f59e0b', 'Disco di accrescimento')), transparent: true }))
    );
    bhLabelSprite.position.set(0, 4.9, 0);
    bhLabelSprite.scale.set(5.2, 1.48, 1);
    bhGroup.add(bhLabelSprite);

    bhGroup.visible = false;
    root.add(bhGroup);

    scene.add(root);
  }

  function update(timeSec, dt, state = {}) {
    const chapterIndex = Number.isFinite(state.chapterIndex) ? state.chapterIndex : 0;

    if (skyMat) skyMat.uniforms.uTime.value = timeSec;
    if (bgStars) bgStars.rotation.y = timeSec * 0.004;

    // 1. Milky Way visibility: Ch 1 (0..20.5s) AND epic return in Ch 6 finale (107..124s)
    if (galaxyGroup) {
      const introVis = smoothWindow(timeSec, -0.5, 0.8, 18.6, 20.4);
      const finaleVis = smoothWindow(timeSec, 107.2, 111.0, 126.0, 128.0);
      const galVis = Math.max(introVis, finaleVis);
      galaxyGroup.visible = galVis > 0.01;
      galaxyGroup.scale.setScalar(Math.max(0.01, lerp(0.55, 1.0, galVis)));
      galaxyGroup.rotation.y = timeSec * 0.065;

      if (orionMarker) {
        const showOrion = introVis > 0.1 && timeSec >= 8.5;
        orionMarker.visible = showOrion;
        orionMarker.scale.setScalar(1.0 + Math.sin(timeSec * 3.8) * 0.1);
      }
      if (coreLabelSprite) {
        coreLabelSprite.visible = finaleVis > 0.35;
      }
    }

    // 2. Solar System visibility: Ch 2..4 (18.6..80.0s)
    if (solarGroup) {
      const solVis = smoothWindow(timeSec, 18.6, 20.6, 77.8, 79.8);
      solarGroup.visible = solVis > 0.01;
      solarGroup.scale.setScalar(Math.max(0.01, easeOutCubic(solVis)));

      if (sunMat) sunMat.uniforms.uTime.value = timeSec;
      if (sunCoronaShellMat) sunCoronaShellMat.uniforms.uTime.value = timeSec;
      if (sunCorona) {
        const pulse = 1 + Math.sin(timeSec * 1.8) * 0.032;
        sunCorona.scale.set(9.4 * pulse, 9.4 * pulse, 1);
      }
      if (sunLight) sunLight.intensity = 4.2 * solVis;

      // Deterministic planet orbits + realistic self-rotation (aligned with cameraKeyframes)
      const orbitT = timeSec - 38.0;
      planets.forEach((p, idx) => {
        const ang = p.def.phase + orbitT * p.def.speed;
        p.bodyGrp.position.set(Math.cos(ang) * p.def.orbit, 0, Math.sin(ang) * p.def.orbit);
        p.sphere.rotation.y = timeSec * (0.28 + idx * 0.035);

        // Show label crisply on the planet currently in focus (no overlapping background labels)
        const [fw0, fw1] = p.def.focusWindow;
        p.label.visible = timeSec >= fw0 && timeSec <= fw1;
      });

      if (earthClouds) earthClouds.rotation.y = timeSec * 0.42;
      if (moonPivot) moonPivot.rotation.y = timeSec * 1.15;
      if (asteroidMesh) asteroidMesh.rotation.y = timeSec * 0.045;
    }

    // 3. Black Hole visibility: Ch 5..6 (78.4..124s)
    if (bhGroup) {
      const bhVis = smoothWindow(timeSec, 78.4, 80.6, 126.0, 128.0);
      bhGroup.visible = bhVis > 0.01;
      // Scale down smoothly in finale as it sits inside the galactic core!
      const coreShrink = timeSec >= 107.2 ? lerp(1.0, 0.34, easeOutCubic((timeSec - 107.2) / 5.0)) : 1.0;
      bhGroup.scale.setScalar(Math.max(0.01, easeOutCubic(bhVis) * coreShrink));

      if (diskMat) diskMat.uniforms.uTime.value = timeSec;
      if (lensArcMat) lensArcMat.uniforms.uTime.value = timeSec * 0.9;
      if (bhLight) bhLight.intensity = 2.8 * bhVis;

      if (spacetimeGrid) {
        spacetimeGrid.visible = timeSec < 109.0;
        spacetimeGrid.rotation.y = timeSec * 0.04;
      }
      if (safeStarOrbit) {
        safeStarOrbit.visible = timeSec >= 99.0 && timeSec < 112.0;
        safeStarOrbit.rotation.y = (timeSec - 99.0) * 0.85;
      }
      if (bhLabelSprite) {
        bhLabelSprite.visible = chapterIndex === 4;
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
