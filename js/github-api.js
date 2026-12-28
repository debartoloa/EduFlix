const API_BASE = 'https://api.github.com';
const UPLOADS_BASE = 'https://uploads.github.com';
const API_HEADERS = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
};

function validateConfig(config) {
  if (!config.token) {
    throw new Error('Inserisci il GitHub Personal Access Token (PAT) nelle impostazioni.');
  }
  if (!config.owner || !config.repo) {
    throw new Error('Inserisci sia Owner sia Repository nelle impostazioni GitHub.');
  }
  if (!config.releaseTag) {
    throw new Error('Specifica un Release Tag valido (es. eduflix-videos).');
  }
}

function diagnoseHttpError(status, context = 'GitHub API', bodyText = '') {
  let detail = '';
  try {
    const json = JSON.parse(bodyText);
    if (json && json.message) detail = ` (${json.message})`;
  } catch {
    if (bodyText && bodyText.length < 120) detail = ` (${bodyText})`;
  }

  switch (status) {
    case 401:
      return `${context}: HTTP 401 — Token non valido o scaduto.${detail}`;
    case 403:
      return `${context}: HTTP 403 — Permessi insufficienti (verifica scope "repo" o "contents:write") oppure rate limit raggiunto.${detail}`;
    case 404:
      return `${context}: HTTP 404 — Repository o Release non trovati. Controlla Owner, Repository e visibilità.${detail}`;
    case 422:
      return `${context}: HTTP 422 — Allegato già esistente con lo stesso nome o parametri non validi.${detail}`;
    default:
      if (status >= 500) {
        return `${context}: HTTP ${status} — Errore temporaneo dei server GitHub.${detail}`;
      }
      return `${context}: HTTP ${status}${detail}`;
  }
}

export async function testConnection(config) {
  validateConfig(config);
  const url = `${API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}`;
  let res;
  try {
    res = await fetch(url, {
      headers: {
        ...API_HEADERS,
        Authorization: `Bearer ${config.token}`,
      },
    });
  } catch (err) {
    throw new Error(`Errore di rete verso GitHub API: ${err.message || 'verifica connessione internet.'}`);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(diagnoseHttpError(res.status, 'Verifica repository', text));
  }

  const repoData = await res.json();
  const canPush = repoData.permissions ? Boolean(repoData.permissions.push || repoData.permissions.admin) : true;
  return {
    fullName: repoData.full_name,
    isPrivate: Boolean(repoData.private),
    canPush,
    defaultBranch: repoData.default_branch,
  };
}

export async function ensureRelease(config) {
  validateConfig(config);
  const base = `${API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}`;
  const tagUrl = `${base}/releases/tags/${encodeURIComponent(config.releaseTag)}`;

  let res;
  try {
    res = await fetch(tagUrl, {
      headers: {
        ...API_HEADERS,
        Authorization: `Bearer ${config.token}`,
      },
    });
  } catch (err) {
    throw new Error(`Errore di rete nel recupero release: ${err.message}`);
  }

  if (res.ok) {
    return res.json();
  }

  if (res.status !== 404) {
    const text = await res.text().catch(() => '');
    throw new Error(diagnoseHttpError(res.status, 'Lettura release', text));
  }

  // Create release if it does not exist yet
  let createRes;
  try {
    createRes = await fetch(`${base}/releases`, {
      method: 'POST',
      headers: {
        ...API_HEADERS,
        Authorization: `Bearer ${config.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tag_name: config.releaseTag,
        name: `EduFlix Videos (${config.releaseTag})`,
        body: 'Video-lezioni 3D esportate da EduFlix PWA e caricate come Release Assets.',
        draft: false,
        prerelease: false,
      }),
    });
  } catch (err) {
    throw new Error(`Errore di rete nella creazione release: ${err.message}`);
  }

  if (!createRes.ok) {
    const text = await createRes.text().catch(() => '');
    throw new Error(diagnoseHttpError(createRes.status, 'Creazione release', text));
  }

  return createRes.json();
}

export async function uploadAssetToRelease(exportRecord, config, onProgress) {
  validateConfig(config);
  if (!exportRecord || !exportRecord.blob) {
    throw new Error('File video mancante per il caricamento su GitHub.');
  }

  if (typeof onProgress === 'function') onProgress(2, 'Verifica release su GitHub...');
  const release = await ensureRelease(config);

  const safeName = (exportRecord.filename || `eduflix-video-${Date.now()}.webm`).replace(/[^a-zA-Z0-9._-]/g, '-');
  const uploadUrl = `${UPLOADS_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/releases/${release.id}/assets?name=${encodeURIComponent(safeName)}`;

  if (typeof onProgress === 'function') onProgress(5, 'Avvio upload binario...');

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', uploadUrl, true);
    xhr.setRequestHeader('Authorization', `Bearer ${config.token}`);
    xhr.setRequestHeader('Accept', 'application/vnd.github+json');
    xhr.setRequestHeader('Content-Type', exportRecord.mimeType || 'video/webm');

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && typeof onProgress === 'function') {
        const pct = 5 + Math.round((ev.loaded / ev.total) * 93);
        onProgress(Math.min(98, pct), `Caricamento ${Math.round((ev.loaded / ev.total) * 100)}%...`);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          if (typeof onProgress === 'function') onProgress(100, 'Caricamento completato!');
          resolve({
            assetId: data.id,
            assetUrl: data.browser_download_url,
            releaseUrl: release.html_url,
            releaseTag: release.tag_name,
            uploadedAt: new Date().toISOString(),
            name: data.name || safeName,
          });
        } catch {
          reject(new Error('Risposta GitHub ricevuta ma non valida (errore parsing JSON).'));
        }
      } else {
        reject(new Error(diagnoseHttpError(xhr.status, 'Upload asset', xhr.responseText)));
      }
    };

    xhr.onerror = () => {
      reject(
        new Error(
          'Errore di rete o blocco CORS durante l’upload su uploads.github.com. Verifica la connessione e che il repository consenta upload con questo PAT.'
        )
      );
    };

    xhr.ontimeout = () => {
      reject(new Error('Timeout durante il caricamento del video su GitHub Releases.'));
    };

    xhr.send(exportRecord.blob);
  });
}
