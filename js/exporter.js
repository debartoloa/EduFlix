function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined') {
    return null;
  }
  const candidates = [
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mime: 'video/webm;codecs=vp9', ext: 'webm' },
    { mime: 'video/webm;codecs=vp8', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
    { mime: 'video/mp4', ext: 'mp4' },
  ];
  for (const item of candidates) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(item.mime)) {
      return item;
    }
  }
  return { mime: '', ext: 'webm' };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSubtitleBox(ctx, text, canvasW, canvasH) {
  if (!text) return;
  const fontSize = Math.max(20, Math.round(canvasH * 0.032));
  ctx.save();
  ctx.font = `600 ${fontSize}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const maxTextW = canvasW * 0.8;
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxTextW && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const lineHeight = fontSize * 1.35;
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const padX = 26;
  const padY = 14;
  const boxW = Math.min(canvasW * 0.9, widest + padX * 2);
  const boxH = lines.length * lineHeight + padY * 2;
  const boxX = (canvasW - boxW) / 2;
  const boxY = canvasH - boxH - Math.round(canvasH * 0.055);

  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 14);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  lines.forEach((line, i) => {
    const ly = boxY + padY + lineHeight * (i + 0.5);
    ctx.fillText(line, canvasW / 2, ly);
  });
  ctx.restore();
}

function drawWatermark(ctx, canvasW, canvasH) {
  ctx.save();
  const fontSize = Math.max(16, Math.round(canvasH * 0.022));
  ctx.font = `800 ${fontSize}px Montserrat, sans-serif`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 6;
  ctx.fillText('EduFlix 3D', canvasW - 26, 22);
  ctx.restore();
}

function waitFrames(count = 2) {
  return new Promise((resolve) => {
    let left = count;
    function step() {
      left -= 1;
      if (left <= 0) resolve();
      else requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class VideoExporter {
  constructor() {
    this._cancelled = false;
    this._recorder = null;
  }

  cancel() {
    this._cancelled = true;
    if (this._recorder && this._recorder.state === 'recording') {
      try {
        this._recorder.stop();
      } catch {
        // ignore
      }
    }
  }

  async exportLesson({
    lessonId,
    durationSec,
    preset,
    audioEngine,
    getSubtitleText,
    renderFrame,
    webglCanvas,
    includeSubtitles,
    includeSfx,
    includeVoice,
    subtitles,
    onProgress,
  }) {
    this._cancelled = false;

    const chosen = pickSupportedMimeType();
    if (!chosen) {
      throw new Error('MediaRecorder non è supportato in questo browser. Prova con Chrome, Edge o Firefox.');
    }

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = preset.width;
    exportCanvas.height = preset.height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Impossibile creare il contesto canvas 2D per l’esportazione.');
    }
    if (typeof exportCanvas.captureStream !== 'function') {
      throw new Error('canvas.captureStream() non supportato da questo browser.');
    }

    const report = (phase, currentSec, percent) => {
      if (typeof onProgress === 'function') {
        onProgress({ phase, currentSec, durationSec, percent: Math.min(100, Math.max(0, Math.round(percent))) });
      }
    };

    const drawComposite = (timeSec) => {
      renderFrame(timeSec);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      // Fit WebGL frame preserving aspect ratio with cover-like crop
      const srcW = webglCanvas.width || 1280;
      const srcH = webglCanvas.height || 720;
      const scale = Math.max(exportCanvas.width / srcW, exportCanvas.height / srcH);
      const dw = srcW * scale;
      const dh = srcH * scale;
      const dx = (exportCanvas.width - dw) / 2;
      const dy = (exportCanvas.height - dh) / 2;
      ctx.drawImage(webglCanvas, dx, dy, dw, dh);

      if (includeSubtitles) {
        const text = getSubtitleText(timeSec);
        if (text) drawSubtitleBox(ctx, text, exportCanvas.width, exportCanvas.height);
      }
      drawWatermark(ctx, exportCanvas.width, exportCanvas.height);
    };

    // Warm-up WebGL before MediaRecorder starts (prevents first-frame glitch/stutter)
    report('Warm-up WebGL...', 0, 0);
    drawComposite(0);
    await waitFrames(2);
    if (this._cancelled) {
      const err = new Error('Esportazione annullata.');
      err.cancelled = true;
      throw err;
    }

    const videoStream = exportCanvas.captureStream(preset.fps);
    const tracks = [...videoStream.getVideoTracks()];

    if ((includeSfx || includeVoice) && audioEngine) {
      const audioStream = audioEngine.getAudioStream();
      if (audioStream) {
        tracks.push(...audioStream.getAudioTracks());
      }
    }

    const combinedStream = new MediaStream(tracks);
    const chunks = [];
    const options = {
      videoBitsPerSecond: preset.videoBitsPerSecond,
      audioBitsPerSecond: preset.audioBitsPerSecond,
    };
    if (chosen.mime) options.mimeType = chosen.mime;

    let recorder;
    try {
      recorder = new MediaRecorder(combinedStream, options);
    } catch {
      recorder = new MediaRecorder(combinedStream);
    }
    this._recorder = recorder;

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const stoppedPromise = new Promise((resolve, reject) => {
      recorder.onstop = () => resolve();
      recorder.onerror = (ev) =>
        reject(ev.error || new Error('Errore interno durante la registrazione video.'));
    });

    recorder.start(250);
    // 180ms pre-roll silence/frame stabilization
    report('Stabilizzazione muxer video/audio...', 0, 1);
    const prerollStart = performance.now();
    while (performance.now() - prerollStart < 180) {
      if (this._cancelled) break;
      drawComposite(0);
      await waitFrames(1);
    }

    if (audioEngine) audioEngine.resetCueState();
    if (includeVoice && audioEngine && typeof audioEngine.scheduleExportVoice === 'function') {
      audioEngine.scheduleExportVoice(subtitles || [], 0.05);
    }
    let prevSec = 0;
    const timelineStart = performance.now();

    while (!this._cancelled) {
      const elapsedSec = (performance.now() - timelineStart) / 1000;
      const clampedSec = Math.min(durationSec, elapsedSec);

      drawComposite(clampedSec);
      if (includeSfx && audioEngine && typeof audioEngine.syncExportCues === 'function') {
        audioEngine.syncExportCues(prevSec, clampedSec);
      }
      prevSec = clampedSec;

      const pct = (clampedSec / Math.max(0.1, durationSec)) * 96 + 2;
      report(`Registrazione ${clampedSec.toFixed(1)}s / ${durationSec.toFixed(1)}s...`, clampedSec, pct);

      if (elapsedSec >= durationSec) break;
      await waitFrames(1);
    }

    // 200ms safety tail so final SFX/frame are not truncated
    if (!this._cancelled) {
      report('Finalizzazione video...', durationSec, 99);
      const tailStart = performance.now();
      while (performance.now() - tailStart < 200) {
        drawComposite(durationSec);
        await waitFrames(1);
      }
    }

    if (recorder.state === 'recording') {
      recorder.stop();
    }
    if (audioEngine && typeof audioEngine.stopExportScheduledVoice === 'function') {
      audioEngine.stopExportScheduledVoice();
    }
    await stoppedPromise;

    videoStream.getTracks().forEach((t) => t.stop());
    this._recorder = null;

    if (this._cancelled) {
      const err = new Error('Esportazione annullata.');
      err.cancelled = true;
      throw err;
    }

    if (!chunks.length) {
      throw new Error('Nessun dato video registrato. Verifica che il browser supporti MediaRecorder WebM.');
    }

    const finalMime = recorder.mimeType || chosen.mime || 'video/webm';
    const blob = new Blob(chunks, { type: finalMime });
    const ext = finalMime.includes('mp4') ? 'mp4' : chosen.ext || 'webm';
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    const filename = `eduflix-${lessonId}-${preset.id}-${stamp}.${ext}`;

    report('Completato!', durationSec, 100);
    return {
      blob,
      mimeType: finalMime,
      extension: ext,
      filename,
      sizeBytes: blob.size,
      durationSec,
      presetId: preset.id,
      presetLabel: preset.label,
    };
  }
}
