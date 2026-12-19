/* =========================================================
   ESPACE D'ADMINISTRATION — Journal2Bord
   Envoi des photos / vidéos dans Supabase Storage + ajout
   dans la table "memories". Réservé aux comptes présents
   dans la table "admins".
   ========================================================= */
const CFG = window.JOURNAL2BORD_CONFIG || {};
const BUCKET = CFG.storageBucket || 'memories';
const MAX_IMAGE_SIDE = 2560;      // les photos sont redimensionnées à 2560 px max
const IMAGE_QUALITY = 0.85;
const MAX_VIDEO_MB = 50;          // limite par défaut d'un fichier sur l'offre gratuite Supabase
const CATEGORY_LABELS = { albanie: 'Albanie', majorque: 'Majorque', paris: 'Paris', lifestyle: 'Lifestyle' };

const $ = (id) => document.getElementById(id);

function setStatus(el, message, kind = '') {
  el.textContent = message;
  el.classList.toggle('is-error', kind === 'error');
  el.classList.toggle('is-success', kind === 'success');
}

if (!CFG.supabaseUrl || !CFG.supabaseAnonKey || !window.supabase) {
  $('configWarning').hidden = false;
  throw new Error('Supabase non configuré');
}

const db = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);

function publicUrl(path) {
  if (!path) return '';
  return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/* ==================== AUTHENTIFICATION ==================== */
async function refreshAuthUI() {
  const { data: { session } } = await db.auth.getSession();
  const loggedIn = Boolean(session);
  $('loginCard').hidden = loggedIn;
  $('logoutBtn').hidden = !loggedIn;

  let isAdmin = false;
  if (loggedIn) {
    const { data, error } = await db.from('admins').select('user_id').eq('user_id', session.user.id).maybeSingle();
    isAdmin = !error && Boolean(data);
  }
  $('notAdminWarning').hidden = !loggedIn || isAdmin;
  $('adminArea').hidden = !isAdmin;
  if (isAdmin) loadList();
}

$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = new FormData(e.target);
  setStatus($('loginStatus'), 'Connexion…');
  const { error } = await db.auth.signInWithPassword({
    email: String(form.get('email')).trim(),
    password: String(form.get('password'))
  });
  if (error) {
    setStatus($('loginStatus'), `Connexion impossible : ${error.message}`, 'error');
    return;
  }
  setStatus($('loginStatus'), '');
  e.target.reset();
  refreshAuthUI();
});

$('logoutBtn').addEventListener('click', async () => {
  await db.auth.signOut();
  refreshAuthUI();
});

/* ==================== PRÉPARATION DES FICHIERS ==================== */
function randomId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function extensionOf(file, fallback) {
  const fromName = (file.name.split('.').pop() || '').toLowerCase();
  return /^[a-z0-9]{2,5}$/.test(fromName) ? fromName : fallback;
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image illisible')); };
    img.src = url;
  });
}

function canvasToJpeg(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Conversion impossible'))), 'image/jpeg', IMAGE_QUALITY);
  });
}

// Redimensionne et convertit en JPEG (allège fortement les photos d'iPhone).
// Si le navigateur ne sait pas lire le format (ex. HEIC sur Chrome), on envoie l'original.
async function prepareImage(file) {
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') return { blob: file, ext: extensionOf(file, 'gif') };
  try {
    const img = await loadImage(file);
    const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await canvasToJpeg(canvas);
    if (blob.size < file.size || !/jpe?g$/i.test(file.type)) return { blob, ext: 'jpg' };
    return { blob: file, ext: 'jpg' };
  } catch {
    return { blob: file, ext: extensionOf(file, 'jpg') };
  }
}

// Capture une image de la vidéo pour servir de vignette (poster).
function makeVideoPoster(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    const done = (blob) => { URL.revokeObjectURL(url); resolve(blob); };
    const timer = setTimeout(() => done(null), 15000);
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(1, (video.duration || 2) / 2);
    };
    video.onseeked = async () => {
      try {
        const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        clearTimeout(timer);
        done(await canvasToJpeg(canvas));
      } catch {
        clearTimeout(timer);
        done(null);
      }
    };
    video.onerror = () => { clearTimeout(timer); done(null); };
    video.src = url;
  });
}

async function uploadBlob(path, blob, contentType) {
  const { error } = await db.storage.from(BUCKET).upload(path, blob, {
    contentType,
    cacheControl: '31536000',
    upsert: false
  });
  if (error) throw error;
  return path;
}

