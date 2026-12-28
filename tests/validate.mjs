import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function ok(msg) {
  passed += 1;
  console.log(`  [PASS] ${msg}`);
}

function fail(msg) {
  failed += 1;
  console.error(`  [FAIL] ${msg}`);
}

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function assertExists(rel) {
  if (fs.existsSync(path.join(ROOT, rel))) ok(`Exists: ${rel}`);
  else fail(`Missing: ${rel}`);
}

function readPngSize(rel) {
  const buf = fs.readFileSync(path.join(ROOT, rel));
  if (buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

console.log('=== EduFlix CLI Validation Suite ===\n');

// 1. Required files
console.log('1) File structure');
[
  'index.html',
  'manifest.json',
  'sw.js',
  'catalog.json',
  'LESSON_SPEC.md',
  'README.md',
  'CHANGELOG.md',
  'THIRD_PARTY_LICENSES.md',
  '.gitignore',
  '.well-known/assetlinks.json',
  'css/style.css',
  'start.bat',
  'start.sh',
  'assets/img/logo.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-192.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png',
  'assets/screenshots/screenshot-wide.png',
  'js/content-sync.js',
  'assets/screenshots/screenshot-narrow.png',
  'lessons/struttura-atomo.js',
].forEach(assertExists);

// 2. JSON validity & schema assertions
console.log('\n2) JSON & Manifest schema');
try {
  const manifest = JSON.parse(readText('manifest.json'));
  if (manifest.start_url === './' && manifest.scope === './') ok('manifest.json uses relative GitHub-Pages-safe scope/start_url');
  else fail(`manifest.json scope/start_url should be "./" (got ${manifest.start_url}, ${manifest.scope})`);

  const icons = manifest.icons || [];
  const hasSvg = icons.some((i) => i.type === 'image/svg+xml' || /\.svg$/i.test(i.src));
  if (!hasSvg) ok('manifest.json icons are PNG-only (no SVG)');
  else fail('manifest.json contains forbidden SVG icon');

  const hasCombined = icons.some((i) => (i.purpose || '').includes('any') && (i.purpose || '').includes('maskable'));
  if (!hasCombined) ok('manifest.json separates "any" and "maskable" purposes');
  else fail('manifest.json combines "any maskable" in one entry');

  const formFactors = new Set((manifest.screenshots || []).map((s) => s.form_factor));
  if (formFactors.has('wide') && formFactors.has('narrow')) ok('manifest.json includes both wide and narrow screenshots');
  else fail('manifest.json missing wide or narrow screenshot');
} catch (err) {
  fail(`manifest.json parse error: ${err.message}`);
}

let catalog = null;
try {
  catalog = JSON.parse(readText('catalog.json'));
  if (Array.isArray(catalog.lessons) && catalog.lessons.length > 0) {
    ok(`catalog.json valid (${catalog.lessons.length} lesson(s))`);
    for (const lesson of catalog.lessons) {
      const modRel = lesson.module.replace(/^\.\//, '');
      assertExists(modRel);
    }
  } else {
    fail('catalog.json missing non-empty lessons array');
  }
} catch (err) {
  fail(`catalog.json parse error: ${err.message}`);
}

try {
  const assetlinks = JSON.parse(readText('.well-known/assetlinks.json'));
  if (Array.isArray(assetlinks)) ok('.well-known/assetlinks.json valid JSON array');
  else fail('.well-known/assetlinks.json should be an array');
} catch (err) {
  fail(`.well-known/assetlinks.json parse error: ${err.message}`);
}

// 3. HTML checks (iOS standalone & Base64 apple-touch-icon)
console.log('\n3) index.html PWA / iOS checks');
const html = readText('index.html');
if (html.includes('apple-mobile-web-app-status-bar-style" content="black"')) ok('iOS status-bar-style is "black"');
else fail('iOS status-bar-style must be "black"');

if (!html.includes('black-translucent')) ok('No black-translucent meta tag');
else fail('Found forbidden black-translucent meta tag');

if (html.includes('rel="apple-touch-icon" sizes="180x180" href="data:image/png;base64,')) {
  ok('Inline Base64 180x180 apple-touch-icon present');
} else {
  fail('Missing inline Base64 180x180 apple-touch-icon');
}

// 4. Icon dimensions
console.log('\n4) PNG dimensions');
const expectedSizes = [
  ['assets/icons/icon-192.png', 192, 192],
  ['assets/icons/icon-512.png', 512, 512],
  ['assets/icons/icon-maskable-192.png', 192, 192],
  ['assets/icons/icon-maskable-512.png', 512, 512],
  ['assets/icons/apple-touch-icon.png', 180, 180],
  ['assets/screenshots/screenshot-wide.png', 1280, 720],
  ['assets/screenshots/screenshot-narrow.png', 540, 960],
];
for (const [rel, ew, eh] of expectedSizes) {
  const sz = readPngSize(rel);
  if (sz && sz.w === ew && sz.h === eh) ok(`${rel}: ${sz.w}x${sz.h}`);
  else fail(`${rel}: expected ${ew}x${eh}, got ${sz ? `${sz.w}x${sz.h}` : 'invalid PNG'}`);
}

// 5. JS syntax checks
console.log('\n5) JavaScript syntax (node --check)');
const jsFiles = [
  'sw.js',
  ...fs.readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js')).map((f) => `js/${f}`),
  ...fs.readdirSync(path.join(ROOT, 'lessons')).filter((f) => f.endsWith('.js')).map((f) => `lessons/${f}`),
];
for (const rel of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, rel)], { stdio: 'pipe' });
    ok(`Syntax OK: ${rel}`);
  } catch (err) {
    fail(`Syntax ERROR in ${rel}: ${err.stderr?.toString() || err.message}`);
  }
}

