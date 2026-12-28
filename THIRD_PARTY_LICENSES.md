# Third-Party Licenses & Attributions

EduFlix incorporates or references the following open-source projects and fonts:

## 1. Three.js
- **Purpose:** 3D WebGL rendering engine & `OrbitControls`.
- **Source:** https://github.com/mrdoob/three.js (loaded via jsDelivr CDN ES modules `three@0.170.0`).
- **License:** MIT License
- **Copyright:** © 2010–2026 Three.js authors.

## 2. Montserrat Font
- **Purpose:** Display headings and brand wordmark.
- **Source:** https://fonts.google.com/specimen/Montserrat
- **License:** SIL Open Font License 1.1 (OFL-1.1).
- **Copyright:** Julieta Ulanovsky, Sol Matas, Juan Pablo del Peral, Jacques Le Bailly.

## 3. Inter Font
- **Purpose:** UI body text and subtitles.
- **Source:** https://fonts.google.com/specimen/Inter
- **License:** SIL Open Font License 1.1 (OFL-1.1).
- **Copyright:** The Inter Project Authors.

---

## Development / Offline Authoring Tools (Not Bundled in Runtime PWA)

The following optional local tools are used only during lesson authoring to generate static MP3 voiceover files:

- **Kokoro-82M** — https://huggingface.co/hexgrad/Kokoro-82M — **Apache License 2.0** (lightweight open-weight TTS model).
- **kokoro-onnx** — https://github.com/thewh1teagle/kokoro-onnx — **MIT License** (ONNX Runtime wrapper for Kokoro-82M).
  *(Note: `kokoro-onnx` uses `phonemizer` / `espeakng-loader` as optional local build-time dependencies to generate static MP3 assets; none of these libraries are distributed in the EduFlix web app bundle.)*
