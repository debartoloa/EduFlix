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
    { atSec: 0, position: [14, 7.5, 29], target: [0, 3.8, -4] },
    { atSec: 14, position: [-9, 4.6, 22], target: [2, 2.5, -2] },
    { atSec: 19, position: [11, 5.2, 18], target: [0, 6.5, -18] },
    { atSec: 29, position: [4, 3.8, 17], target: [0, 10.5, -22] },
    { atSec: 34, position: [-16, 11.5, 34], target: [0, 14, -22] },
    { atSec: 46, position: [20, 13.5, 36], target: [0, 16, -22] },
    { atSec: 50, position: [-6, 4.8, 21], target: [1, 3.2, 2] },
    { atSec: 62, position: [8, 4.2, 16], target: [0, 2.6, 0] },
    { atSec: 67, position: [-14, 8.5, 30], target: [0, 7.2, -16] },
    { atSec: 77, position: [10, 5.5, 26], target: [0, 4.0, -6] },
    { atSec: 83, position: [-13, 10.5, 32], target: [0, 5.5, -8] },
    { atSec: 90, position: [16, 12.0, 33], target: [0, 6.2, -10] },
  ],
  audioTracks: [
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (IT • Neural)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-diego',
      lang: 'it',
      label: 'Diego (IT • Neural)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/it/diego/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from({ length: 12 }, (_, i) => `./lessons/audio/eruzione-pompei/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`),
    },
  ],
};

// Deterministic pseudo-random helper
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

function smoothWindow(t, a, b, c, d) {
  if (t <= a || t >= d) return 0;
  if (t < b) return (t - a) / Math.max(0.001, b - a);
  if (t > c) return 1 - (t - c) / Math.max(0.001, d - c);
  return 1;
}

function makeLabelSprite(THREE, text, borderColor = '#E50914') {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '700 32px Montserrat, Inter, sans-serif';
  const tw = Math.min(480, ctx.measureText(text).width);
  const bw = tw + 56;
  const bh = 70;
  const bx = (canvas.width - bw) / 2;
  const by = (canvas.height - bh) / 2;

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 22);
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
  sprite.scale.set(5.4, 1.24, 1);
  return { sprite, texture, material };
}

function makeCobbleTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4a433d';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i += 1) {
    const x = hash(i * 3.1) * 512;
    const y = hash(i * 7.7) * 512;
    const rw = 24 + hash(i * 2.3) * 44;
    const rh = 18 + hash(i * 5.9) * 32;
    const shade = 78 + Math.floor(hash(i * 11.1) * 40);
    ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
    ctx.beginPath();
    ctx.roundRect(x, y, rw, rh, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(30, 26, 22, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeVolcanoTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#3a2d28'); // Dark rocky crater top
  g.addColorStop(0.28, '#5a4338'); // Volcanic basalt
  g.addColorStop(0.55, '#4c5234'); // Scrub & pine slopes
  g.addColorStop(1.0, '#3d4f2f'); // Fertile green base
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 420; i += 1) {
    const x = hash(i * 4.3) * 512;
    const y = hash(i * 9.1) * 512;
    ctx.fillStyle = y < 180 ? 'rgba(30,22,20,0.32)' : 'rgba(65,92,42,0.28)';
    ctx.fillRect(x, y, 4 + hash(i) * 14, 18 + hash(i * 2) * 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLesson({ THREE, scene }) {
  const root = new THREE.Group();
  const disposables = [];
  const tGeo = (g) => { disposables.push(g); return g; };
  const tMat = (m) => { disposables.push(m); return m; };
  const tTex = (tx) => { disposables.push(tx); return tx; };

  let skyColorDay = null;
  let skyColorAmber = null;
  let skyColorAsh = null;
  let skyColorTwilight = null;
  let tmpColor = null;

  let sunLight = null;
  let hemiLight = null;
  let craterLight = null;
  let lightningLight = null;
  let magmaLight = null;

  let volcanoMesh = null;
  let magmaGlow = null;
  let craterLava = null;
  let ashGroundOverlay = null;
  let templeGroup = null;
  let plumeSpheres = [];
  let umbrellaSpheres = [];
  let lightningBolts = [];
  let surgeClouds = [];
  let lapilliPoints = null;
  let lapilliBase = [];
  let lavaBombs = [];
  let citizens = [];
  let labels = {};

  function createRomanCitizen(opts, sharedGeos) {
    const {
      tunicColor,
      togaColor,
      skinColor = 0xe0ac82,
      hairColor = 0x2c1d14,
      scale = 1,
      role = 'citizen',
    } = opts;

    const g = new THREE.Group();
    g.scale.setScalar(scale);

    const tunicMat = tMat(new THREE.MeshStandardMaterial({ color: tunicColor, roughness: 0.78 }));
    const togaMat = tMat(new THREE.MeshStandardMaterial({ color: togaColor, roughness: 0.72 }));
    const skinMat = tMat(new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.68 }));
    const hairMat = tMat(new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 }));

    // Torso / Tunic
    const torso = new THREE.Mesh(sharedGeos.torso, tunicMat);
    torso.position.y = 1.02;
    g.add(torso);

    // Draped Toga sash
    const sash = new THREE.Mesh(sharedGeos.sash, togaMat);
    sash.position.set(0.03, 1.06, 0.04);
    sash.rotation.set(0.15, 0.12, 0.45);
    g.add(sash);

    // Skirt / Lower tunic
    const skirt = new THREE.Mesh(sharedGeos.skirt, togaMat);
    skirt.position.y = 0.6;
    g.add(skirt);

    // Head + hair
    const headPivot = new THREE.Group();
    headPivot.position.y = 1.54;
    const head = new THREE.Mesh(sharedGeos.head, skinMat);
    headPivot.add(head);
    const hair = new THREE.Mesh(sharedGeos.hair, hairMat);
    hair.position.set(0, 0.08, -0.02);
    headPivot.add(hair);

    // Optional guard crest
    if (role === 'guard') {
      const crestMat = tMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 }));
      const crest = new THREE.Mesh(sharedGeos.crest, crestMat);
      crest.position.set(0, 0.25, 0);
      headPivot.add(crest);
    }
    g.add(headPivot);

    // Arms (pivots for animated gestures / fleeing!)
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.27, 1.32, 0);
    const lMesh = new THREE.Mesh(sharedGeos.arm, tunicMat);
    lMesh.position.y = -0.22;
    leftArm.add(lMesh);
    g.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.27, 1.32, 0);
    const rMesh = new THREE.Mesh(sharedGeos.arm, tunicMat);
    rMesh.position.y = -0.22;
    rightArm.add(rMesh);
    g.add(rightArm);

    // Optional amphora carried by merchant
    if (role === 'merchant') {
      const potMat = tMat(new THREE.MeshStandardMaterial({ color: 0xc26d3d, roughness: 0.65 }));
      const pot = new THREE.Mesh(sharedGeos.amphora, potMat);
      pot.position.set(0.05, -0.38, 0.16);
      rightArm.add(pot);
    }

    // Legs
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.1, 0.45, 0);
    const llMesh = new THREE.Mesh(sharedGeos.leg, skinMat);
    llMesh.position.y = -0.22;
    leftLeg.add(llMesh);
    g.add(leftLeg);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.1, 0.45, 0);
    const rlMesh = new THREE.Mesh(sharedGeos.leg, skinMat);
    rlMesh.position.y = -0.22;
    rightLeg.add(rlMesh);
    g.add(rightLeg);

    return { group: g, headPivot, leftArm, rightArm, leftLeg, rightLeg };
  }

  function createStonePine(x, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    const trunkMat = tMat(new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.92 }));
    const needleMat = tMat(new THREE.MeshStandardMaterial({ color: 0x2f5a2e, roughness: 0.85 }));
    const trunk = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.16, 0.24, 3.8, 10)), trunkMat);
    trunk.position.y = 1.9;
    const crown = new THREE.Mesh(tGeo(new THREE.SphereGeometry(1.75, 16, 12)), needleMat);
    crown.scale.set(1.25, 0.46, 1.25);
    crown.position.y = 4.1;
    g.add(trunk, crown);
    return g;
  }

  function createRomanHouse(x, z, w, h, d, wallColor, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const wallMat = tMat(new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.86 }));
    const roofMat = tMat(new THREE.MeshStandardMaterial({ color: 0xa44a2a, roughness: 0.78 }));
    const body = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w, h, d)), wallMat);
    body.position.y = h / 2;
    const roof = new THREE.Mesh(tGeo(new THREE.ConeGeometry(Math.max(w, d) * 0.76, h * 0.42, 4)), roofMat);
    roof.position.y = h + h * 0.2;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    // Door recess
    const doorMat = tMat(new THREE.MeshStandardMaterial({ color: 0x231712, roughness: 0.95 }));
    const door = new THREE.Mesh(tGeo(new THREE.BoxGeometry(Math.min(1.4, w * 0.28), Math.min(2.2, h * 0.52), 0.16)), doorMat);
    door.position.set(0, Math.min(1.1, h * 0.26), d / 2 + 0.02);
    g.add(body, roof, door);
    return g;
  }

  function init() {
    skyColorDay = new THREE.Color(0x5da4e0);
    skyColorAmber = new THREE.Color(0x6b3a22);
    skyColorAsh = new THREE.Color(0x1f191a);
    skyColorTwilight = new THREE.Color(0x2d2426);
    tmpColor = new THREE.Color();

    scene.background = skyColorDay.clone();
    scene.fog = new THREE.FogExp2(0x7fb4e4, 0.0085);

    // Lighting
    hemiLight = new THREE.HemisphereLight(0xcfe8ff, 0x6b5a45, 0.95);
    sunLight = new THREE.DirectionalLight(0xfff0d1, 2.35);
    sunLight.position.set(28, 34, 24);
    craterLight = new THREE.PointLight(0xff4e17, 0, 95, 1.35);
    craterLight.position.set(0, 19, -28);
    lightningLight = new THREE.PointLight(0xd8e8ff, 0, 110, 1.1);
    lightningLight.position.set(0, 29, -24);
    magmaLight = new THREE.PointLight(0xff3300, 0, 32, 1.6);
    magmaLight.position.set(0, 3.5, -26);
    root.add(hemiLight, sunLight, craterLight, lightningLight, magmaLight);

    // Ground plane (Campania plain + Forum floor)
    const groundMat = tMat(new THREE.MeshStandardMaterial({ color: 0x666844, roughness: 0.94 }));
    const ground = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(240, 220)), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.05, -20);
    root.add(ground);

    // Paved Roman Forum plaza & Via dell'Abbondanza road
    const cobbleTex = tTex(makeCobbleTexture(THREE));
    const roadMat = tMat(new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.88 }));
    const plaza = new THREE.Mesh(tGeo(new THREE.BoxGeometry(28, 0.14, 34)), roadMat);
    plaza.position.set(0, 0.02, 5);
    root.add(plaza);

    // Ash blanket overlay that gradually settles on Pompeii
    const ashOverlayMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x454140,
        roughness: 1.0,
        transparent: true,
        opacity: 0,
      })
    );
    ashGroundOverlay = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(160, 150)), ashOverlayMat);
    ashGroundOverlay.rotation.x = -Math.PI / 2;
    ashGroundOverlay.position.set(0, 0.14, 0);
    root.add(ashGroundOverlay);

    // Mount Vesuvius (sculpted displaced stratovolcano)
    const volcGeo = tGeo(new THREE.CylinderGeometry(3.8, 30, 19.5, 48, 22, false));
    const pos = volcGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const angle = Math.atan2(vz, vx);
      const ridge = Math.sin(angle * 7 + vy * 0.12) * 0.9 + Math.cos(angle * 13) * 0.45;
      const radialFactor = vy > 7.5 ? 0.25 : 1.0;
      const flare = vy < -4 ? (1 + (-4 - vy) * 0.04) : 1.0;
      pos.setX(i, (vx + ridge * 0.65 * Math.cos(angle) * radialFactor) * flare);
      pos.setZ(i, (vz + ridge * 0.65 * Math.sin(angle) * radialFactor) * flare);
      if (vy > 8.9) {
        // Crater rim lip
        const rimWave = Math.sin(angle * 5) * 0.65;
        pos.setY(i, vy + rimWave);
      }
    }
    volcGeo.computeVertexNormals();
    const volcTex = tTex(makeVolcanoTexture(THREE));
    const volcMat = tMat(new THREE.MeshStandardMaterial({ map: volcTex, roughness: 0.96, metalness: 0.04 }));
    volcanoMesh = new THREE.Mesh(volcGeo, volcMat);
    volcanoMesh.position.set(0, 9.6, -28);
    root.add(volcanoMesh);

    // Glowing crater lava pool
    const lavaGeo = tGeo(new THREE.CircleGeometry(3.6, 32));
    const lavaMat = tMat(
      new THREE.MeshBasicMaterial({
        color: 0xff5a1f,
        transparent: true,
        opacity: 0.0,
      })
    );
    craterLava = new THREE.Mesh(lavaGeo, lavaMat);
    craterLava.rotation.x = -Math.PI / 2;
    craterLava.position.set(0, 18.8, -28);
    root.add(craterLava);

    // Subterranean Magma Chamber cutaway glow (Chapter 2)
    const magmaGeo = tGeo(new THREE.SphereGeometry(7.2, 28, 20));
    const magmaMat = tMat(
      new THREE.MeshBasicMaterial({
        color: 0xff3b0d,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    magmaGlow = new THREE.Mesh(magmaGeo, magmaMat);
    magmaGlow.scale.set(1.45, 0.58, 0.72);
    magmaGlow.position.set(0, 1.5, -16);
    root.add(magmaGlow);

    // Roman Temple of Jupiter in Pompeii Forum
    templeGroup = new THREE.Group();
    templeGroup.position.set(-8.5, 0, -4.5);
    templeGroup.rotation.y = 0.25;
    const marbleMat = tMat(new THREE.MeshStandardMaterial({ color: 0xe6dac3, roughness: 0.65 }));
    const terraMat = tMat(new THREE.MeshStandardMaterial({ color: 0xa84b2c, roughness: 0.78 }));

    const podium = new THREE.Mesh(tGeo(new THREE.BoxGeometry(9.2, 1.4, 12.2)), marbleMat);
    podium.position.y = 0.7;
    templeGroup.add(podium);

    // Steps
    for (let s = 0; s < 4; s += 1) {
      const step = new THREE.Mesh(tGeo(new THREE.BoxGeometry(6.6, 0.34, 0.65)), marbleMat);
      step.position.set(0, 0.17 + s * 0.32, 6.45 + (3 - s) * 0.55);
      templeGroup.add(step);
    }

    // Fluted-feel columns
    const colGeo = tGeo(new THREE.CylinderGeometry(0.36, 0.42, 5.2, 16));
    const capGeo = tGeo(new THREE.BoxGeometry(1.05, 0.42, 1.05));
    const colCoords = [
      [-3.5, 4.9], [-1.2, 4.9], [1.2, 4.9], [3.5, 4.9],
      [-3.5, 1.8], [3.5, 1.8],
      [-3.5, -1.4], [3.5, -1.4],
    ];
    colCoords.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, marbleMat);
      col.position.set(cx, 4.0, cz);
      const cap = new THREE.Mesh(capGeo, marbleMat);
      cap.position.set(cx, 6.72, cz);
      templeGroup.add(col, cap);
    });

    // Inner cella wall
    const cella = new THREE.Mesh(tGeo(new THREE.BoxGeometry(6.8, 5.3, 6.4)), marbleMat);
    cella.position.set(0, 4.05, -2.6);
    templeGroup.add(cella);

    // Entablature + Pediment Roof
    const beam = new THREE.Mesh(tGeo(new THREE.BoxGeometry(9.4, 0.9, 12.1)), marbleMat);
    beam.position.set(0, 7.25, -0.2);
    templeGroup.add(beam);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-4.9, 0);
    roofShape.lineTo(0, 2.35);
    roofShape.lineTo(4.9, 0);
    roofShape.closePath();
    const roofGeo = tGeo(new THREE.ExtrudeGeometry(roofShape, { depth: 12.2, bevelEnabled: false }));
    const pediment = new THREE.Mesh(roofGeo, terraMat);
    pediment.position.set(0, 7.65, -6.3);
    templeGroup.add(pediment);
    root.add(templeGroup);

    // Surrounding Pompeii domus houses & portico
    root.add(createRomanHouse(10.2, -3.5, 6.6, 4.2, 6.2, 0xd8b896, -0.22));
    root.add(createRomanHouse(12.2, 4.8, 5.4, 3.6, 5.6, 0xc97b5b, -0.18));
    root.add(createRomanHouse(-12.2, 6.8, 5.8, 3.8, 6.2, 0xdfb98f, 0.14));
    root.add(createRomanHouse(16.8, -8.5, 7.0, 4.5, 6.4, 0xd4a47f, -0.3));
    root.add(createRomanHouse(-16.2, -10.5, 6.4, 4.2, 5.8, 0xb97a5b, 0.35));

    // Mediterranean Stone Pines
    root.add(createStonePine(-15.5, 2.2, 1.05));
    root.add(createStonePine(15.2, 0.6, 1.15));
    root.add(createStonePine(5.8, -11.5, 0.95));
    root.add(createStonePine(-4.5, -13.2, 1.1));
    root.add(createStonePine(18.5, -2.2, 0.9));

    // Animated Roman Citizens in the Forum
    const sharedGeos = {
      torso: tGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.68, 12)),
      sash: tGeo(new THREE.BoxGeometry(0.46, 0.52, 0.34)),
      skirt: tGeo(new THREE.CylinderGeometry(0.24, 0.34, 0.62, 12)),
      head: tGeo(new THREE.SphereGeometry(0.2, 14, 14)),
      hair: tGeo(new THREE.SphereGeometry(0.21, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58)),
      arm: tGeo(new THREE.CylinderGeometry(0.068, 0.056, 0.46, 8)),
      leg: tGeo(new THREE.CylinderGeometry(0.08, 0.065, 0.48, 8)),
      crest: tGeo(new THREE.BoxGeometry(0.08, 0.22, 0.34)),
      amphora: tGeo(new THREE.SphereGeometry(0.16, 10, 10)),
    };

    const citizenSpecs = [
      { x: -1.4, z: 4.5, vx: 0.4, vz: 0.6, tunic: 0xf1f5f9, toga: 0x991b1b, role: 'senator', s: 1.05 },
      { x: -0.3, z: 4.1, vx: 0.2, vz: 0.65, tunic: 0xf5e6c8, toga: 0xb45309, role: 'citizen', s: 1.0 },
      { x: 2.8, z: 2.2, vx: -0.35, vz: 0.72, tunic: 0xd97706, toga: 0xfef3c7, role: 'merchant', s: 0.98 },
      { x: 4.2, z: 5.8, vx: 0.15, vz: 0.85, tunic: 0x475569, toga: 0xdc2626, role: 'guard', s: 1.08 },
      { x: -3.2, z: 7.4, vx: -0.22, vz: 0.68, tunic: 0x0f766e, toga: 0xe2e8f0, role: 'citizen', s: 0.95 },
      { x: 1.6, z: 8.6, vx: 0.32, vz: 0.74, tunic: 0x7c2d12, toga: 0xfde68a, role: 'merchant', s: 1.02 },
      { x: -5.4, z: 3.5, vx: 0.25, vz: 0.78, tunic: 0x1d4ed8, toga: 0xf8fafc, role: 'citizen', s: 0.96 },
      { x: 6.2, z: 3.2, vx: -0.18, vz: 0.82, tunic: 0x6b21a8, toga: 0xf1f5f9, role: 'citizen', s: 0.92 },
      { x: 0.6, z: 1.2, vx: 0.12, vz: 0.9, tunic: 0xbe123c, toga: 0xfafaf9, role: 'senator', s: 1.04 },
      { x: -2.0, z: 10.4, vx: -0.3, vz: 0.76, tunic: 0x65a30d, toga: 0xfef9c3, role: 'citizen', s: 0.94 },
      { x: 5.1, z: 9.8, vx: 0.2, vz: 0.7, tunic: 0x334155, toga: 0xb91c1c, role: 'guard', s: 1.06 },
      { x: 3.4, z: 0.2, vx: -0.28, vz: 0.88, tunic: 0xea580c, toga: 0xfef3c7, role: 'merchant', s: 1.0 },
      { x: -4.1, z: 11.2, vx: -0.12, vz: 0.72, tunic: 0x0e7490, toga: 0xe2e8f0, role: 'citizen', s: 0.82 },
      { x: 2.2, z: 12.1, vx: 0.28, vz: 0.68, tunic: 0xa16207, toga: 0xfef3c7, role: 'citizen', s: 0.9 },
      { x: -1.1, z: 0.6, vx: -0.2, vz: 0.92, tunic: 0x9f1239, toga: 0xf8fafc, role: 'citizen', s: 0.97 },
      { x: 7.4, z: 7.2, vx: -0.34, vz: 0.74, tunic: 0x4338ca, toga: 0xe0e7ff, role: 'citizen', s: 1.01 },
    ];

    citizenSpecs.forEach((spec, idx) => {
      const rig = createRomanCitizen(
        { tunicColor: spec.tunic, togaColor: spec.toga, role: spec.role, scale: spec.s },
        sharedGeos
      );
      rig.group.position.set(spec.x, 0.08, spec.z);
      root.add(rig.group);
      citizens.push({
        ...rig,
        baseX: spec.x,
        baseZ: spec.z,
        dirX: spec.vx,
        dirZ: spec.vz,
        phase: idx * 0.85,
      });
    });

    // Plinian Eruption Column (stacked billowing spheres)
    const plumeGeo = tGeo(new THREE.IcosahedronGeometry(1, 2));
    for (let i = 0; i < 18; i += 1) {
      const shade = i < 4 ? 0x5c3627 : i < 10 ? 0x3b3332 : 0x2a2526;
      const mat = tMat(
        new THREE.MeshStandardMaterial({
          color: shade,
          emissive: i < 5 ? 0xd9480f : 0x1a0f0c,
          emissiveIntensity: i < 5 ? 0.55 : 0.08,
          roughness: 1.0,
          transparent: true,
          opacity: 0,
        })
      );
      const m = new THREE.Mesh(plumeGeo, mat);
      root.add(m);
      plumeSpheres.push({ mesh: m, idx: i, mat });
    }

    // Umbrella pine-tree canopy of ash
    for (let i = 0; i < 16; i += 1) {
      const mat = tMat(
        new THREE.MeshStandardMaterial({
          color: 0x262122,
          emissive: 0x2d100a,
          emissiveIntensity: 0.14,
          roughness: 1.0,
          transparent: true,
          opacity: 0,
        })
      );
      const m = new THREE.Mesh(plumeGeo, mat);
      root.add(m);
      umbrellaSpheres.push({ mesh: m, idx: i, mat });
    }

    // Volcanic Lightning Bolts inside the Plinian column
    const boltMat = tMat(new THREE.LineBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0 }));
    for (let b = 0; b < 4; b += 1) {
      const pts = [];
      let bx = (b - 1.5) * 3.0;
      let by = 22 + b * 2.5;
      for (let s = 0; s < 8; s += 1) {
        pts.push(new THREE.Vector3(bx, by, -25 + (hash(b * 9 + s) - 0.5) * 3));
        bx += (hash(b * 13 + s * 3) - 0.5) * 2.8;
        by += 2.2;
      }
      const line = new THREE.Line(tGeo(new THREE.BufferGeometry().setFromPoints(pts)), boltMat);
      root.add(line);
      lightningBolts.push(line);
    }

    // Glowing Lava Bombs arcing out of crater
    const bombGeo = tGeo(new THREE.SphereGeometry(0.32, 10, 10));
    const bombMat = tMat(new THREE.MeshBasicMaterial({ color: 0xff7b1c, transparent: true, opacity: 0 }));
    for (let i = 0; i < 14; i += 1) {
      const m = new THREE.Mesh(bombGeo, bombMat);
      root.add(m);
      lavaBombs.push({
        mesh: m,
        angle: hash(i * 4.1) * Math.PI * 2,
        speed: 4.5 + hash(i * 6.3) * 5.0,
        vy: 10 + hash(i * 2.9) * 8,
        offset: hash(i * 11.7) * 3.0,
      });
    }

    // Falling Lapilli / Pumice & Ash Particles
    const pCount = 950;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      const bx = (hash(i * 2.1) - 0.5) * 72;
      const by = hash(i * 3.7) * 42;
      const bz = (hash(i * 5.3) - 0.5) * 68;
      pPos[i * 3] = bx;
      pPos[i * 3 + 1] = by;
      pPos[i * 3 + 2] = bz;
      lapilliBase.push({ x: bx, y: by, z: bz, fall: 4.2 + hash(i * 7.9) * 6.8, drift: (hash(i * 13.1) - 0.5) * 2.2 });
    }
    const pGeo = tGeo(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = tMat(
      new THREE.PointsMaterial({
        color: 0xffb380,
        size: 0.34,
        transparent: true,
        opacity: 0,
      })
    );
    lapilliPoints = new THREE.Points(pGeo, pMat);
    root.add(lapilliPoints);

    // Pyroclastic Surge rolling clouds (Chapter 5)
    for (let i = 0; i < 20; i += 1) {
      const sMat = tMat(
        new THREE.MeshStandardMaterial({
          color: i % 3 === 0 ? 0x5c2214 : 0x262020,
          emissive: i % 3 === 0 ? 0xe8590c : 0x3a1409,
          emissiveIntensity: i % 3 === 0 ? 0.85 : 0.25,
          roughness: 1.0,
          transparent: true,
          opacity: 0,
        })
      );
      const m = new THREE.Mesh(plumeGeo, sMat);
      root.add(m);
      surgeClouds.push({ mesh: m, mat: sMat, lane: (hash(i * 8.3) - 0.5) * 32, seed: hash(i * 17.1) });
    }

    // 3D Contextual Labels
    labels.vesuvio = makeLabelSprite(THREE, 'VESUVIO • 79 d.C.', '#E50914');
    labels.vesuvio.sprite.position.set(0, 22.8, -28);

    labels.plinian = makeLabelSprite(THREE, 'COLONNA PLINIANA (~30 km)', '#F59E0B');
    labels.plinian.sprite.position.set(0, 31.0, -24);

    labels.lapilli = makeLabelSprite(THREE, 'PIOGGIA DI LAPILLI & POMICE', '#FB923C');
    labels.lapilli.sprite.position.set(0, 9.6, 4);

    labels.surge = makeLabelSprite(THREE, 'FLUSSO PIROCLASTICO (~500 °C)', '#EF4444');
    labels.surge.sprite.position.set(0, 11.2, -12);

    labels.forum = makeLabelSprite(THREE, 'FORO DI POMPEI', '#38BDF8');
    labels.forum.sprite.position.set(-8.5, 11.8, -4.5);

    Object.values(labels).forEach((l) => root.add(l.sprite));
    scene.add(root);
  }

  function update(timeSec) {
    // 1. Atmospheric Sky & Fog Progression
    const toAmber = clamp01((timeSec - 28) / 14);
    const toAsh = clamp01((timeSec - 45) / 16);
    const toTwilight = clamp01((timeSec - 79) / 10);

    tmpColor.copy(skyColorDay).lerp(skyColorAmber, toAmber).lerp(skyColorAsh, toAsh).lerp(skyColorTwilight, toTwilight);
    if (scene.background) scene.background.copy(tmpColor);
    if (scene.fog) {
      scene.fog.color.copy(tmpColor);
      const surgeThick = smoothWindow(timeSec, 65, 73, 79, 86);
      scene.fog.density = lerp(0.008, 0.021, toAsh) + surgeThick * 0.015;
    }

    if (sunLight) {
      sunLight.intensity = lerp(2.35, 0.45, toAsh) + toTwilight * 0.28;
    }
    if (hemiLight) {
      hemiLight.intensity = lerp(0.95, 0.36, toAsh) + toTwilight * 0.22;
    }

    // 2. Volcano Ground Tremor / Subtle Vibration
    if (volcanoMesh) {
      const quake =
        smoothWindow(timeSec, 17, 20, 29, 31) * 0.14 +
        smoothWindow(timeSec, 31, 32, 42, 48) * 0.28 +
        smoothWindow(timeSec, 64, 65, 76, 79) * 0.22;
      volcanoMesh.position.x = Math.sin(timeSec * 38) * quake;
      volcanoMesh.position.z = -28 + Math.cos(timeSec * 41) * quake;
    }

    // 3. Magma Chamber Glow (Chapter 2)
    const magmaW = smoothWindow(timeSec, 16, 19, 29, 33);
    if (magmaGlow) {
      const pulse = 1 + Math.sin(timeSec * 4.5) * 0.08;
      magmaGlow.scale.set(1.45 * pulse, 0.58 * pulse, 0.72 * pulse);
      magmaGlow.material.opacity = magmaW * 0.58;
    }
    if (magmaLight) magmaLight.intensity = magmaW * 45;

    // 4. Crater Lava Glow
    const eruptIntensity = clamp01((timeSec - 30.5) / 2.2) * (1 - 0.55 * clamp01((timeSec - 79) / 10));
    if (craterLava) {
      craterLava.material.opacity = Math.max(magmaW * 0.55, eruptIntensity * 0.95);
    }
    if (craterLight) {
      craterLight.intensity = eruptIntensity * (95 + Math.sin(timeSec * 9.5) * 18);
    }

    // 5. Plinian Eruption Column & Umbrella Canopy
    const plumeGrowth = clamp01((timeSec - 31.0) / 10.0);
    const plumeFade = 1 - 0.35 * clamp01((timeSec - 79) / 10);
    const preSteam = smoothWindow(timeSec, 22, 26, 31, 32);

    plumeSpheres.forEach(({ mesh, idx, mat }) => {
      const norm = idx / plumeSpheres.length;
      const visibleW = Math.max(
        preSteam * (idx < 3 ? 0.55 : 0),
        clamp01((plumeGrowth - norm * 0.65) * 3.0) * plumeFade
      );
      mat.opacity = visibleW * 0.94;
      const h = 19.2 + idx * 1.15 + Math.sin(timeSec * 1.6 + idx) * 0.35;
      const swirl = (idx * 0.25) + Math.sin(timeSec * 1.1 + idx) * 0.9;
      mesh.position.set(Math.sin(swirl) * (0.4 + norm * 2.2), h, -28 + Math.cos(swirl) * (0.3 + norm * 1.8));
      const radius = (2.8 + norm * 5.2) * (0.7 + 0.3 * Math.min(1, plumeGrowth * 1.4));
      mesh.scale.set(radius, radius * 0.72, radius);
      mesh.rotation.y = timeSec * 0.15 + idx;
    });

    const umbrellaGrowth = clamp01((timeSec - 36.0) / 9.0);
    umbrellaSpheres.forEach(({ mesh, idx, mat }) => {
      const ang = (idx / umbrellaSpheres.length) * Math.PI * 2 + timeSec * 0.03;
      const spread = (6 + (idx % 3) * 5.5) * umbrellaGrowth;
      mesh.position.set(
        Math.cos(ang) * spread,
        35.5 + (idx % 2) * 2.0 + Math.sin(timeSec * 0.8 + idx) * 0.4,
        -26 + Math.sin(ang) * spread * 0.75
      );
      const r = 4.6 + (idx % 3) * 1.8;
      mesh.scale.set(r * 1.35, r * 0.62, r * 1.1);
      mat.opacity = umbrellaGrowth * plumeFade * 0.9;
    });

    // 6. Volcanic Lightning Flashes inside the ash column
    const flash =
      smoothWindow(timeSec, 39.7, 39.78, 39.95, 40.15) +
      smoothWindow(timeSec, 44.4, 44.48, 44.68, 44.88) +
      smoothWindow(timeSec, 66.2, 66.28, 66.48, 66.7);
    lightningBolts.forEach((b) => {
      b.material.opacity = clamp01(flash);
    });
    if (lightningLight) lightningLight.intensity = clamp01(flash) * 140;

    // 7. Arcing Lava Bombs
    lavaBombs.forEach((bomb) => {
      const active = smoothWindow(timeSec, 31.5, 33, 62, 67);
      if (active <= 0.01) {
        bomb.mesh.material.opacity = 0;
        return;
      }
      const cycle = ((timeSec + bomb.offset) % 3.2);
      const x = Math.cos(bomb.angle) * bomb.speed * cycle;
      const z = -28 + Math.sin(bomb.angle) * bomb.speed * cycle;
      const y = 18.8 + bomb.vy * cycle - 4.9 * cycle * cycle;
      bomb.mesh.position.set(x, Math.max(0, y), z);
      bomb.mesh.material.opacity = y > 2 ? active : 0;
    });

    // 8. Falling Lapilli & Pumice Particles
    const lapilliW = Math.max(
      smoothWindow(timeSec, 44, 49, 79, 86),
      smoothWindow(timeSec, 64, 66, 78, 82) * 0.9
    );
    if (lapilliPoints) {
      lapilliPoints.material.opacity = lapilliW * 0.88;
      const attr = lapilliPoints.geometry.attributes.position;
      for (let i = 0; i < lapilliBase.length; i += 1) {
        const b = lapilliBase[i];
        const y = ((b.y - timeSec * b.fall) % 42 + 42) % 42;
        const x = b.x + Math.sin(timeSec * 0.8 + i) * b.drift;
        attr.setXYZ(i, x, y, b.z);
      }
      attr.needsUpdate = true;
    }

    // 9. Pyroclastic Surge Racing Downhill (Chapter 5)
    const surgeProgress = clamp01((timeSec - 64.0) / 14.5);
    const surgeOpacity = smoothWindow(timeSec, 64.0, 65.5, 77.5, 81.5);
    surgeClouds.forEach(({ mesh, mat, lane, seed }) => {
      const z = lerp(-24, 22, surgeProgress) - seed * 8.5;
      const y = Math.max(1.8, lerp(16, 2.2, clamp01((z + 24) / 34))) + Math.sin(timeSec * 2.4 + seed * 10) * 0.8;
      mesh.position.set(lane * (0.45 + surgeProgress * 0.85), y, z);
      const r = 3.8 + surgeProgress * 4.5 + seed * 2.2;
      mesh.scale.set(r * 1.25, r * 0.78, r);
      mat.opacity = surgeOpacity * 0.9;
    });

    // 10. Ash Ground Accumulation
    if (ashGroundOverlay) {
      ashGroundOverlay.material.opacity =
        clamp01((timeSec - 50) / 22) * 0.55 + clamp01((timeSec - 75) / 10) * 0.35;
    }

    // 11. Animated Roman Citizens (Calm → Alarmed → Fleeing → Sheltered!)
    citizens.forEach((c) => {
      const isAlarmed = timeSec >= 16 && timeSec < 31;
      const isFleeing = timeSec >= 31 && timeSec < 76;
      const isBuried = timeSec >= 76;

      if (isBuried) {
        c.group.visible = false;
        return;
      }
      c.group.visible = true;

      if (timeSec < 16) {
        // Calm stroll in the Forum
        const walk = timeSec * 1.4 + c.phase;
        c.group.position.x = c.baseX + Math.sin(timeSec * 0.3 + c.phase) * 0.9;
        c.group.position.z = c.baseZ + Math.cos(timeSec * 0.28 + c.phase) * 1.1;
        c.group.rotation.y = Math.atan2(
          Math.cos(timeSec * 0.3 + c.phase) * 0.27,
          -Math.sin(timeSec * 0.28 + c.phase) * 0.31
        );
        c.leftLeg.rotation.x = Math.sin(walk) * 0.32;
        c.rightLeg.rotation.x = -Math.sin(walk) * 0.32;
        c.leftArm.rotation.x = -Math.sin(walk) * 0.25;
        c.rightArm.rotation.x = Math.sin(walk) * 0.25;
        c.leftArm.rotation.z = 0;
        c.rightArm.rotation.z = 0;
        c.headPivot.rotation.x = 0;
      } else if (isAlarmed) {
        // Stop, look up toward Vesuvius, raise hand pointing/shielding
        c.group.position.x = c.baseX + Math.sin(16 * 0.3 + c.phase) * 0.9;
        c.group.position.z = c.baseZ + Math.cos(16 * 0.28 + c.phase) * 1.1;
        c.group.rotation.y = Math.PI; // Turn toward mountain (-Z)
        c.headPivot.rotation.x = -0.45 + Math.sin(timeSec * 3.0 + c.phase) * 0.06;
        c.leftLeg.rotation.x = 0;
        c.rightLeg.rotation.x = 0;
        c.rightArm.rotation.x = -1.15 + Math.sin(timeSec * 4 + c.phase) * 0.14;
        c.leftArm.rotation.x = -0.35;
      } else if (isFleeing) {
        // Run frantically southward (+Z) away from Vesuvius!
        const fleeT = Math.min(26, timeSec - 31);
        const runCycle = timeSec * 9.5 + c.phase;
        c.group.position.x = c.baseX + c.dirX * fleeT * 0.55;
        c.group.position.z = c.baseZ + c.dirZ * fleeT * 0.82;
        c.group.rotation.y = Math.atan2(c.dirX * 0.55, c.dirZ * 0.82);
        c.leftLeg.rotation.x = Math.sin(runCycle) * 0.72;
        c.rightLeg.rotation.x = -Math.sin(runCycle) * 0.72;
        // Raise arms to shield head from falling pumice!
        c.leftArm.rotation.x = -2.2 + Math.sin(runCycle) * 0.16;
        c.rightArm.rotation.x = -2.35 - Math.sin(runCycle) * 0.16;
        c.leftArm.rotation.z = -0.25;
        c.rightArm.rotation.z = 0.25;
        c.headPivot.rotation.x = 0.22;
      }
    });

    // 12. Contextual 3D Labels
    labels.vesuvio.material.opacity = smoothWindow(timeSec, 0.8, 1.8, 14.0, 15.8);
    labels.forum.material.opacity = Math.max(
      smoothWindow(timeSec, 4.0, 5.0, 14.5, 16.0),
      smoothWindow(timeSec, 80.0, 81.5, 88.0, 89.6)
    );
    labels.plinian.material.opacity = smoothWindow(timeSec, 32.5, 33.8, 46.0, 47.6);
    labels.lapilli.material.opacity = smoothWindow(timeSec, 49.0, 50.2, 62.0, 63.6);
    labels.surge.material.opacity = smoothWindow(timeSec, 65.0, 66.2, 77.0, 78.6);
  }

  function dispose() {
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