/* ==================== AJOUT DE SOUVENIRS ==================== */
const uploadForm = $('uploadForm');
const fileInput = $('fileInput');
const dropZone = $('dropZone');
uploadForm.year.value = new Date().getFullYear();

function updateFileSummary() {
  const files = Array.from(fileInput.files);
  if (!files.length) {
    $('fileSummary').textContent = 'Photos et vidéos (MP4 conseillé, 50 Mo max par vidéo)';
    return;
  }
  const photos = files.filter((f) => f.type.startsWith('image/')).length;
  const videos = files.length - photos;
  $('fileSummary').textContent = `${photos} photo(s) et ${videos} vidéo(s) sélectionnée(s)`;
}

fileInput.addEventListener('change', updateFileSummary);
['dragenter', 'dragover'].forEach((evt) => dropZone.addEventListener(evt, (e) => {
  e.preventDefault();
  dropZone.classList.add('is-dragover');
}));
['dragleave', 'drop'].forEach((evt) => dropZone.addEventListener(evt, () => dropZone.classList.remove('is-dragover')));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  if (e.dataTransfer?.files?.length) {
    fileInput.files = e.dataTransfer.files;
    updateFileSummary();
  }
});

uploadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const files = Array.from(fileInput.files);
  if (!files.length) return;

  const category = uploadForm.category.value;
  const year = Number(uploadForm.year.value);
  const location = uploadForm.location.value.trim() || null;
  const title = uploadForm.title.value.trim() || null;
  const featured = uploadForm.featured.checked;

  const status = $('uploadStatus');
  const progress = $('uploadProgress');
  $('uploadBtn').disabled = true;
  progress.hidden = false;
  progress.value = 0;

  const errors = [];
  for (const [index, file] of files.entries()) {
    setStatus(status, `Envoi ${index + 1} / ${files.length} : ${file.name}…`);
    try {
      const isVideo = file.type.startsWith('video/');
      const base = `${category}/${year}/${randomId()}`;
      let mediaPath;
      let posterPath = null;

      if (isVideo) {
        if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
          throw new Error(`vidéo trop lourde (${Math.round(file.size / 1048576)} Mo, max ${MAX_VIDEO_MB} Mo)`);
        }
        mediaPath = await uploadBlob(`${base}.${extensionOf(file, 'mp4')}`, file, file.type || 'video/mp4');
        const poster = await makeVideoPoster(file);
        if (poster) posterPath = await uploadBlob(`${base}-poster.jpg`, poster, 'image/jpeg');
      } else {
        const { blob, ext } = await prepareImage(file);
        mediaPath = await uploadBlob(`${base}.${ext}`, blob, blob.type || file.type || 'image/jpeg');
      }

      const { error } = await db.from('memories').insert({
        category,
        year,
        type: isVideo ? 'video' : 'image',
        media_path: mediaPath,
        poster_path: posterPath,
        location,
        title,
        featured
      });
      if (error) throw error;
    } catch (err) {
      console.error(err);
      errors.push(`${file.name} : ${err.message || err}`);
    }
    progress.value = Math.round(((index + 1) / files.length) * 100);
  }

  $('uploadBtn').disabled = false;
  progress.hidden = true;
  if (errors.length) {
    setStatus(status, `Terminé avec ${errors.length} erreur(s) — ${errors.join(' • ')}`, 'error');
  } else {
    setStatus(status, `${files.length} souvenir(s) ajouté(s) ♥ Ils sont déjà visibles sur le site.`, 'success');
    fileInput.value = '';
    uploadForm.title.value = '';
    uploadForm.featured.checked = false;
    updateFileSummary();
  }
  loadList();
});

/* ==================== IMAGES DU SITE ==================== */
$('slotForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const file = form.file.files[0];
  const slot = form.slot.value;
  const status = $('slotStatus');
  if (!file) return;
  setStatus(status, 'Envoi…');
  try {
    const { blob, ext } = await prepareImage(file);
    const path = await uploadBlob(`site/${slot}-${randomId()}.${ext}`, blob, blob.type || 'image/jpeg');
    const { error } = await db.from('site_images').upsert({ slot, media_path: path, updated_at: new Date().toISOString() });
    if (error) throw error;
    setStatus(status, 'Image remplacée ♥', 'success');
    form.reset();
  } catch (err) {
    setStatus(status, `Erreur : ${err.message || err}`, 'error');
  }
});