// 6. Version consistency
console.log('\n6) Version consistency (0.8.2)');
const versionChecks = [
  ['js/config.js', /APP_VERSION\s*=\s*'0\.8\.2'/],
  ['sw.js', /APP_VERSION\s*=\s*'0\.8\.2'/],
  ['index.html', /v0\.8\.2/],
  ['CHANGELOG.md', /\[0\.8\.2\]/],
  ['README.md', /v0\.8\.2/],
];
for (const [rel, re] of versionChecks) {
  if (re.test(readText(rel))) ok(`Version 0.8.2 found in ${rel}`);
  else fail(`Version 0.8.2 missing or mismatched in ${rel}`);
}

// 6b. Content sync & app/content separation checks
console.log('\n6b) Content sync & app/content separation');
const swText = readText('sw.js');
if (swText.includes('CONTENT_CACHE_NAME')) ok('sw.js defines CONTENT_CACHE_NAME');
else fail('sw.js missing CONTENT_CACHE_NAME');

const precacheMatch = swText.match(/const\s+PRECACHE_URLS\s*=\s*\[([\s\S]*?)\];/);
if (precacheMatch && !/\.\/lessons\//.test(precacheMatch[1]) && !/\.\/assets\/thumbnails\//.test(precacheMatch[1])) {
  ok('sw.js PRECACHE_URLS does not hardcode lessons or thumbnails');
} else {
  fail('sw.js PRECACHE_URLS must not hardcode ./lessons/ or ./assets/thumbnails/');
}

for (const id of ['lessons-sync-btn', 'lessons-sync-modal', 'lessons-update-banner']) {
  if (html.includes(`id="${id}"`)) ok(`index.html includes #${id}`);
  else fail(`index.html missing #${id}`);
}

