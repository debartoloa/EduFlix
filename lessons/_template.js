/**
 * EduFlix — Template minimale per una nuova lezione 3D
 * Copia questo file in `lessons/<slug>.js` e segui `LESSON_SPEC.md`.
 *
 * Dopo aver completato il modulo:
 *   1. Registra la lezione in `catalog.json`.
 *   2. python tools/generate_voiceover.py --lesson <slug>
 *   3. python tools/sync_timings.py --lesson <slug>
 *   4. python tools/verify_thumbnails.py
 *   5. node tests/validate.mjs
 */

export const manifest = {
  id: 'slug-univoco', // Deve coincidere con il nome del file (lessons/<slug>.js) e catalog.json
  title: 'Titolo della Lezione',
  titleEn: 'Lesson Title',
  durationSec: 30, // Durata stimata base; sync_timings.py la allineerà alla durata reale degli MP3

  // Capitoli cliccabili nella barra inferiore (Studio HUD)
  chapters: [
    { id: 'intro', startSec: 0, title: 'Introduzione', titleEn: 'Introduction' },
    { id: 'focus', startSec: 12, title: 'Concetto chiave', titleEn: 'Key Concept' },
    { id: 'recap', startSec: 22, title: 'Riepilogo', titleEn: 'Recap' },
  ],

  // Sottotitoli sincronizzati (e usati per generare le voci neurali IT/EN)
  subtitles: [
    {
      startSec: 0.4,
      endSec: 6.0,
      it: 'Prima frase di introduzione in italiano.',
      en: 'First introductory sentence in English.',
    },
    {
      startSec: 6.4,
      endSec: 11.6,
      it: 'Seconda frase per presentare il modello 3D.',
      en: 'Second sentence introducing the 3D model.',
    },
    {
      startSec: 12.2,
      endSec: 21.5,
      it: 'Spiegazione del concetto principale con movimento camera.',
      en: 'Explanation of the key concept with camera movement.',
    },
    {
      startSec: 22.2,
      endSec: 29.5,
      it: 'Riepilogo finale: esplora liberamente la scena 3D con mouse o touch.',
      en: 'Final recap: freely explore the 3D scene with mouse or touch.',
    },
  ],

  // Effetti sonori Web Audio built-in:
  // chime | transition | whoosh | pulse | nuclear_lock | orbit_hum | photon_emit
  sfxCues: [
    { atSec: 0.2, type: 'chime', gain: 0.4 },
    { atSec: 12.0, type: 'transition', gain: 0.5 },
    { atSec: 22.0, type: 'chime', gain: 0.35 },
  ],

  // Keyframe di regia camera automatica (da 0 a durationSec)
  cameraKeyframes: [
    { atSec: 0, position: [0, 4.5, 12], target: [0, 0, 0] },
    { atSec: 12, position: [6, 3.0, 8], target: [0, 0.5, 0] },
    { atSec: 22, position: [-5, 4.0, 10], target: [0, 0, 0] },
    { atSec: 30, position: [0, 4.5, 12], target: [0, 0, 0] },
  ],

  // Tracce vocali neurali pre-generate da tools/generate_voiceover.py
  audioTracks: [
    {
      id: 'neural-it-giuseppe',
      lang: 'it',
      label: 'Giuseppe (Calda IT)',
      files: Array.from(
        { length: 4 },
        (_, i) => `./lessons/audio/slug-univoco/it/giuseppe/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-isabella',
      lang: 'it',
      label: 'Isabella (Donna IT)',
      files: Array.from(
        { length: 4 },
        (_, i) => `./lessons/audio/slug-univoco/it/isabella/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-william',
      lang: 'it',
      label: 'William (Baritono Multi)',
      files: Array.from(
        { length: 4 },
        (_, i) => `./lessons/audio/slug-univoco/it/william/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-it-brian',
      lang: 'it',
      label: 'Brian (Spot Multi)',
      files: Array.from(
        { length: 4 },
        (_, i) => `./lessons/audio/slug-univoco/it/brian/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
    {
      id: 'neural-en-andrew',
      lang: 'en',
      label: 'Andrew (EN • Neural)',
      files: Array.from(
        { length: 4 },
        (_, i) => `./lessons/audio/slug-univoco/en/andrew/cue-${String(i).padStart(2, '0')}.mp3`
      ),
    },
  ],
};

export function createLesson({ THREE, scene /*, camera, controls, renderer, manifest, playSfx */ }) {
  const root = new THREE.Group();
  const disposables = [];
  const track = (resource) => {
    disposables.push(resource);
    return resource;
  };

  let heroMesh = null;

  function init() {
    // 1. Luci base
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(6, 10, 8);
    root.add(ambient, keyLight);

    // 2. Oggetto segnaposto (sostituire con la scena 3D della lezione)
    const geo = track(new THREE.IcosahedronGeometry(1.5, 1));
    const mat = track(
      new THREE.MeshStandardMaterial({
        color: 0xe50914,
        roughness: 0.35,
        metalness: 0.25,
      })
    );
    heroMesh = new THREE.Mesh(geo, mat);
    root.add(heroMesh);

    scene.add(root);
  }

  /**
   * Aggiornamento DETERMINISTICO in funzione di `timeSec`!
   * Evita accumuli tipo `mesh.rotation.y += dt`: calcola sempre da `timeSec`
   * affinché scrubber, salti capitolo, restart ed export video siano esatti.
   */
  function update(timeSec /*, dt, state */) {
    if (heroMesh) {
      heroMesh.rotation.y = timeSec * 0.45;
      heroMesh.position.y = Math.sin(timeSec * 1.2) * 0.25;
    }
  }

  // Libera tutte le risorse GPU create dalla lezione
  function dispose() {
    scene.remove(root);
    disposables.forEach((d) => {
      if (d && typeof d.dispose === 'function') d.dispose();
    });
    disposables.length = 0;
  }

  return { init, update, dispose };
}
