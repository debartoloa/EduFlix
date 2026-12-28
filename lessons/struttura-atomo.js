export const manifest = {
  id: 'struttura-atomo',
  title: "La Struttura dell'Atomo",
  titleEn: 'The Structure of the Atom',
  durationSec: 62,
  chapters: [
    { id: 'intro', startSec: 0, title: "Cos'è l'atomo", titleEn: 'What Is an Atom' },
    { id: 'nucleus', startSec: 12, title: 'Il Nucleo', titleEn: 'The Nucleus' },
    { id: 'shells', startSec: 26, title: 'Gusci K ed L', titleEn: 'K & L Shells' },
    { id: 'quantum', startSec: 40, title: 'Salto Quantico', titleEn: 'Quantum Jump' },
    { id: 'summary', startSec: 52, title: 'Riepilogo 3D', titleEn: '3D Recap' },
  ],
  subtitles: [
    {
      startSec: 0.4,
      endSec: 6.2,
      it: "Benvenuti su EduFlix! Questo è un atomo di Carbonio-12, il mattone fondamentale della vita.",
      en: 'Welcome to EduFlix! This is a Carbon-12 atom, the fundamental building block of life.',
    },
    {
      startSec: 6.4,
      endSec: 11.8,
      it: "Anche se la materia sembra solida, quasi tutto il volume dell'atomo è spazio vuoto.",
      en: 'Although matter feels solid, nearly all of the volume inside an atom is empty space.',
    },
    {
      startSec: 12.2,
      endSec: 18.8,
      it: 'Al centro troviamo il nucleo: compatto e densissimo, contiene oltre il 99,9% della massa atomica.',
      en: 'At the center lies the nucleus: dense and compact, holding over 99.9% of the atomic mass.',
    },
    {
      startSec: 19.0,
      endSec: 25.8,
      it: 'Le sfere rosse sono i 6 protoni con carica positiva; quelle grigie sono i 6 neutroni, privi di carica.',
      en: 'The crimson spheres are 6 positively charged protons; the slate ones are 6 neutral neutrons.',
    },
    {
      startSec: 26.2,
      endSec: 32.8,
      it: 'Intorno al nucleo sfrecciano gli elettroni, con carica negativa, organizzati in gusci energetici.',
      en: 'Around the nucleus orbit negatively charged electrons, organized into energy shells.',
    },
    {
      startSec: 33.0,
      endSec: 39.8,
      it: 'Il guscio interno K ospita 2 elettroni; il guscio esterno L ospita gli altri 4 elettroni di valenza.',
      en: 'The inner K shell holds 2 electrons; the outer L shell holds the 4 valence electrons.',
    },
    {
      startSec: 40.2,
      endSec: 46.2,
      it: "Quando l'atomo assorbe energia, un elettrone compie un salto quantico verso un livello più esterno.",
      en: 'When the atom absorbs energy, an electron makes a quantum jump to a higher energy level.',
    },
    {
      startSec: 46.4,
      endSec: 51.8,
      it: "Tornando allo stato stabile, rilascia l'energia in eccesso sotto forma di un fotone di luce!",
      en: 'Returning to its stable state, it emits the excess energy as a photon of light!',
    },
    {
      startSec: 52.2,
      endSec: 57.2,
      it: '6 protoni, 6 neutroni e 6 elettroni: un equilibrio perfetto tra forza nucleare ed elettromagnetica.',
      en: '6 protons, 6 neutrons, and 6 electrons: a perfect balance of nuclear and electromagnetic forces.',
    },
    {
      startSec: 57.4,
      endSec: 61.6,
      it: 'Ora metti in pausa o trascina la scena con mouse o touch per esplorare il Carbonio-12 da vicino.',
      en: 'Now pause or drag with mouse or touch to freely inspect Carbon-12 up close.',
    },
  ],
  sfxCues: [
    { atSec: 0.2, type: 'chime', gain: 0.45 },
    { atSec: 12.0, type: 'transition', gain: 0.5 },
    { atSec: 14.2, type: 'nuclear_lock', gain: 0.55 },
    { atSec: 26.0, type: 'orbit_hum', gain: 0.42 },
    { atSec: 40.2, type: 'pulse', gain: 0.55 },
    { atSec: 46.6, type: 'photon_emit', gain: 0.65 },
    { atSec: 52.0, type: 'whoosh', gain: 0.45 },
    { atSec: 59.5, type: 'chime', gain: 0.35 },
  ],
  cameraKeyframes: [
    { atSec: 0, position: [0, 5.2, 16.5], target: [0, 0, 0] },
    { atSec: 10, position: [9.2, 3.6, 10.8], target: [0, 0, 0] },
    { atSec: 13.5, position: [3.2, 1.8, 5.6], target: [0, 0, 0] },
    { atSec: 24, position: [-4.2, 2.2, 5.2], target: [0, 0, 0] },
    { atSec: 28, position: [-9.8, 6.2, 9.6], target: [0, 0, 0] },
    { atSec: 39, position: [8.4, 7.6, 9.2], target: [0, 0, 0] },
    { atSec: 42.5, position: [9.6, 2.8, 10.8], target: [0.8, 0.2, 0] },
    { atSec: 49, position: [12.5, 4.4, 13.0], target: [1.5, 0.3, 0] },
    { atSec: 54, position: [-2.0, 6.8, 15.6], target: [0, 0, 0] },
    { atSec: 62, position: [4.8, 4.0, 14.2], target: [0, 0, 0] },
  ],
  audioTracks: [
    {
      id: 'neural-it-giuseppe',
      lang: 'it',
      label: 'Giuseppe (Calda IT)',
      files: Array.from({ length: 10 }, (_, i) => `./lessons/audio/struttura-atomo/it/giuseppe/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (Donna IT)',
      files: Array.from({ length: 10 }, (_, i) => `./lessons/audio/struttura-atomo/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-william',
      lang: 'it',
      label: 'William (Baritono Multi)',
      files: Array.from({ length: 10 }, (_, i) => `./lessons/audio/struttura-atomo/it/william/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-it-brian',
      lang: 'it',
      label: 'Brian (Spot Multi)',
      files: Array.from({ length: 10 }, (_, i) => `./lessons/audio/struttura-atomo/it/brian/cue-${String(i).padStart(2, '0')}.mp3`),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from({ length: 10 }, (_, i) => `./lessons/audio/struttura-atomo/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`),
    },
  ],
};

function makeLabelSprite(THREE, text, color = '#FFFFFF', bgColor = 'rgba(14,14,18,0.84)') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const padX = 28;
  const r = 24;
  ctx.font = '700 36px Montserrat, Inter, sans-serif';
  const tw = Math.min(440, ctx.measureText(text).width);
  const bw = tw + padX * 2;
  const bh = 74;
  const bx = (canvas.width - bw) / 2;
  const by = (canvas.height - bh) / 2;

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, r);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    opacity: 0,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(4.1, 1.02, 1);
  return { sprite, texture, material };
}

function smoothWindow(t, startIn, endIn, startOut, endOut) {
  if (t < startIn || t > endOut) return 0;
  if (t < endIn) return (t - startIn) / Math.max(0.01, endIn - startIn);
  if (t > startOut) return 1 - (t - startOut) / Math.max(0.01, endOut - startOut);
  return 1;
}

export function createLesson({ THREE, scene }) {
  const root = new THREE.Group();
  const disposables = [];
  const trackGeo = (g) => {
    disposables.push(g);
    return g;
  };
  const trackMat = (m) => {
    disposables.push(m);
    return m;
  };

  let starField = null;
  let nucleusGroup = null;
  let nucleusHalo = null;
  let protonMeshes = [];
  let neutronMeshes = [];
  let shellKGroup = null;
  let shellLGroup = null;
  let electronsK = [];
  let electronsL = [];
  let excitationPulse = null;
  let photonGroup = null;
  let photonWave = null;
  let labels = {};

  function init() {
    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.52);
    const keyLight = new THREE.PointLight(0xff4d58, 34, 48, 1.6);
    keyLight.position.set(8, 10, 11);
    const rimLight = new THREE.PointLight(0x38bdf8, 28, 45, 1.6);
    rimLight.position.set(-10, -4, 8);
    const backLight = new THREE.DirectionalLight(0xffffff, 0.9);
    backLight.position.set(0, 8, -12);
    root.add(ambient, keyLight, rimLight, backLight);

    // Subtle Starfield
    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const r = 22 + Math.random() * 44;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = trackMat(
      new THREE.PointsMaterial({ color: 0xd9e4ff, size: 0.14, transparent: true, opacity: 0.62 })
    );
    starField = new THREE.Points(starGeo, starMat);
    root.add(starField);

    // Carbon-12 Nucleus (6 Protons + 6 Neutrons packed densely)
    nucleusGroup = new THREE.Group();
    const nucleonGeo = trackGeo(new THREE.SphereGeometry(0.54, 32, 32));
    const protonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe50914,
        emissive: 0x7c0810,
        emissiveIntensity: 0.85,
        roughness: 0.24,
        metalness: 0.28,
      })
    );
    const neutronMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        emissive: 0x1e293b,
        emissiveIntensity: 0.35,
        roughness: 0.38,
        metalness: 0.62,
      })
    );

    const offsets = [
      [0.48, 0.28, 0.18],
      [-0.48, -0.25, 0.22],
      [0.12, -0.52, -0.2],
      [-0.14, 0.54, -0.18],
      [0.24, 0.1, -0.56],
      [-0.22, -0.14, 0.56],
      [-0.5, 0.28, -0.18],
      [0.5, -0.28, -0.16],
      [-0.16, -0.48, 0.28],
      [0.18, 0.5, 0.24],
      [-0.2, -0.1, -0.54],
      [0.22, 0.16, 0.52],
    ];

    offsets.forEach((pos, idx) => {
      const isProton = idx % 2 === 0;
      const mesh = new THREE.Mesh(nucleonGeo, isProton ? protonMat : neutronMat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.userData.basePos = new THREE.Vector3(pos[0], pos[1], pos[2]);
      nucleusGroup.add(mesh);
      if (isProton) protonMeshes.push(mesh);
      else neutronMeshes.push(mesh);
    });

    // Nucleus glowing energy aura
    const haloGeo = trackGeo(new THREE.SphereGeometry(1.48, 32, 32));
    const haloMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xe50914,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    nucleusHalo = new THREE.Mesh(haloGeo, haloMat);
    nucleusGroup.add(nucleusHalo);
    root.add(nucleusGroup);

    // Electron Shells & Orbitals
    const electronGeo = trackGeo(new THREE.SphereGeometry(0.24, 24, 24));
    const electronGlowGeo = trackGeo(new THREE.SphereGeometry(0.42, 20, 20));
    const eMatK = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.4,
        roughness: 0.18,
      })
    );
    const eGlowMatK = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const eMatL = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.9,
        roughness: 0.16,
      })
    );

    // Inner K Shell (2 electrons, r = 3.2)
    shellKGroup = new THREE.Group();
    const ringKGeo = trackGeo(new THREE.TorusGeometry(3.2, 0.032, 16, 96));
    const ringKMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.62 })
    );
    const ringK = new THREE.Mesh(ringKGeo, ringKMat);
    ringK.rotation.x = Math.PI / 2;
    shellKGroup.rotation.z = 0.28;
    shellKGroup.add(ringK);

    for (let i = 0; i < 2; i += 1) {
      const eGroup = new THREE.Group();
      eGroup.add(new THREE.Mesh(electronGeo, eMatK));
      eGroup.add(new THREE.Mesh(electronGlowGeo, eGlowMatK));
      shellKGroup.add(eGroup);
      electronsK.push({ group: eGroup, phase: i * Math.PI, radius: 3.2 });
    }
    root.add(shellKGroup);

    // Outer L Shell (4 valence electrons on tilted 3D plane, r = 5.4)
    shellLGroup = new THREE.Group();
    const ringLGeo = trackGeo(new THREE.TorusGeometry(5.4, 0.03, 16, 128));
    const ringLMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xe50914, transparent: true, opacity: 0.56 })
    );
    const ringL1 = new THREE.Mesh(ringLGeo, ringLMat);
    ringL1.rotation.x = Math.PI / 2;
    const ringL2 = new THREE.Mesh(ringLGeo, ringLMat);
    ringL2.rotation.y = Math.PI / 2.2;
    shellLGroup.rotation.set(0.24, 0.15, -0.35);
    shellLGroup.add(ringL1, ringL2);

    for (let i = 0; i < 4; i += 1) {
      const eGroup = new THREE.Group();
      eGroup.add(new THREE.Mesh(electronGeo, eMatL));
      eGroup.add(new THREE.Mesh(electronGlowGeo, eGlowMatK));
      shellLGroup.add(eGroup);
      electronsL.push({
        group: eGroup,
        phase: (i * Math.PI) / 2,
        radius: 5.4,
        tiltIndex: i % 2,
      });
    }
    root.add(shellLGroup);

    // Excitation energy ring pulse (Chapter 4)
    const pulseGeo = trackGeo(new THREE.TorusGeometry(1.8, 0.07, 16, 72));
    const pulseMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    excitationPulse = new THREE.Mesh(pulseGeo, pulseMat);
    excitationPulse.rotation.x = Math.PI / 2;
    root.add(excitationPulse);

    // Emitted Photon Packet (Chapter 4)
    photonGroup = new THREE.Group();
    const coreGeo = trackGeo(new THREE.SphereGeometry(0.3, 20, 20));
    const coreMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 })
    );
    const photonCore = new THREE.Mesh(coreGeo, coreMat);
    const pGlowGeo = trackGeo(new THREE.SphereGeometry(0.75, 20, 20));
    const pGlowMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const photonGlow = new THREE.Mesh(pGlowGeo, pGlowMat);

    const wavePts = [];
    for (let i = 0; i <= 40; i += 1) {
      const x = -i * 0.11;
      const y = Math.sin(i * 0.75) * 0.34;
      wavePts.push(new THREE.Vector3(x, y, 0));
    }
    const waveGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(wavePts));
    const waveMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0 })
    );
    photonWave = new THREE.Line(waveGeo, waveMat);
    photonGroup.add(photonCore, photonGlow, photonWave);
    photonGroup.userData = { coreMat, pGlowMat, waveMat };
    root.add(photonGroup);

    // 3D Sprite Labels (bilingual ready via update)
    labels.nucleus = makeLabelSprite(THREE, 'NUCLEO • 6p+ / 6n⁰', '#E50914');
    labels.nucleus.sprite.position.set(0, 2.35, 0);

    labels.shellK = makeLabelSprite(THREE, 'GUSCIO K (2 e⁻)', '#38BDF8');
    labels.shellK.sprite.position.set(-3.4, 2.4, 0.5);

    labels.shellL = makeLabelSprite(THREE, 'GUSCIO L (4 e⁻)', '#F43F5E');
    labels.shellL.sprite.position.set(5.1, -2.5, 0.5);

    labels.photon = makeLabelSprite(THREE, 'FOTONE EMESSO (hν)', '#FBBF24');
    labels.photon.sprite.position.set(5.4, 2.2, 0.5);

    Object.values(labels).forEach((l) => root.add(l.sprite));
    scene.add(root);
  }

  function update(timeSec) {
    // Gentle global rotation of starfield
    if (starField) {
      starField.rotation.y = timeSec * 0.015;
    }

    // Subtle nucleus thermal vibration & slow spin
    if (nucleusGroup) {
      nucleusGroup.rotation.y = timeSec * 0.24;
      nucleusGroup.rotation.x = Math.sin(timeSec * 0.35) * 0.14;
      const allNucleons = [...protonMeshes, ...neutronMeshes];
      allNucleons.forEach((m, i) => {
        const bp = m.userData.basePos;
        const vib = Math.sin(timeSec * 3.8 + i * 1.4) * 0.025;
        m.position.set(bp.x + vib, bp.y - vib * 0.7, bp.z + Math.cos(timeSec * 3.1 + i) * 0.02);
      });
    }

    if (nucleusHalo) {
      const pulseScale = 1 + Math.sin(timeSec * 2.6) * 0.06;
      nucleusHalo.scale.setScalar(pulseScale);
      nucleusHalo.material.opacity = 0.12 + 0.05 * Math.sin(timeSec * 3.1);
    }

    // Electrons K shell orbit
    if (shellKGroup) {
      shellKGroup.rotation.y = timeSec * 0.18;
      electronsK.forEach((e, i) => {
        const angle = timeSec * 2.15 + e.phase;
        let r = e.radius;
        // Quantum jump boost during Chapter 4 (40s -> 46.5s)
        if (i === 0 && timeSec >= 40 && timeSec <= 47.5) {
          const jump = Math.sin(((timeSec - 40) / 7.5) * Math.PI);
          r = e.radius + Math.max(0, jump) * 2.25;
        }
        e.group.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r);
      });
    }

    // Electrons L shell orbit
    if (shellLGroup) {
      shellLGroup.rotation.y = -timeSec * 0.12;
      electronsL.forEach((e) => {
        const angle = timeSec * 1.18 + e.phase;
        if (e.tiltIndex === 0) {
          e.group.position.set(Math.cos(angle) * e.radius, 0, Math.sin(angle) * e.radius);
        } else {
          e.group.position.set(
            Math.cos(angle) * e.radius * 0.14,
            Math.sin(angle) * e.radius,
            Math.cos(angle) * e.radius * 0.99
          );
        }
      });
    }

    // Excitation wave pulse (40s -> 43.2s)
    if (excitationPulse) {
      const w = smoothWindow(timeSec, 40.0, 40.3, 42.4, 43.2);
      const progress = Math.max(0, Math.min(1, (timeSec - 40.0) / 3.0));
      excitationPulse.scale.setScalar(0.8 + progress * 3.1);
      excitationPulse.material.opacity = w * 0.72;
    }

    // Emitted Photon Packet (46.4s -> 51.8s)
    if (photonGroup) {
      const w = smoothWindow(timeSec, 46.4, 46.7, 50.8, 51.8);
      const travel = Math.max(0, timeSec - 46.4);
      photonGroup.position.set(2.4 + travel * 1.9, 0.5 + travel * 0.42, 0.25);
      photonGroup.rotation.z = 0.22;
      const { coreMat, pGlowMat, waveMat } = photonGroup.userData;
      coreMat.opacity = w;
      pGlowMat.opacity = w * 0.65;
      waveMat.opacity = w * 0.9;
    }

    // Chapter-driven Sprite Label opacity
    labels.nucleus.material.opacity =
      Math.max(smoothWindow(timeSec, 12.2, 13.0, 24.5, 25.8), smoothWindow(timeSec, 52.0, 52.8, 58.0, 59.5));
    labels.shellK.material.opacity = smoothWindow(timeSec, 26.5, 27.3, 38.8, 39.8);
    labels.shellL.material.opacity = smoothWindow(timeSec, 32.0, 32.8, 39.2, 40.2);
    labels.photon.material.opacity = smoothWindow(timeSec, 46.6, 47.2, 50.8, 51.8);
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
