import { getLessonRevision } from './config.js?v=0.8.1';

function drawAtomGraphic(ctx, w, h, t, options = {}) {
  const cx = options.cx ?? w * 0.5;
  const cy = options.cy ?? h * 0.5;
  const baseR = options.radius ?? Math.min(w, h) * 0.34;
  const bg = options.background ?? true;

  if (bg) {
    const grad = ctx.createRadialGradient(cx, cy, baseR * 0.1, cx, cy, Math.max(w, h) * 0.72);
    grad.addColorStop(0, 'rgba(229, 9, 20, 0.28)');
    grad.addColorStop(0.45, 'rgba(26, 12, 18, 0.92)');
    grad.addColorStop(1, '#070709');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.clearRect(0, 0, w, h);
  }

  // Subtle starfield dots
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 24; i += 1) {
    const sx = ((i * 197 + 41) % 1000) / 1000 * w;
    const sy = ((i * 313 + 79) % 1000) / 1000 * h;
    const sr = (i % 3 === 0 ? 1.5 : 0.9) * (0.7 + 0.3 * Math.sin(t * 1.8 + i));
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tilted electron shells
  const shells = [
    { rx: baseR * 1.12, ry: baseR * 0.42, rot: -0.42 + t * 0.08, speed: 1.45, count: 2, color: '#38BDF8' },
    { rx: baseR * 1.28, ry: baseR * 0.48, rot: 0.56 - t * 0.06, speed: -1.1, count: 2, color: '#F43F5E' },
    { rx: baseR * 1.24, ry: baseR * 0.56, rot: 1.52 + t * 0.05, speed: 0.95, count: 2, color: '#E2E8F0' },
  ];

  shells.forEach((shell, sIdx) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(shell.rot);

    ctx.beginPath();
    ctx.ellipse(0, 0, shell.rx, shell.ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = sIdx === 0 ? 'rgba(56, 189, 248, 0.58)' : 'rgba(229, 9, 20, 0.55)';
    ctx.lineWidth = options.lineWidth ?? 1.8;
    ctx.stroke();

    for (let e = 0; e < shell.count; e += 1) {
      const ang = t * shell.speed + (e * Math.PI * 2) / shell.count + sIdx;
      const ex = Math.cos(ang) * shell.rx;
      const ey = Math.sin(ang) * shell.ry;

      const eg = ctx.createRadialGradient(ex, ey, 0, ex, ey, baseR * 0.14);
      eg.addColorStop(0, shell.color);
      eg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(ex, ey, baseR * 0.14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(2.6, baseR * 0.045), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  // Nucleus glow
  const ng = ctx.createRadialGradient(cx, cy, 2, cx, cy, baseR * 0.42);
  ng.addColorStop(0, 'rgba(255, 80, 90, 0.95)');
  ng.addColorStop(0.5, 'rgba(229, 9, 20, 0.35)');
  ng.addColorStop(1, 'rgba(229, 9, 20, 0)');
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.42, 0, Math.PI * 2);
  ctx.fill();

  // Nucleons cluster
  const nucleons = [
    [-0.12, -0.06, '#E50914'],
    [0.12, -0.04, '#94A3B8'],
    [-0.02, 0.12, '#E50914'],
    [-0.1, 0.08, '#94A3B8'],
    [0.09, 0.1, '#E50914'],
    [0.01, -0.11, '#94A3B8'],
    [0, 0, '#FF4D58'],
  ];
  nucleons.forEach(([ox, oy, color], i) => {
    const wob = Math.sin(t * 2.4 + i) * baseR * 0.012;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx + ox * baseR + wob, cy + oy * baseR - wob, baseR * 0.095, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawVolcanoGraphic(ctx, w, h, t, options = {}) {
  const cx = options.cx ?? w * 0.56;
  const baseY = h * 0.94;
  const peakY = h * 0.42;

  // Dramatic volcanic sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#09070B');
  sky.addColorStop(0.42, '#2B110D');
  sky.addColorStop(0.75, '#7A2010');
  sky.addColorStop(1, '#120A0A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Glowing Plinian plume canopy
  const glow = ctx.createRadialGradient(cx, peakY - h * 0.16, w * 0.02, cx, peakY - h * 0.12, Math.max(w, h) * 0.45);
  glow.addColorStop(0, 'rgba(255, 110, 40, 0.72)');
  glow.addColorStop(0.45, 'rgba(180, 32, 16, 0.28)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 9; i += 1) {
    const prog = i / 8;
    const py = peakY - prog * h * 0.34 + Math.sin(t * 1.4 + i) * 4;
    const spread = (prog > 0.55 ? (prog - 0.45) * w * 0.36 : prog * w * 0.06);
    const rx = w * (0.045 + prog * 0.13);
    const ry = h * (0.06 + prog * 0.07);
    ctx.fillStyle = i < 3 ? 'rgba(95, 36, 22, 0.85)' : 'rgba(28, 22, 24, 0.86)';
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 0.7 + i) * 6 - spread * 0.25, py, rx, ry, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + Math.cos(t * 0.6 + i) * 6 + spread * 0.25, py, rx * 0.9, ry * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mount Vesuvius silhouette
  ctx.fillStyle = '#140E0F';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.48, baseY + 20);
  ctx.lineTo(cx - w * 0.075, peakY);
  ctx.lineTo(cx + w * 0.075, peakY);
  ctx.lineTo(cx + w * 0.48, baseY + 20);
  ctx.closePath();
  ctx.fill();

  // Lava rim highlight
  const lava = ctx.createRadialGradient(cx, peakY, 2, cx, peakY, w * 0.1);
  lava.addColorStop(0, '#FFD166');
  lava.addColorStop(0.35, '#FF5A1F');
  lava.addColorStop(1, 'rgba(229, 9, 20, 0)');
  ctx.fillStyle = lava;
  ctx.beginPath();
  ctx.ellipse(cx, peakY + 2, w * 0.095, h * 0.04, 0, 0, Math.PI * 2);
  ctx.fill();

  // Foreground Roman column silhouette on the left
  ctx.fillStyle = 'rgba(10, 8, 10, 0.92)';
  const colX = w * 0.12;
  ctx.fillRect(colX, h * 0.56, w * 0.026, h * 0.44);
  ctx.fillRect(colX + w * 0.055, h * 0.6, w * 0.024, h * 0.4);
  ctx.fillRect(colX - w * 0.014, h * 0.53, w * 0.11, h * 0.032);

  // Drifting glowing embers
  for (let i = 0; i < 36; i += 1) {
    const ex = (((i * 173 + t * (18 + (i % 5) * 9)) % w) + w) % w;
    const ey = (((i * 97 + t * (28 + (i % 4) * 14)) % h) + h) % h;
    const r = (i % 3 === 0 ? 2.4 : 1.3);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 160, 70, 0.85)' : 'rgba(255, 90, 40, 0.72)';
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawAccountingGraphic(ctx, w, h, t, options = {}) {
  const cx = options.cx ?? w * 0.52;
  const cy = options.cy ?? h * 0.52;
  const baseR = options.radius ?? Math.min(w, h) * 0.36;

  // Deep obsidian-navy observatory gradient
  const sky = ctx.createRadialGradient(cx, cy * 0.85, baseR * 0.12, cx, cy, Math.max(w, h) * 0.78);
  sky.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
  sky.addColorStop(0.38, 'rgba(16, 185, 129, 0.14)');
  sky.addColorStop(0.7, '#0B1020');
  sky.addColorStop(1, '#06080F');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Subtle concentric architectural rings
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.16)';
  ctx.lineWidth = Math.max(1, baseR * 0.012);
  [1.22, 1.58].forEach((mult, idx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy + baseR * 0.08, baseR * mult, baseR * mult * 0.42, idx === 0 ? -0.08 : 0.08, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Rising Bilancio bars silhouette in the right background
  const bars = [
    { ox: 0.76, bh: 0.42, col: 'rgba(244, 63, 94, 0.34)' },
    { ox: 0.94, bh: 0.72, col: 'rgba(245, 158, 11, 0.38)' },
    { ox: 1.12, bh: 0.58, col: 'rgba(16, 185, 129, 0.52)' },
  ];
  bars.forEach((b, i) => {
    const pulse = 0.92 + 0.08 * Math.sin(t * 1.9 + i);
    const bh = baseR * b.bh * pulse;
    const bw = baseR * 0.14;
    ctx.fillStyle = b.col;
    ctx.fillRect(cx + b.ox * baseR, cy + baseR * 0.65 - bh, bw, bh);
  });

  // Translucent T-account hologram hint on the left background
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
  ctx.lineWidth = Math.max(1.8, baseR * 0.024);
  const tx = cx - baseR * 1.05;
  const ty = cy - baseR * 0.25;
  ctx.beginPath();
  ctx.moveTo(tx - baseR * 0.32, ty);
  ctx.lineTo(tx + baseR * 0.32, ty);
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx, ty + baseR * 0.62);
  ctx.stroke();
  ctx.restore();

  // Central Golden Balance Scale Pillar
  const baseY = cy + baseR * 0.72;
  const topY = cy - baseR * 0.48;
  const gradGold = ctx.createLinearGradient(cx - baseR * 0.6, topY, cx + baseR * 0.6, baseY);
  gradGold.addColorStop(0, '#FDE68A');
  gradGold.addColorStop(0.5, '#F59E0B');
  gradGold.addColorStop(1, '#92400E');

  // Pedestal
  ctx.fillStyle = gradGold;
  ctx.beginPath();
  ctx.ellipse(cx, baseY, baseR * 0.42, baseR * 0.11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - baseR * 0.055, topY, baseR * 0.11, baseY - topY);

  // Gently breathing balance beam
  const tilt = Math.sin(t * 1.35) * 0.075;
  const armLen = baseR * 0.86;
  const lx = cx - Math.cos(tilt) * armLen;
  const ly = topY + baseR * 0.08 - Math.sin(tilt) * armLen;
  const rx = cx + Math.cos(tilt) * armLen;
  const ry = topY + baseR * 0.08 + Math.sin(tilt) * armLen;

  ctx.strokeStyle = gradGold;
  ctx.lineWidth = Math.max(3, baseR * 0.065);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.lineTo(rx, ry);
  ctx.stroke();

  // Suspended pans: DARE (Cyan left) & AVERE (Amber right)
  const drop = baseR * 0.56;
  const drawPan = (px, py, glowColor, coinColor) => {
    const panY = py + drop;
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)';
    ctx.lineWidth = Math.max(1.2, baseR * 0.015);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - baseR * 0.28, panY);
    ctx.moveTo(px, py);
    ctx.lineTo(px + baseR * 0.28, panY);
    ctx.stroke();

    // Pan glow
    const pg = ctx.createRadialGradient(px, panY, 2, px, panY, baseR * 0.42);
    pg.addColorStop(0, glowColor);
    pg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(px, panY, baseR * 0.42, 0, Math.PI * 2);
    ctx.fill();

    // Stacked coins
    for (let c = 0; c < 3; c += 1) {
      ctx.fillStyle = coinColor;
      ctx.beginPath();
      ctx.ellipse(px + (c - 1) * baseR * 0.07, panY - baseR * (0.04 + c * 0.055), baseR * 0.14, baseR * 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dish
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = coinColor;
    ctx.lineWidth = Math.max(2, baseR * 0.025);
    ctx.beginPath();
    ctx.ellipse(px, panY + baseR * 0.02, baseR * 0.3, baseR * 0.085, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  };

  drawPan(lx, ly, 'rgba(56, 189, 248, 0.42)', '#38BDF8');
  drawPan(rx, ry, 'rgba(245, 158, 11, 0.42)', '#FBBF24');

  // Emerald equilibrium jewel at fulcrum
  const pulse = 0.85 + 0.15 * Math.sin(t * 3.0);
  const eg = ctx.createRadialGradient(cx, topY + baseR * 0.08, 1, cx, topY + baseR * 0.08, baseR * 0.34 * pulse);
  eg.addColorStop(0, 'rgba(52, 211, 153, 0.95)');
  eg.addColorStop(0.5, 'rgba(16, 185, 129, 0.35)');
  eg.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = eg;
  ctx.beginPath();
  ctx.arc(cx, topY + baseR * 0.08, baseR * 0.34 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#6EE7B7';
  ctx.beginPath();
  ctx.arc(cx, topY + baseR * 0.08, Math.max(4, baseR * 0.075), 0, Math.PI * 2);
  ctx.fill();

  // Floating golden dust motes
  for (let i = 0; i < 28; i += 1) {
    const sx = (((i * 193 + t * (9 + (i % 4) * 5)) % w) + w) % w;
    const sy = (((i * 127 - t * (12 + (i % 5) * 4)) % h) + h) % h;
    const r = i % 3 === 0 ? 2.1 : 1.1;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 230, 138, 0.72)' : 'rgba(56, 189, 248, 0.55)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDialogueGraphic(ctx, w, h, t, options = {}) {
  const cx = options.cx ?? w * 0.52;
  const cy = options.cy ?? h * 0.52;
  const baseR = options.radius ?? Math.min(w, h) * 0.36;

  // Cheerful twilight-sky-to-park gradient (blends cleanly with dark EduFlix Hero overlay!)
  const sky = ctx.createRadialGradient(cx, cy * 0.85, baseR * 0.1, cx, cy, Math.max(w, h) * 0.78);
  sky.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
  sky.addColorStop(0.45, 'rgba(16, 185, 129, 0.22)');
  sky.addColorStop(0.75, '#0F1F38');
  sky.addColorStop(1, '#08101E');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Rainbow Bridge Arch glowing softly
  const rainbow = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#38BDF8'];
  rainbow.forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(cx, cy + baseR * 0.62, baseR * (1.18 - i * 0.08), Math.PI, Math.PI * 2);
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.52;
    ctx.lineWidth = Math.max(2, baseR * 0.045);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Left bouncing Direct Speech Bubble (: « »)
  const bobL = Math.sin(t * 2.2) * baseR * 0.055;
  const lx = cx - baseR * 0.82;
  const ly = cy - baseR * 0.12 + bobL;
  const bw = baseR * 0.94;
  const bh = baseR * 0.52;
  ctx.fillStyle = 'rgba(255, 253, 247, 0.95)';
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = Math.max(2.2, baseR * 0.032);
  ctx.beginPath();
  ctx.roundRect(lx - bw / 2, ly - bh / 2, bw, bh, baseR * 0.14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#EC4899';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.max(11, Math.round(baseR * 0.18))}px Montserrat, sans-serif`;
  ctx.fillText(': « ... »', lx, ly + 1);

  // Right bouncing Indirect Speech Bubble (che / se / di)
  const bobR = Math.cos(t * 2.2) * baseR * 0.055;
  const rx = cx + baseR * 0.82;
  const ry = cy - baseR * 0.12 + bobR;
  ctx.fillStyle = 'rgba(236, 253, 245, 0.95)';
  ctx.strokeStyle = '#10B981';
  ctx.beginPath();
  ctx.roundRect(rx - bw / 2, ry - bh / 2, bw, bh, baseR * 0.14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#B45309';
  ctx.font = `800 ${Math.max(10, Math.round(baseR * 0.14))}px Montserrat, sans-serif`;
  ctx.fillText('che • se • di', rx, ry + 1);

  // Center glowing bridge badge
  const pulse = 1 + 0.07 * Math.sin(t * 3.5);
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = Math.max(2, baseR * 0.028);
  ctx.beginPath();
  ctx.arc(cx, cy - baseR * 0.12, baseR * 0.18 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#B45309';
  ctx.font = `800 ${Math.max(11, Math.round(baseR * 0.19))}px Montserrat, sans-serif`;
  ctx.fillText('→', cx, cy - baseR * 0.11);

  // Floating playful confetti sparkles
  const cols = ['#F472B6', '#FACC15', '#34D399', '#38BDF8', '#C084FC'];
  for (let i = 0; i < 24; i += 1) {
    const sx = (((i * 181 + t * (12 + (i % 4) * 5)) % w) + w) % w;
    const sy = (((i * 131 - t * (14 + (i % 5) * 4)) % h) + h) % h;
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.arc(sx, sy, i % 3 === 0 ? 3 : 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNounsGraphic(ctx, w, h, t, options = {}) {
  const cx = options.cx ?? w * 0.52;
  const cy = options.cy ?? h * 0.52;
  const baseR = options.radius ?? Math.min(w, h) * 0.34;

  // Golden-hour Atelier radial backdrop
  const sky = ctx.createRadialGradient(cx, cy * 0.8, baseR * 0.12, cx, cy, Math.max(w, h) * 0.78);
  sky.addColorStop(0, 'rgba(251, 191, 36, 0.36)');
  sky.addColorStop(0.42, 'rgba(124, 58, 237, 0.18)');
  sky.addColorStop(0.75, '#141B30');
  sky.addColorStop(1, '#090D18');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Subtle brass compass ring
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.24)';
  ctx.lineWidth = Math.max(1.5, baseR * 0.018);
  ctx.beginPath();
  ctx.ellipse(cx, cy + baseR * 0.28, baseR * 1.25, baseR * 0.42, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Floating Golden Crown above center
  const crownBob = Math.sin(t * 2.4) * baseR * 0.06;
  const cyC = cy - baseR * 0.44 + crownBob;
  ctx.fillStyle = '#FBBF24';
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = Math.max(2, baseR * 0.025);
  ctx.beginPath();
  ctx.moveTo(cx - baseR * 0.34, cyC + baseR * 0.14);
  ctx.lineTo(cx - baseR * 0.4, cyC - baseR * 0.2);
  ctx.lineTo(cx - baseR * 0.16, cyC - baseR * 0.02);
  ctx.lineTo(cx, cyC - baseR * 0.28);
  ctx.lineTo(cx + baseR * 0.16, cyC - baseR * 0.02);
  ctx.lineTo(cx + baseR * 0.4, cyC - baseR * 0.2);
  ctx.lineTo(cx + baseR * 0.34, cyC + baseR * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Two clean compact floating pill cards (COMUNI left, PROPRI right — zero edge clipping!)
  const bw = baseR * 0.82;
  const bh = baseR * 0.44;
  const drawCard = (px, py, bg, stroke, title, tc) => {
    ctx.fillStyle = bg;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(2, baseR * 0.026);
    ctx.beginPath();
    ctx.roundRect(px - bw / 2, py - bh / 2, bw, bh, baseR * 0.12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tc;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${Math.max(10, Math.round(baseR * 0.15))}px Montserrat, sans-serif`;
    ctx.fillText(title, px, py + 1);
  };

  drawCard(cx - baseR * 0.62, cy + baseR * 0.18 + Math.sin(t * 2.0) * baseR * 0.04, 'rgba(236, 253, 245, 0.94)', '#10B981', 'comuni', '#065F46');
  drawCard(cx + baseR * 0.62, cy + baseR * 0.18 + Math.cos(t * 2.0) * baseR * 0.04, 'rgba(255, 251, 235, 0.94)', '#F59E0B', 'Propri!', '#B45309');

  // Floating golden fireflies
  for (let i = 0; i < 24; i += 1) {
    const sx = (((i * 191 + t * (10 + (i % 4) * 4)) % w) + w) % w;
    const sy = (((i * 137 - t * (12 + (i % 5) * 4)) % h) + h) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.8)' : 'rgba(196, 181, 253, 0.72)';
    ctx.beginPath();
    ctx.arc(sx, sy, i % 3 === 0 ? 2.6 : 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawThemePreview(ctx, w, h, t, theme, options = {}) {
  if (theme === 'volcano') {
    drawVolcanoGraphic(ctx, w, h, t, options);
  } else if (theme === 'accounting') {
    drawAccountingGraphic(ctx, w, h, t, options);
  } else if (theme === 'dialogue') {
    drawDialogueGraphic(ctx, w, h, t, options);
  } else if (theme === 'nouns') {
    drawNounsGraphic(ctx, w, h, t, options);
  } else {
    drawAtomGraphic(ctx, w, h, t, options);
  }
}

export class CatalogManager {
  constructor({ onPlayLesson, onOpenDetail }) {
    this.onPlayLesson = onPlayLesson;
    this.onOpenDetail = onOpenDetail;

    this.catalog = null;
    this.searchQuery = '';
    this.selectedSubject = 'all';
    this.selectedAge = 'all';

    this._newLessonIds = new Set();
    this._offlineReadyIds = new Set();
    this._heroRafId = null;
    this._previewRafs = new Map();

    this.els = {
      loading: document.getElementById('catalog-loading'),
      error: document.getElementById('catalog-error'),
      errorMsg: document.getElementById('catalog-error-msg'),
      retryBtn: document.getElementById('catalog-retry-btn'),
      heroSection: document.getElementById('hero-section'),
      heroCanvas: document.getElementById('hero-canvas'),
      heroTitle: document.getElementById('hero-title'),
      heroMeta: document.getElementById('hero-meta'),
      heroDesc: document.getElementById('hero-description'),
      heroPlayBtn: document.getElementById('hero-play-btn'),
      heroDetailBtn: document.getElementById('hero-detail-btn'),
      filterBar: document.getElementById('filter-bar'),
      subjectFilters: document.getElementById('subject-filters'),
      ageFilters: document.getElementById('age-filters'),
      rows: document.getElementById('catalog-rows'),
      searchInput: document.getElementById('search-input'),
      searchClear: document.getElementById('search-clear-btn'),
    };

    this._bindEvents();
  }

  _bindEvents() {
    this.els.retryBtn?.addEventListener('click', () => this.load());

    this.els.searchInput?.addEventListener('input', (e) => {
      this.searchQuery = (e.target.value || '').trim().toLowerCase();
      this.els.searchClear?.classList.toggle('hidden', !this.searchQuery);
      this.renderRows();
    });

    this.els.searchClear?.addEventListener('click', () => {
      this.searchQuery = '';
      if (this.els.searchInput) this.els.searchInput.value = '';
      this.els.searchClear?.classList.add('hidden');
      this.renderRows();
    });
  }

  async load() {
    this.els.loading?.classList.remove('hidden');
    this.els.error?.classList.add('hidden');
    this.els.heroSection?.classList.add('hidden');
    this.els.filterBar?.classList.add('hidden');
    this.els.rows?.classList.add('hidden');

    try {
      const res = await fetch(`./catalog.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} — Impossibile leggere catalog.json.`);
      }
      const data = await res.json();
      if (!data || !Array.isArray(data.lessons)) {
        throw new Error('Formato catalog.json non valido: array "lessons" mancante.');
      }

      this.catalog = data;
      this.els.loading?.classList.add('hidden');
      this.els.heroSection?.classList.remove('hidden');
      this.els.filterBar?.classList.remove('hidden');
      this.els.rows?.classList.remove('hidden');

      this.renderHero();
      this.renderFilters();
      this.renderRows();
      return data;
    } catch (err) {
      this.els.loading?.classList.add('hidden');
      this.els.error?.classList.remove('hidden');
      if (this.els.errorMsg) {
        this.els.errorMsg.textContent =
          err.message || 'Errore sconosciuto durante il caricamento del catalogo.';
      }
      throw err;
    }
  }

  setLessonStatuses({ newLessonIds, offlineReadyIds } = {}) {
    if (newLessonIds instanceof Set) this._newLessonIds = newLessonIds;
    if (offlineReadyIds instanceof Set) this._offlineReadyIds = offlineReadyIds;
    if (this.catalog) {
      this.renderRows();
    }
  }

  applyCatalog(data, statusSets = null) {
    if (!data || !Array.isArray(data.lessons)) return;
    this.catalog = data;
    if (statusSets) {
      if (statusSets.newLessonIds instanceof Set) this._newLessonIds = statusSets.newLessonIds;
      if (statusSets.offlineReadyIds instanceof Set) this._offlineReadyIds = statusSets.offlineReadyIds;
    }

    const validSubjects = new Set((data.subjects || []).map((s) => s.id));
    const validAges = new Set((data.ageGroups || []).map((a) => a.id));
    if (this.selectedSubject !== 'all' && !validSubjects.has(this.selectedSubject)) {
      this.selectedSubject = 'all';
    }
    if (this.selectedAge !== 'all' && !validAges.has(this.selectedAge)) {
      this.selectedAge = 'all';
    }

    this.els.loading?.classList.add('hidden');
    this.els.error?.classList.add('hidden');
    this.els.heroSection?.classList.remove('hidden');
    this.els.filterBar?.classList.remove('hidden');
    this.els.rows?.classList.remove('hidden');

    this.renderHero();
    this.renderFilters();
    this.renderRows();
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedSubject = 'all';
    this.selectedAge = 'all';
    if (this.els.searchInput) this.els.searchInput.value = '';
    this.els.searchClear?.classList.add('hidden');
    this.renderFilters();
    this.renderRows();
  }

  getFeaturedLesson() {
    const lessons = this.catalog?.lessons || [];
    return lessons.find((l) => l.featured) || lessons[0] || null;
  }

  renderHero() {
    const lesson = this.getFeaturedLesson();
    if (!lesson) return;

    if (this.els.heroTitle) this.els.heroTitle.textContent = lesson.title;
    if (this.els.heroDesc) this.els.heroDesc.textContent = lesson.description || lesson.shortDescription;

    if (this.els.heroMeta) {
      this.els.heroMeta.innerHTML = '';
      const badges = [
        { text: lesson.subjectLabel, cls: 'badge red' },
        { text: lesson.ageLabel, cls: 'badge' },
        { text: `Durata ${lesson.durationLabel}`, cls: 'badge' },
        { text: `${lesson.chapterCount || 5} capitoli • 3D`, cls: 'badge green' },
      ];
      badges.forEach((b) => {
        const span = document.createElement('span');
        span.className = b.cls;
        span.textContent = b.text;
        this.els.heroMeta.appendChild(span);
      });
    }

    this.els.heroPlayBtn.onclick = () => this.onPlayLesson?.(lesson);
    this.els.heroDetailBtn.onclick = () => this.onOpenDetail?.(lesson);

    this._startHeroCanvas();
  }

  _startHeroCanvas() {
    const canvas = this.els.heroCanvas;
    if (!canvas) return;
    if (this._heroRafId) cancelAnimationFrame(this._heroRafId);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const isNarrow = w < 900;
      const featured = this.getFeaturedLesson();
      const theme = featured?.previewTheme || 'atom';
      drawThemePreview(ctx, w, h, t, theme, {
        cx: isNarrow ? w * 0.52 : w * 0.72,
        cy: isNarrow ? h * 0.36 : h * 0.5,
        radius: isNarrow ? Math.min(w, h) * 0.28 : Math.min(w, h) * 0.38,
        lineWidth: Math.max(1.5, w * 0.0018),
        background: true,
      });
      this._heroRafId = requestAnimationFrame(tick);
    };
    this._heroRafId = requestAnimationFrame(tick);
  }

  renderFilters() {
    const subjects = this.catalog?.subjects || [];
    const ageGroups = this.catalog?.ageGroups || [];

    if (this.els.subjectFilters) {
      this.els.subjectFilters.innerHTML = '<span class="filter-label">Materia</span>';
      const allBtn = this._makeFilterPill('Tutte', this.selectedSubject === 'all', () => {
        this.selectedSubject = 'all';
        this.renderFilters();
        this.renderRows();
      });
      this.els.subjectFilters.appendChild(allBtn);

      subjects.forEach((subj) => {
        const pill = this._makeFilterPill(subj.label, this.selectedSubject === subj.id, () => {
          this.selectedSubject = subj.id;
          this.renderFilters();
          this.renderRows();
        });
        this.els.subjectFilters.appendChild(pill);
      });
    }

    if (this.els.ageFilters) {
      this.els.ageFilters.innerHTML = '<span class="filter-label">Età</span>';
      const allBtn = this._makeFilterPill('Tutte', this.selectedAge === 'all', () => {
        this.selectedAge = 'all';
        this.renderFilters();
        this.renderRows();
      });
      this.els.ageFilters.appendChild(allBtn);

      ageGroups.forEach((age) => {
        const pill = this._makeFilterPill(age.label, this.selectedAge === age.id, () => {
          this.selectedAge = age.id;
          this.renderFilters();
          this.renderRows();
        });
        this.els.ageFilters.appendChild(pill);
      });
    }
  }

  _makeFilterPill(label, selected, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-pill${selected ? ' selected' : ''}`;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(selected));
    btn.addEventListener('click', onClick);
    return btn;
  }

  _getFilteredLessons() {
    const lessons = this.catalog?.lessons || [];
    return lessons.filter((lesson) => {
      if (this.selectedSubject !== 'all' && lesson.subject !== this.selectedSubject) return false;
      if (this.selectedAge !== 'all' && lesson.ageGroup !== this.selectedAge) return false;
      if (this.searchQuery) {
        const hay = [
          lesson.title,
          lesson.titleEn,
          lesson.subjectLabel,
          lesson.ageLabel,
          lesson.shortDescription,
          lesson.description,
          ...(lesson.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(this.searchQuery)) return false;
      }
      return true;
    });
  }

  _clearPreviewRafs() {
    for (const raf of this._previewRafs.values()) {
      cancelAnimationFrame(raf);
    }
    this._previewRafs.clear();
  }

  renderRows() {
    if (!this.els.rows || !this.catalog) return;
    this._clearPreviewRafs();
    this.els.rows.innerHTML = '';

    const isFiltered =
      this.searchQuery.length > 0 ||
      this.selectedSubject !== 'all' ||
      this.selectedAge !== 'all';

    const filtered = this._getFilteredLessons();

    if (isFiltered) {
      if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'empty-results';
        empty.innerHTML = `
          <h3>Nessuna lezione trovata</h3>
          <p>Prova a rimuovere la ricerca o a cambiare i filtri per Materia ed Età.</p>
          <button class="btn btn-primary" type="button" id="reset-filters-btn">Azzera filtri</button>
        `;
        this.els.rows.appendChild(empty);
        empty.querySelector('#reset-filters-btn')?.addEventListener('click', () => this.resetFilters());
        return;
      }

      const row = this._createRowSection(
        'Risultati filtrati',
        filtered,
        { gridMode: true, includePlaceholders: false }
      );
      this.els.rows.appendChild(row);
      return;
    }

    // Group 1: Featured / Continue learning
    const lessons = this.catalog.lessons || [];
    this.els.rows.appendChild(
      this._createRowSection('Lezioni disponibili ora', lessons, { includePlaceholders: true })
    );

    // Group 2: By Subject (only populated subjects)
    const subjects = this.catalog.subjects || [];
    subjects.forEach((subj) => {
      const items = lessons.filter((l) => l.subject === subj.id);
      if (items.length) {
        this.els.rows.appendChild(
          this._createRowSection(`Materia: ${subj.label}`, items, { includePlaceholders: true })
        );
      }
    });

    // Group 3: By Age Group
    const ageGroups = this.catalog.ageGroups || [];
    ageGroups.forEach((age) => {
      const items = lessons.filter((l) => l.ageGroup === age.id);
      if (items.length) {
        this.els.rows.appendChild(
          this._createRowSection(`Fascia d'età: ${age.label}`, items, { includePlaceholders: false })
        );
      }
    });
  }

  _createRowSection(title, items, { gridMode = false, includePlaceholders = false } = {}) {
    const section = document.createElement('section');
    section.className = 'catalog-row';

    const header = document.createElement('div');
    header.className = 'row-header';
    const h2 = document.createElement('h2');
    h2.className = 'row-title';
    h2.textContent = title;
    const count = document.createElement('span');
    count.className = 'row-count';
    count.textContent = items.length === 1 ? '1 lezione' : `${items.length} lezioni`;
    header.append(h2, count);
    section.appendChild(header);

    const wrap = document.createElement('div');
    wrap.className = 'carousel-wrap';

    const track = document.createElement('div');
    track.className = `carousel-track${gridMode ? ' grid-mode' : ''}`;

    items.forEach((lesson) => {
      track.appendChild(this._createLessonCard(lesson));
    });

    if (includePlaceholders && !gridMode) {
      const placeholders = [
        { title: 'Prossima lezione', sub: 'Aggiungi un modulo autonomo in lessons/ seguendo LESSON_SPEC.md' },
        { title: 'Es: Il Sistema Solare', sub: 'Astronomia • 6–10 anni • 3D interattivo' },
      ];
      placeholders.forEach((ph) => {
        const card = document.createElement('div');
        card.className = 'lesson-card-placeholder';
        card.innerHTML = `<strong>${ph.title}</strong><span>${ph.sub}</span>`;
        track.appendChild(card);
      });
    }

    wrap.appendChild(track);

    if (!gridMode) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'carousel-arrow prev';
      prevBtn.setAttribute('aria-label', 'Scorri a sinistra');
      prevBtn.innerHTML = `<svg class="icon-svg" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -360, behavior: 'smooth' });
      });

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'carousel-arrow next';
      nextBtn.setAttribute('aria-label', 'Scorri a destra');
      nextBtn.innerHTML = `<svg class="icon-svg" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 360, behavior: 'smooth' });
      });

      wrap.append(prevBtn, nextBtn);
    }

    section.appendChild(wrap);
    return section;
  }

  _createLessonCard(lesson) {
    const card = document.createElement('article');
    card.className = 'lesson-card';
    card.tabIndex = 0;

    const media = document.createElement('div');
    media.className = 'lesson-card-media';

    const theme = lesson.previewTheme || 'atom';
    const rev = getLessonRevision(lesson, this.catalog);
    const thumbImg = document.createElement('img');
    thumbImg.className = 'card-thumb';
    thumbImg.src = lesson.thumbnail
      ? `${lesson.thumbnail}?rev=${rev}`
      : `./assets/thumbnails/${lesson.id}.png?rev=${rev}`;
    thumbImg.alt = lesson.title;
    thumbImg.loading = 'lazy';
    thumbImg.width = 640;
    thumbImg.height = 360;
    media.appendChild(thumbImg);

    const canvas = document.createElement('canvas');
    canvas.className = 'card-preview-canvas';
    canvas.width = 480;
    canvas.height = 270;
    media.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawThemePreview(ctx, canvas.width, canvas.height, 0.8, theme, {
        radius: 78,
        lineWidth: 2,
        background: true,
      });
    }

    const badge3d = document.createElement('span');
    badge3d.className = 'card-3d-pill';
    badge3d.textContent = '3D';
    media.appendChild(badge3d);

    if (this._newLessonIds.has(lesson.id)) {
      const statusPill = document.createElement('span');
      statusPill.className = 'card-status-pill new';
      statusPill.textContent = 'NUOVA';
      media.appendChild(statusPill);
    } else if (this._offlineReadyIds.has(lesson.id)) {
      const statusPill = document.createElement('span');
      statusPill.className = 'card-status-pill offline';
      statusPill.textContent = 'Offline ✓';
      media.appendChild(statusPill);
    }

    const dur = document.createElement('span');
    dur.className = 'card-duration-badge';
    dur.textContent = lesson.durationLabel || `${lesson.durationSec}s`;
    media.appendChild(dur);

    const playOverlay = document.createElement('div');
    playOverlay.className = 'card-play-overlay';
    playOverlay.innerHTML = `
      <div class="card-play-circle" aria-hidden="true">
        <svg class="icon-svg filled" style="width:24px;height:24px;margin-left:2px;" viewBox="0 0 24 24">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
      </div>
    `;
    media.appendChild(playOverlay);

    // Animated micro-preview on hover
    const startPreview = () => {
      if (!ctx || this._previewRafs.has(card)) return;
      const t0 = performance.now();
      const animate = (now) => {
        const t = 0.8 + (now - t0) / 1000;
        drawThemePreview(ctx, canvas.width, canvas.height, t, theme, {
          radius: 78,
          lineWidth: 2.2,
          background: true,
        });
        this._previewRafs.set(card, requestAnimationFrame(animate));
      };
      this._previewRafs.set(card, requestAnimationFrame(animate));
    };

    const stopPreview = () => {
      const raf = this._previewRafs.get(card);
      if (raf) {
        cancelAnimationFrame(raf);
        this._previewRafs.delete(card);
      }
    };

    card.addEventListener('mouseenter', startPreview);
    card.addEventListener('mouseleave', stopPreview);
    card.addEventListener('focusin', startPreview);
    card.addEventListener('focusout', stopPreview);

    const body = document.createElement('div');
    body.className = 'lesson-card-body';

    const title = document.createElement('h3');
    title.className = 'lesson-card-title';
    title.textContent = lesson.title;

    const meta = document.createElement('div');
    meta.className = 'lesson-card-meta';
    meta.innerHTML = `
      <span class="badge red">${lesson.subjectLabel}</span>
      <span class="badge">${lesson.ageLabel}</span>
    `;

    const desc = document.createElement('p');
    desc.className = 'lesson-card-desc';
    desc.textContent = lesson.shortDescription || lesson.description;

    const actions = document.createElement('div');
    actions.className = 'lesson-card-actions';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn btn-primary btn-sm';
    playBtn.innerHTML = `
      <svg class="icon-svg filled" style="width:15px;height:15px;" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
      </svg>
      <span>Guarda</span>
    `;
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.onPlayLesson?.(lesson);
    });

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'btn btn-secondary btn-sm';
    infoBtn.textContent = 'Scheda';
    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.onOpenDetail?.(lesson);
    });

    actions.append(playBtn, infoBtn);
    body.append(title, meta, desc, actions);
    card.append(media, body);

    card.addEventListener('click', () => this.onPlayLesson?.(lesson));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.onPlayLesson?.(lesson);
      }
    });

    return card;
  }
}