const configMod = await import(`file://${path.join(ROOT, 'js/config.js').replace(/\\/g, '/')}`);
const syncMod = await import(`file://${path.join(ROOT, 'js/content-sync.js').replace(/\\/g, '/')}`);
const sampleA = { id: 'demo', module: './lessons/demo.js', durationSec: 60, chapterCount: 5, title: 'Demo' };
const sampleB = { ...sampleA, contentVersion: '2' };
const revA = configMod.getLessonRevision(sampleA, { updatedAt: '2026-12-28' });
const revB = configMod.getLessonRevision(sampleB, { updatedAt: '2026-12-28' });
if (revA && revB && revA !== revB && !revA.includes(configMod.APP_VERSION)) {
  ok('getLessonRevision is content-sensitive and independent of APP_VERSION');
} else {
  fail(`getLessonRevision check failed (revA=${revA}, revB=${revB})`);
}
const fpA = syncMod.computeLessonFingerprint(sampleA);
const fpB = syncMod.computeLessonFingerprint(sampleB);
if (fpA && fpB && fpA !== fpB) ok('computeLessonFingerprint detects contentVersion changes');
else fail('computeLessonFingerprint failed to distinguish updated lesson');

// 7. Lesson module contracts & audio timing verification
console.log('\n7) Lesson module contracts & audio timing sync');
const lessonSlugs = (catalog?.lessons || []).map((l) => l.id);
for (const slug of lessonSlugs) {
  const mod = await import(`file://${path.join(ROOT, 'lessons', `${slug}.js`).replace(/\\/g, '/')}`);
  if (mod.manifest && mod.manifest.id === slug && typeof mod.createLesson === 'function') {
    ok(`lessons/${slug}.js exports valid manifest + createLesson`);
  } else {
    fail(`lessons/${slug}.js missing manifest or createLesson`);
  }
  const timingRel = `lessons/audio/${slug}/timing.json`;
  if (fs.existsSync(path.join(ROOT, timingRel))) {
    const timing = JSON.parse(readText(timingRel));
    const overflows = (timing.subtitles || []).filter((s) => (s.audioDurationSec || 0) > (s.endSec - s.startSec) + 0.01);
    if (overflows.length === 0) ok(`${timingRel}: 0 audio overflows (${timing.durationSec}s total)`);
    else fail(`${timingRel}: ${overflows.length} cue(s) overflow their subtitle window!`);

    // Verify no chapter starts before the preceding subtitle ends (strict scene-change safety)
    const chOverlaps = (timing.chapters || []).slice(1).filter((ch) => {
      const prevSubs = (timing.subtitles || []).filter((s) => s.startSec < ch.startSec);
      const lastPrev = prevSubs[prevSubs.length - 1];
      return lastPrev && ch.startSec < lastPrev.endSec + 0.15;
    });
    if (chOverlaps.length === 0) ok(`${timingRel}: 0 chapter/voice overlaps`);
    else fail(`${timingRel}: ${chOverlaps.length} chapter(s) start too close to previous voice end!`);
  } else {
    fail(`Missing ${timingRel} (run python tools/sync_timings.py --lesson ${slug})`);
  }
  const thumbRel = `assets/thumbnails/${slug}.png`;
  const thumbSize = fs.existsSync(path.join(ROOT, thumbRel)) ? readPngSize(thumbRel) : null;
  if (thumbSize && thumbSize.w === 640 && thumbSize.h === 360) {
    ok(`${thumbRel}: valid 16:9 poster (${thumbSize.w}x${thumbSize.h})`);
  } else {
    fail(`Missing or invalid ${thumbRel} (run python tools/verify_thumbnails.py)`);
  }
}

// 8. Local HTTP smoke test
console.log('\n8) Local HTTP serving check');
const mimeMap = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.writeHead(200, { 'Content-Type': mimeMap[path.extname(filePath)] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
for (const urlPath of ['/', '/manifest.json', '/catalog.json', '/sw.js', '/css/style.css', '/js/app.js', '/lessons/struttura-atomo.js', '/assets/icons/icon-192.png']) {
  const res = await fetch(`http://127.0.0.1:${port}${urlPath}`);
  if (res.status === 200) ok(`HTTP 200: ${urlPath}`);
  else fail(`HTTP ${res.status}: ${urlPath}`);
}
server.close();

console.log(`\n=== Summary: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