/* ==================== LISTE / MODIFICATION / SUPPRESSION ==================== */
let allRows = [];

async function loadList() {
  setStatus($('listStatus'), 'Chargement…');
  const { data, error } = await db
    .from('memories')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    setStatus($('listStatus'), `Erreur : ${error.message}`, 'error');
    return;
  }
  allRows = data;
  renderList();
}

function renderList() {
  const filter = $('listFilter').value;
  const rows = filter === 'all' ? allRows : allRows.filter((r) => r.category === filter);
  setStatus($('listStatus'), `${rows.length} souvenir(s)`);
  const list = $('memoryList');
  list.innerHTML = '';
  rows.forEach((row) => list.appendChild(renderItem(row)));
}

function renderItem(row) {
  const item = document.createElement('div');
  item.className = 'admin-item';

  const thumb = document.createElement('img');
  thumb.className = 'admin-thumb';
  thumb.loading = 'lazy';
  thumb.alt = row.title || '';
  thumb.src = publicUrl(row.type === 'video' ? row.poster_path || '' : row.media_path) || 'icon-512.png';

  const fields = document.createElement('div');
  fields.className = 'admin-item-fields';

  const titleInput = Object.assign(document.createElement('input'), { type: 'text', value: row.title || '', placeholder: 'Titre' });
  const locationInput = Object.assign(document.createElement('input'), { type: 'text', value: row.location || '', placeholder: 'Lieu' });
  const yearInput = Object.assign(document.createElement('input'), { type: 'number', value: row.year, min: 1990, max: 2100 });

  const meta = document.createElement('div');
  meta.className = 'admin-item-meta';
  const label = document.createElement('span');
  label.textContent = `${CATEGORY_LABELS[row.category] || row.category} • ${row.type === 'video' ? 'Vidéo' : 'Photo'}`;

  const featuredLabel = document.createElement('label');
  const featuredBox = Object.assign(document.createElement('input'), { type: 'checkbox', checked: row.featured });
  featuredLabel.append(featuredBox, ' Coup de cœur');

  const spacer = document.createElement('span');
  spacer.className = 'spacer';

  const saveBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn btn-secondary btn-sm', textContent: 'Enregistrer' });
  const deleteBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn btn-danger btn-sm', textContent: 'Supprimer' });

  saveBtn.addEventListener('click', async () => {
    saveBtn.disabled = true;
    const changes = {
      title: titleInput.value.trim() || null,
      location: locationInput.value.trim() || null,
      year: Number(yearInput.value),
      featured: featuredBox.checked
    };
    const { error } = await db.from('memories').update(changes).eq('id', row.id);
    saveBtn.disabled = false;
    if (error) {
      setStatus($('listStatus'), `Erreur : ${error.message}`, 'error');
      return;
    }
    Object.assign(row, changes);
    saveBtn.textContent = 'Enregistré ✓';
    setTimeout(() => { saveBtn.textContent = 'Enregistrer'; }, 1500);
  });

  deleteBtn.addEventListener('click', async () => {
    if (!confirm('Supprimer définitivement ce souvenir ?')) return;
    deleteBtn.disabled = true;
    const { error } = await db.from('memories').delete().eq('id', row.id);
    if (error) {
      deleteBtn.disabled = false;
      setStatus($('listStatus'), `Erreur : ${error.message}`, 'error');
      return;
    }
    // On supprime le fichier seulement s'il n'est plus utilisé par un autre souvenir.
    const paths = [row.media_path, row.poster_path].filter(Boolean);
    const stillUsed = new Set(allRows.filter((r) => r.id !== row.id).flatMap((r) => [r.media_path, r.poster_path]));
    const toRemove = paths.filter((p) => !stillUsed.has(p));
    if (toRemove.length) await db.storage.from(BUCKET).remove(toRemove);
    allRows = allRows.filter((r) => r.id !== row.id);
    renderList();
  });

  meta.append(label, featuredLabel, spacer, saveBtn, deleteBtn);
  fields.append(titleInput, locationInput, yearInput, meta);
  item.append(thumb, fields);
  return item;
}

$('listFilter').addEventListener('change', renderList);

db.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_OUT') refreshAuthUI();
});

refreshAuthUI();
